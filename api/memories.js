import { sql, init } from './_db.js';
import { isOwner } from './_auth.js';

const JPEG = 'data:image/jpeg;base64,';
const text = (v, max) => (v ? String(v).trim().slice(0, max) || null : null);
const day = (v) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);

export default async function handler(req, res) {
  try {
    await init();

    if (req.method === 'GET') {
      const rows = await sql`
        select id, country_code, country_name, person_name, caption, place, cover,
               to_char(taken_on, 'YYYY-MM-DD') as taken_on,
               (extract(epoch from created_at) * 1000)::bigint as at
        from memories order by id asc limit 3000`;
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).json(rows);
    }

    // Everything below changes data, so it is owner-only.
    if (!process.env.ADMIN_KEY) return res.status(403).send('Owner key is not set on the server');
    if (!isOwner(req)) return res.status(401).send('Owner key required');

    if (req.method === 'POST') {
      const { code, name, person, image, thumb, caption, taken_on, place } = req.body || {};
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
        insert into memories (country_code, country_name, person_name, image, thumb, caption, taken_on, place)
        values (${code}, ${name}, ${who}, decode(${b64}, 'base64'),
                case when ${tb}::text is null then null else decode(${tb}::text, 'base64') end,
                ${text(caption, 140)}, ${day(taken_on)}::date, ${text(place, 80)})`;
      return res.status(201).json({ ok: true });
    }

    if (req.method === 'PATCH') {
      const id = Number(req.query.id);
      if (!Number.isInteger(id) || id <= 0) return res.status(400).send('Bad id');
      const b = req.body || {};
      await sql`
        update memories set person_name = ${text(b.person, 60)}, caption = ${text(b.caption, 140)},
               taken_on = ${day(b.taken_on)}::date, place = ${text(b.place, 80)}
        where id = ${id}`;
      if (b.cover === true) {
        await sql.transaction([
          sql`update memories set cover = false where country_code = (select country_code from memories where id = ${id})`,
          sql`update memories set cover = true where id = ${id}`,
        ]);
      }
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      const id = Number(req.query.id);
      if (!Number.isInteger(id) || id < 0) return res.status(400).send('Bad id');
      await sql`delete from memories where id = ${id}`;
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE');
    return res.status(405).send('Method not allowed');
  } catch (err) {
    console.error(err);
    return res.status(500).send('Server error');
  }
}
