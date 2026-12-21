import { timingSafeEqual } from 'node:crypto';

// Owner-only: true only when the request carries the ADMIN_KEY set in Vercel.
export function isOwner(req) {
  const key = process.env.ADMIN_KEY;
  if (!key) return false;
  const given = Buffer.from(String(req.headers['x-admin-key'] || ''));
  const real = Buffer.from(key);
  return given.length === real.length && timingSafeEqual(given, real);
}
