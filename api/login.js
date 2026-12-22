import { keyOk, sessionToken } from './_auth.js';

export default async function handler(req, res) {
  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', 'wf=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
    return res.status(200).json({ ok: true });
  }
  if (req.method !== 'POST') return res.status(405).send('Method not allowed');
  if (!process.env.ADMIN_KEY) return res.status(403).send('Owner key is not set on the server');
  if (!keyOk((req.body || {}).key)) {
    await new Promise((r) => setTimeout(r, 600)); // slows down guessing
    return res.status(401).send('Wrong key');
  }
  res.setHeader('Set-Cookie', `wf=${sessionToken()}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=31536000`);
  return res.status(200).json({ ok: true });
}
