import { SignJWT, jwtVerify } from 'jose';

export const COOKIE = 'vtx_admin';

const secret = () => {
  if (!process.env.JWT_SECRET && process.env.NODE_ENV === 'production') throw new Error('JWT_SECRET is not set');
  return new TextEncoder().encode(process.env.JWT_SECRET || 'dev-only-secret-change-me');
};

export const signToken = (payload) =>
  new SignJWT(payload).setProtectedHeader({ alg: 'HS256' }).setExpirationTime('7d').sign(secret());

export async function verifyToken(token) {
  try { return (await jwtVerify(token, secret())).payload; } catch { return null; }
}

/** Use at the top of every admin API handler. Returns a Response if unauthorised, else null. */
export async function requireAdmin(req) {
  const t = req.cookies.get(COOKIE)?.value;
  const ok = t && (await verifyToken(t));
  return ok ? null : Response.json({ error: 'Unauthorized' }, { status: 401 });
}
