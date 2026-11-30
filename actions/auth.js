'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { sign, COOKIE } from '@/lib/session';
import { requireUser } from '@/lib/auth';

export async function login(prev, fd) {
  try {
    const identifier = String(fd.get('identifier') || '').trim();
    const password = String(fd.get('password') || '').trim();
    const next = String(fd.get('next') || '/dashboard');

    if (identifier.length < 3) {
      return { error: 'Enter your ABHA number, ABHA address or username.', identifier };
    }
    if (!password) {
      return { error: 'Enter your password.', identifier };
    }

    const key = identifier.toLowerCase();
    const digits = identifier.replace(/\D/g, '');
    const users = await db.list('users');
    const user = users.find(
      (u) =>
        u.username.toLowerCase() === key ||
        (u.abha_address && u.abha_address.toLowerCase() === key) ||
        (u.email && u.email.toLowerCase() === key) ||
        (digits.length === 14 && u.abha_number === digits)
    );

    if (!user) {
      return { error: 'No account found matching this ABHA ID, username or number.', identifier };
    }
    if (!user.active) {
      return { error: 'This account has been deactivated by the platform administrators (tejashr94@gmail.com / kapiilgupta05@gmail.com).', identifier };
    }

    // Strict password authentication (patient-created password, admin-assigned password, or default admin password '123456')
    const expectedPassword = user.password || (user.username === 'admin' ? '123456' : null);
    const isPasswordMatch = expectedPassword && expectedPassword === password;

    if (!isPasswordMatch) {
      return { error: 'Incorrect password. Please enter the password you registered with or received from the administrator.', identifier };
    }

    const maxAge = 8 * 3600;
    (await cookies()).set(
      COOKIE,
      await sign({ id: user.id, role: user.role, exp: Date.now() + maxAge * 1000 }),
      { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge }
    );

    await db.log(user, 'LOGIN', 'Session started');
    redirect(next.startsWith('/dashboard') ? next : '/dashboard');
  } catch (err) {
    if (err?.digest?.startsWith?.('NEXT_REDIRECT') || err?.message === 'NEXT_REDIRECT') {
      throw err;
    }
    console.error('[login-error]', err);
    return { error: err.message || 'Login failed. Please check credentials and try again.' };
  }
}

export async function registerPatient(prev, fd) {
  try {
    const g = (k) => String(fd.get(k) || '').trim();
    const name = g('name');
    const phone = g('phone');
    const address = g('address');
    const blood_group = g('blood_group');
    const abha_raw = g('abha_number').replace(/\D/g, '');
    const username = g('username').toLowerCase();
    const password = g('password');
    const confirm_password = g('confirm_password');

    if (!name || name.length < 3) return { error: 'Full name must be at least 3 characters.' };
    if (!phone || !/^[6-9]\d{9}$/.test(phone)) return { error: 'Please enter a valid 10-digit Indian mobile number.' };
    if (!address || address.length < 5) return { error: 'Please enter your complete permanent address.' };
    if (!['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].includes(blood_group)) {
      return { error: 'Please select a valid blood group.' };
    }
    if (abha_raw.length !== 14) return { error: 'ABHA number must be exactly 14 digits.' };
    if (!/^[a-z0-9._-]{3,30}$/.test(username)) {
      return { error: 'Username must be 3-30 characters (lowercase letters, numbers, dot, underscore, hyphen).' };
    }
    if (!password || password.length < 6) return { error: 'Password must be at least 6 characters long.' };
    if (password !== confirm_password) return { error: 'Passwords do not match.' };

    const users = await db.list('users');
    if (
      users.some(
        (u) =>
          u.username.toLowerCase() === username ||
          (u.abha_address && u.abha_address.toLowerCase() === `${username}@abdm`)
      )
    ) {
      return { error: `Username "${username}" is already taken. Please choose another username.` };
    }
    if (users.some((u) => u.abha_number === abha_raw)) {
      return { error: 'This 14-digit ABHA number is already registered on the portal.' };
    }

    const abha_address = `${username}@abdm`;
    const newUser = await db.insert('users', {
      role: 'patient',
      name,
      username,
      phone,
      email: `${username}@abdm.in`,
      address,
      blood_group,
      abha_number: abha_raw,
      abha_address,
      password,
      institution_id: null,
      active: true,
    });

    if (newUser) {
      await db.log(newUser, 'PATIENT_SIGNUP', `Self-registered ABHA ID: ${abha_address}`);
    }

    const maxAge = 8 * 3600;
    (await cookies()).set(
      COOKIE,
      await sign({ id: newUser.id, role: newUser.role, exp: Date.now() + maxAge * 1000 }),
      { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge }
    );

    redirect('/dashboard');
  } catch (err) {
    if (err?.digest?.startsWith?.('NEXT_REDIRECT') || err?.message === 'NEXT_REDIRECT') {
      throw err;
    }
    console.error('[register-patient-error]', err);
    return { error: err.message || 'Registration failed. Please check details and try again.' };
  }
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect('/login');
}

export async function changePassword(prev, fd) {
  const u = await requireUser();
  const current_password = String(fd.get('current_password') || '').trim();
  const new_password = String(fd.get('new_password') || '').trim();
  const confirm_password = String(fd.get('confirm_password') || '').trim();

  if (!current_password) {
    return { error: 'Please enter your current password.' };
  }
  if (!new_password || new_password.length < 6) {
    return { error: 'New password must be at least 6 characters long.' };
  }
  if (new_password !== confirm_password) {
    return { error: 'New passwords do not match. Please re-enter carefully.' };
  }
  if (new_password === current_password) {
    return { error: 'New password cannot be the same as your current password.' };
  }

  // Fetch full user record to verify current password
  const user = await db.get('users', u.id);
  if (!user) {
    return { error: 'User account not found.' };
  }

  const expectedPassword = user.password || (user.username === 'admin' ? '123456' : null);
  if (expectedPassword && current_password !== expectedPassword) {
    return { error: 'Current password is incorrect.' };
  }

  // Update password in database
  await db.update('users', u.id, { password: new_password });
  await db.log(u, 'PASSWORD_CHANGE', 'Password updated from user profile', u.role === 'patient' ? u.id : null);

  revalidatePath('/dashboard/profile');
  return { ok: 'Password changed successfully! Please use your new password for all future logins.' };
}
