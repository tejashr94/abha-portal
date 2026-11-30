// Unit IV: Database connectivity + environment variables. Server-only (uses the service-role key).
import { createClient } from '@supabase/supabase-js';
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const hasSupabase = Boolean(url && key);
export const supabase = hasSupabase ? createClient(url, key, { auth: { persistSession: false } }) : null;
