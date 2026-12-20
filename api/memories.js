import { sql, init } from './_db.js';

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

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).send('Method not allowed');
  } catch (err) {
    console.error(err);
    return res.status(500).send('Server error');
  }
}
