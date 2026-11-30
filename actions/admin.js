'use server';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth';
import { validateUser } from '@/lib/validate';

const g = (fd, k) => String(fd.get(k) ?? '').trim();
export async function createUser(prev, fd) {
  const a = await requireUser(['admin']);
  const d = { name: g(fd, 'name'), role: g(fd, 'role'), username: g(fd, 'username').toLowerCase(), email: g(fd, 'email').toLowerCase(), phone: g(fd, 'phone') };
  const err = validateUser(d); if (err) return { error: err };
  if ((await db.list('users')).some((u) => u.username === d.username)) return { error: 'Username already exists.' };
  const clinical = ['patient', 'doctor'].includes(d.role);
  const abha_number = clinical ? (d.role === 'doctor' ? '71' : '91') + String(Math.floor(Math.random() * 1e12)).padStart(12, '0') : null;
  const password = g(fd, 'password') || '123456';
  await db.insert('users', { ...d, abha_number, abha_address: `${d.username}@abdm`, dob: g(fd, 'dob') || null, gender: g(fd, 'gender') || null, blood_group: g(fd, 'blood_group') || null, institution_id: g(fd, 'institution_id') || null, specialty: d.role === 'doctor' ? g(fd, 'specialty') || 'General Medicine' : null, password, active: true });
  await db.log(a, 'CREATE_USER', d.username);
  revalidatePath('/dashboard/admin/users');
  return { ok: `${d.name} created. Login: ${d.username} / Password: ${password}` };
}
export async function toggleUser(id) {
  const a = await requireUser(['admin']); if (id === a.id) return;
  const u = await db.get('users', id); if (!u) return;
  await db.update('users', id, { active: !u.active }); await db.log(a, u.active ? 'DEACTIVATE_USER' : 'ACTIVATE_USER', u.username);
  revalidatePath('/dashboard/admin/users');
}
export async function deleteUser(id) {
  const a = await requireUser(['admin']); if (id === a.id) return;
  const u = await db.get('users', id); if (!u) return;
  await db.remove('users', id); await db.log(a, 'DELETE_USER', u.username);
  revalidatePath('/dashboard/admin/users');
}
export async function createInstitution(prev, fd) {
  const a = await requireUser(['admin']);
  const d = { name: g(fd, 'name'), type: g(fd, 'type'), city: g(fd, 'city'), state: g(fd, 'state'), verified: true, beds: Number(g(fd, 'beds')) || 0 };
  if (d.name.length < 3 || d.city.length < 2) return { error: 'Name and city are required.' };
  await db.insert('institutions', d); await db.log(a, 'CREATE_INSTITUTION', d.name);
  revalidatePath('/dashboard/admin/institutions'); revalidatePath('/institutions');
  return { ok: `${d.name} added to the network.` };
}
export async function deleteInstitution(id) {
  const a = await requireUser(['admin']);
  await db.remove('institutions', id); await db.log(a, 'DELETE_INSTITUTION', id);
  revalidatePath('/dashboard/admin/institutions'); revalidatePath('/institutions');
}
export async function updateProfile(prev, fd) {
  const u = await requireUser();
  const phone = g(fd, 'phone'), email = g(fd, 'email').toLowerCase();
  if (phone && !/^[6-9]\d{9}$/.test(phone)) return { error: 'Enter a valid 10-digit mobile number.' };
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return { error: 'Enter a valid email.' };
  await db.update('users', u.id, { phone, email }); await db.log(u, 'UPDATE_PROFILE', 'contact details', u.role === 'patient' ? u.id : null);
  revalidatePath('/dashboard/profile');
  return { ok: 'Profile updated.' };
}
