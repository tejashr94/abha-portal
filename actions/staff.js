'use server';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth';

const g = (fd, k) => String(fd.get(k) ?? '').trim();

export async function createStaffUser(prev, fd) {
  const me = await requireUser(['doctor', 'pharmacy', 'lab']);
  if (!me.institution_id) {
    return { error: 'Your account is not linked to any institution.' };
  }

  const name = g(fd, 'name');
  const username = g(fd, 'username').toLowerCase();
  const password = g(fd, 'password');
  const email = g(fd, 'email').toLowerCase();
  const phone = g(fd, 'phone');
  const specialty = g(fd, 'specialty');

  if (!name || name.length < 3) return { error: 'Full name must be at least 3 characters.' };
  if (!/^[a-z0-9._-]{3,30}$/.test(username)) {
    return { error: 'Username must be 3-30 characters (lowercase letters, numbers, dot, underscore).' };
  }
  if (!password || password.length < 6) return { error: 'Password must be at least 6 characters long.' };
  if (phone && !/^[6-9]\d{9}$/.test(phone)) return { error: 'Enter a valid 10-digit mobile number.' };

  const users = await db.list('users');
  if (
    users.some(
      (u) =>
        u.username.toLowerCase() === username ||
        (u.abha_address && u.abha_address.toLowerCase() === `${username}@abdm`)
    )
  ) {
    return { error: `Username "${username}" is already taken.` };
  }

  const role = me.role;
  const abha_number =
    role === 'doctor'
      ? '71' + String(Math.floor(Math.random() * 1e12)).padStart(12, '0')
      : null;

  const newUser = await db.insert('users', {
    role,
    name,
    username,
    password,
    email: email || `${username}@abdm.in`,
    phone: phone || null,
    abha_number,
    abha_address: `${username}@abdm`,
    institution_id: me.institution_id,
    specialty: role === 'doctor' ? specialty || 'General Medicine' : null,
    active: true,
  });

  await db.log(me, 'CREATE_STAFF', `${name} (${username}@abdm)`);
  revalidatePath('/dashboard/staff');
  return { ok: `Staff member "${name}" registered with ABHA handle ${username}@abdm.` };
}

export async function toggleStaffUser(id) {
  const me = await requireUser(['doctor', 'pharmacy', 'lab']);
  if (!me.institution_id || id === me.id) return;
  const target = await db.get('users', id);
  if (!target || target.institution_id !== me.institution_id) return;

  await db.update('users', id, { active: !target.active });
  await db.log(me, target.active ? 'DEACTIVATE_STAFF' : 'ACTIVATE_STAFF', target.username);
  revalidatePath('/dashboard/staff');
}

export async function deleteStaffUser(id) {
  const me = await requireUser(['doctor', 'pharmacy', 'lab']);
  if (!me.institution_id || id === me.id) return;
  const target = await db.get('users', id);
  if (!target || target.institution_id !== me.institution_id) return;

  await db.remove('users', id);
  await db.log(me, 'DELETE_STAFF', target.username);
  revalidatePath('/dashboard/staff');
}
