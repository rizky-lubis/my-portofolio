import { createHash, timingSafeEqual } from 'node:crypto';

const COOKIE_NAME = 'portfolio_admin';
const SALT = 'portfolio-admin-session';

export function sessionToken() {
  return createHash('sha256').update(SALT + ':' + (process.env.ADMIN_PASSWORD || '')).digest('hex');
}

export function isConfigured() {
  return !!process.env.ADMIN_PASSWORD;
}

export function isAuthed(req: Request) {
  if (!isConfigured()) return false;
  const cookieHeader = req.headers.get('cookie') || '';
  const match = cookieHeader.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
  if (!match) return false;
  const expected = sessionToken();
  const actual = match[1];
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(actual));
  } catch {
    return false;
  }
}

export function requireAuth(req: Request): boolean {
  return isAuthed(req);
}

export function authCookieHeader() {
  return `${COOKIE_NAME}=${sessionToken()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000; ${
    process.env.VERCEL_ENV === 'production' ? 'Secure; ' : ''
  }`;
}

export function clearCookieHeader() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}
