import { createHmac, timingSafeEqual } from 'node:crypto';

const same = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
};

// A login cookie is an HMAC of the owner key, so nothing is stored server-side.
export const sessionToken = () => createHmac('sha256', process.env.ADMIN_KEY || '').update('worldframes-session').digest('hex');
export const keyOk = (k) => !!process.env.ADMIN_KEY && same(k || '', process.env.ADMIN_KEY);

export function isOwner(req) {
  const key = process.env.ADMIN_KEY;
  if (!key) return false;
  if (same(req.headers['x-admin-key'] || '', key)) return true;
  const m = /(?:^|;\s*)wf=([a-f0-9]+)/.exec(req.headers.cookie || '');
  return !!m && same(m[1], sessionToken());
}

// Everything in this app is private: call this first in every endpoint.
export function guard(req, res) {
  if (!process.env.ADMIN_KEY) { res.status(403).send('Owner key is not set on the server'); return false; }
  if (!isOwner(req)) { res.status(401).send('Login required'); return false; }
  return true;
}
