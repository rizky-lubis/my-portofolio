import { createHash, timingSafeEqual } from 'node:crypto';

const COOKIE_NAME = 'portfolio_admin';
const SALT = 'portfolio-admin-session';

function sessionToken() {
  return createHash('sha256').update(SALT + ':' + (process.env.ADMIN_PASSWORD || '')).digest('hex');
}

function isConfigured() {
  return !!process.env.ADMIN_PASSWORD;
}

function isAuthed(req: Request) {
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

export async function GET(req: Request) {
  return Response.json({
    configured: isConfigured(),
    authed: isAuthed(req),
  });
}

export async function POST(req: Request) {
  if (!isConfigured()) {
    return Response.json({ error: 'ADMIN_PASSWORD not configured on server' }, { status: 500 });
  }

  let body: { password?: string } = {};
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const expected = Buffer.from(process.env.ADMIN_PASSWORD || '');
  const actual = Buffer.from(body.password || '');
  const valid =
    expected.length > 0 && actual.length === expected.length && timingSafeEqual(expected, actual);

  if (!valid) {
    return Response.json({ error: 'Password salah' }, { status: 401 });
  }

  return Response.json(
    { ok: true },
    {
      headers: {
        'Set-Cookie': `${COOKIE_NAME}=${sessionToken()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000; ${
          process.env.VERCEL_ENV === 'production' ? 'Secure; ' : ''
        }`,
      },
    },
  );
}

export async function DELETE() {
  return Response.json(
    { ok: true },
    {
      headers: {
        'Set-Cookie': `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`,
      },
    },
  );
}
