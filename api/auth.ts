import { isConfigured, isAuthed, authCookieHeader, clearCookieHeader } from '../lib/auth';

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
    expected.length > 0 && actual.length === expected.length && expected.equals(actual);

  if (!valid) {
    return Response.json({ error: 'Password salah' }, { status: 401 });
  }

  return Response.json(
    { ok: true },
    {
      headers: {
        'Set-Cookie': authCookieHeader(),
      },
    },
  );
}

export async function DELETE() {
  return Response.json(
    { ok: true },
    {
      headers: {
        'Set-Cookie': clearCookieHeader(),
      },
    },
  );
}
