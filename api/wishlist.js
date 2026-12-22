import { sql, init } from './_db.js';
import { guard } from './_auth.js';

export default async function handler(req, res) {
  try {
    if (!guard(req, res)) return;
    await init();
    if (req.method === 'GET') {
      const rows = await sql`select country_code from wishlist order by added_at`;
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).json(rows.map((r) => r.country_code));
    }
    if (req.method === 'POST') {
      const code = String((req.body || {}).code || '');
      if (!/^[a-z]{2}$/.test(code)) return res.status(400).send('Invalid country');
      await sql`insert into wishlist (country_code) values (${code}) on conflict do nothing`;
      return res.status(201).json({ ok: true });
    }
    if (req.method === 'DELETE') {
      const code = String(req.query.code || '');
      if (!/^[a-z]{2}$/.test(code)) return res.status(400).send('Invalid country');
      await sql`delete from wishlist where country_code = ${code}`;
      return res.status(200).json({ ok: true });
    }
    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).send('Method not allowed');
  } catch (err) {
    console.error(err);
    return res.status(500).send('Server error');
  }
}
