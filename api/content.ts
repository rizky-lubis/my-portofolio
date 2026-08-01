import { createHash, timingSafeEqual } from 'node:crypto';

const COOKIE_NAME = 'portfolio_admin';
const SALT = 'portfolio-admin-session';

function isAuthed(req: Request) {
  if (!process.env.ADMIN_PASSWORD) return false;
  const cookieHeader = req.headers.get('cookie') || '';
  const match = cookieHeader.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
  if (!match) return false;
  const expected = createHash('sha256').update(SALT + ':' + process.env.ADMIN_PASSWORD).digest('hex');
  const actual = match[1];
  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(actual));
  } catch {
    return false;
  }
}

const OWNER_REPO = process.env.GITHUB_REPO || 'rizky-lubis/my-portofolio';
const CONTENT_PATH = 'src/content.json';
const BRANCH = 'main';
const FILE_URL = `https://api.github.com/repos/${OWNER_REPO}/contents/${CONTENT_PATH}`;

const b64encode = (str: string) => Buffer.from(str, 'utf8').toString('base64');
const b64decode = (str: string) => Buffer.from(str, 'base64').toString('utf8');

function githubHeaders() {
  return {
    Authorization: `Bearer ${process.env.GH_TOKEN || ''}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

export async function GET() {
  const token = process.env.GH_TOKEN;
  if (!token) {
    return Response.json({ error: 'GH_TOKEN not configured on server' }, { status: 500 });
  }

  const res = await fetch(`${FILE_URL}?ref=${BRANCH}`, { headers: githubHeaders() });
  if (!res.ok) {
    return Response.json(
      { error: `GitHub fetch failed (${res.status}): ${await res.text()}` },
      { status: 502 },
    );
  }

  const data = await res.json();
  return Response.json({ content: JSON.parse(b64decode(data.content)) });
}

export async function POST(req: Request) {
  if (!isAuthed(req)) {
    return Response.json({ error: 'Unauthorized — silakan login dulu' }, { status: 401 });
  }

  const token = process.env.GH_TOKEN;
  if (!token) {
    return Response.json({ error: 'GH_TOKEN not configured on server' }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const c = body as {
    projects?: unknown[];
    experiences?: unknown[];
    certifications?: unknown[];
    skills?: unknown[];
    translations?: { en?: Record<string, unknown>; id?: Record<string, unknown> };
  };
  const valid =
    Array.isArray(c?.projects) &&
    c.projects.length > 0 &&
    Array.isArray(c?.experiences) &&
    c.experiences.length > 0 &&
    Array.isArray(c?.certifications) &&
    c.certifications.length > 0 &&
    Array.isArray(c?.skills) &&
    c.skills.length > 0 &&
    !!c?.translations?.en &&
    Object.keys(c.translations.en).length > 0;
  if (!valid) {
    return Response.json(
      { error: 'Payload tidak valid — sepertinya konten masih kosong. Muat konten dari GitHub dulu (Reload), lalu coba lagi.' },
      { status: 400 },
    );
  }

  const content = JSON.stringify(body, null, 2) + '\n';
  const newEncoded = b64encode(content);

  const currentRes = await fetch(`${FILE_URL}?ref=${BRANCH}`, { headers: githubHeaders() });
  if (!currentRes.ok) {
    return Response.json(
      { error: `Could not read current file on GitHub (${currentRes.status})` },
      { status: 502 },
    );
  }

  const current = await currentRes.json();
  if (b64decode(current.content) === content) {
    return Response.json({ ok: true, unchanged: true });
  }

  const commitRes = await fetch(FILE_URL, {
    method: 'PUT',
    headers: { ...githubHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'chore: update portfolio content via admin panel',
      content: newEncoded,
      sha: current.sha,
      branch: BRANCH,
    }),
  });

  if (!commitRes.ok) {
    return Response.json(
      { error: `GitHub commit failed (${commitRes.status}): ${await commitRes.text()}` },
      { status: 502 },
    );
  }

  const commit = await commitRes.json();
  return Response.json({
    ok: true,
    commit: commit.commit?.sha,
    htmlUrl: commit.commit?.html_url || `https://github.com/${OWNER_REPO}/commit/${commit.commit?.sha}`,
    note: 'Changes pushed. Vercel auto-deploy will make them live in a few minutes.',
  });
}
