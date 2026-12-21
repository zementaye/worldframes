import { timingSafeEqual } from 'node:crypto';
import { sql, init } from './_db.js';

function isAdmin(req) {
  const expected = process.env.ADMIN_PASSCODE;
  const given = req.headers['x-admin-passcode'];
  if (!expected || typeof given !== 'string') return false;
  const a = Buffer.from(given), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  try {
    await init();

    if (req.method === 'GET') {
      const rows = await sql`
        select id, country_code, country_name, person_name,
               (extract(epoch from created_at) * 1000)::bigint as at
        from memories order by id asc limit 3000`;
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).json(rows);
    }

    if (req.method === 'POST') {
      const { code, name, person, image } = req.body || {};
      const prefix = 'data:image/jpeg;base64,';
      if (!/^[a-z]{2}$/.test(code || '') || typeof name !== 'string' || name.length > 80) {
        return res.status(400).send('Invalid country');
      }
      if (typeof image !== 'string' || !image.startsWith(prefix) || image.length > 1_500_000) {
        return res.status(400).send('Invalid photo');
      }
      const b64 = image.slice(prefix.length);
      const who = person ? String(person).slice(0, 60) : null;
      await sql`
        insert into memories (country_code, country_name, person_name, image)
        values (${code}, ${name}, ${who}, decode(${b64}, 'base64'))`;
      return res.status(201).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      const key = process.env.ADMIN_KEY;
      if (!key) return res.status(403).send('Deleting is not enabled');
      const given = Buffer.from(String(req.headers['x-admin-key'] || ''));
      const real = Buffer.from(key);
      if (given.length !== real.length || !timingSafeEqual(given, real)) return res.status(401).send('Wrong admin key');
      const id = Number(req.query.id);
      if (!Number.isInteger(id) || id < 0) return res.status(400).send('Bad id');
      await sql`delete from memories where id = ${id}`;
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).send('Method not allowed');
  } catch (err) {
    console.error(err);
    return res.status(500).send('Server error');
  }
}
