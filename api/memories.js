import { sql, init } from './_db.js';
import { isOwner } from './_auth.js';

const JPEG = 'data:image/jpeg;base64,';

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

    // Everything below changes data, so it is owner-only.
    if (!process.env.ADMIN_KEY) return res.status(403).send('Owner key is not set on the server');
    if (!isOwner(req)) return res.status(401).send('Owner key required');

    if (req.method === 'POST') {
      const { code, name, person, image, thumb } = req.body || {};
      if (!/^[a-z]{2}$/.test(code || '') || typeof name !== 'string' || name.length > 80) {
        return res.status(400).send('Invalid country');
      }
      if (typeof image !== 'string' || !image.startsWith(JPEG) || image.length > 1_500_000) {
        return res.status(400).send('Invalid photo');
      }
      const hasThumb = typeof thumb === 'string' && thumb.startsWith(JPEG) && thumb.length < 400_000;
      const b64 = image.slice(JPEG.length);
      const tb = hasThumb ? thumb.slice(JPEG.length) : null;
      const who = person ? String(person).slice(0, 60) : null;
      await sql`
        insert into memories (country_code, country_name, person_name, image, thumb)
        values (${code}, ${name}, ${who}, decode(${b64}, 'base64'),
                case when ${tb}::text is null then null else decode(${tb}::text, 'base64') end)`;
      return res.status(201).json({ ok: true });
    }

    if (req.method === 'DELETE') {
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
