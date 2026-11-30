// Unit IV: Session management. Stateless signed cookie (HMAC-SHA256 via Web Crypto => works on Node AND Edge/proxy).
const enc = new TextEncoder();
const secret = process.env.SESSION_SECRET || 'dev-secret-change-me';
const key = () => crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const sig = async (body) => b64(await crypto.subtle.sign('HMAC', await key(), enc.encode(body)));

export const COOKIE = 'abha_session';
export async function sign(payload) {
  const body = b64(enc.encode(JSON.stringify(payload)));
  return `${body}.${await sig(body)}`;
}
export async function verify(token) {
  if (!token) return null;
  const [body, s] = token.split('.');
  if (!body || !s || (await sig(body)) !== s) return null;
  try {
    const json = JSON.parse(atob(body.replace(/-/g, '+').replace(/_/g, '/')));
    return json.exp > Date.now() ? json : null;
  } catch { return null; }
}
