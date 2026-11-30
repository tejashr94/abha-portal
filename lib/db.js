// Unit IV: Tiny ORM-style data layer. Same CRUD API for Supabase (Postgres) and in-memory mock data.
import { supabase, hasSupabase } from './supabase';
import { seed } from './mockdata';

const g = globalThis;
function store() {
  if (!g.__abha_store) {
    const s = structuredClone(seed);
    for (const rows of Object.values(s)) rows.forEach((r) => { r.created_at ||= r.date || '2026-01-01'; });
    g.__abha_store = s;
  }
  return g.__abha_store;
}
const uid = (t) => `${t.slice(0, 3)}_${Math.random().toString(36).slice(2, 9)}`;
const byNew = (a, b) => String(b.created_at).localeCompare(String(a.created_at));
const check = ({ data, error }) => { if (error) throw new Error(error.message); return data; };

export const db = {
  mode: hasSupabase ? 'supabase' : 'mock',
  async list(table, match = {}) {
    if (hasSupabase) {
      let q = supabase.from(table).select('*').order('created_at', { ascending: false });
      for (const [k, v] of Object.entries(match)) q = q.eq(k, v);
      return check(await q);
    }
    return store()[table].filter((r) => Object.entries(match).every(([k, v]) => r[k] === v)).map((r) => ({ ...r })).sort(byNew);
  },
  async get(table, id) {
    if (!id) return null;
    if (hasSupabase) return check(await supabase.from(table).select('*').eq('id', id).maybeSingle());
    const r = store()[table].find((x) => x.id === id);
    return r ? { ...r } : null;
  },
  async insert(table, row) {
    const rec = { id: uid(table), created_at: new Date().toISOString(), ...row };
    if (hasSupabase) {
      let res = await supabase.from(table).insert(rec).select().single();
      // Graceful fallback: If a column doesn't exist in the database schema, remove it and retry
      if (res.error && res.error.message?.includes('schema cache') && res.error.message?.includes('column')) {
        const colMatch = res.error.message.match(/Could not find the '([^']+)' column/);
        if (colMatch && colMatch[1] && colMatch[1] in rec) {
          const fallbackRec = { ...rec };
          delete fallbackRec[colMatch[1]];
          res = await supabase.from(table).insert(fallbackRec).select().single();
        }
      }
      return check(res);
    }
    store()[table].push(rec);
    return { ...rec };
  },
  async update(table, id, patch) {
    if (hasSupabase) {
      let res = await supabase.from(table).update(patch).eq('id', id).select().single();
      // Graceful fallback for missing columns on update
      if (res.error && res.error.message?.includes('schema cache') && res.error.message?.includes('column')) {
        const colMatch = res.error.message.match(/Could not find the '([^']+)' column/);
        if (colMatch && colMatch[1] && colMatch[1] in patch) {
          const fallbackPatch = { ...patch };
          delete fallbackPatch[colMatch[1]];
          res = await supabase.from(table).update(fallbackPatch).eq('id', id).select().single();
        }
      }
      return check(res);
    }
    const r = store()[table].find((x) => x.id === id);
    if (!r) return null;
    Object.assign(r, patch);
    return { ...r };
  },
  async remove(table, id) {
    if (hasSupabase) { check(await supabase.from(table).delete().eq('id', id)); return true; }
    const arr = store()[table]; const i = arr.findIndex((x) => x.id === id);
    if (i >= 0) arr.splice(i, 1);
    return i >= 0;
  },
  async log(actor, action, target = '', patient_id = null) {
    try { return await this.insert('audit_logs', { actor_id: actor.id, actor_name: actor.name, role: actor.role, action, target, patient_id }); }
    catch (e) { console.error('[audit-log-failed]', e.message); }
  },
};
