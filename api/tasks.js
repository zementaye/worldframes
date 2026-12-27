import { sql, init } from './_db.js';
import { guard } from './_auth.js';

const clean = (v, max) => String(v ?? '').trim().slice(0, max);

// One row per (country, city, text), so every write is safe to repeat after being offline.
export default async function handler(req, res) {
  try {
    if (!guard(req, res)) return;
    await init();

    if (req.method === 'GET') {
      const rows = await sql`select country_code as code, city, text, suggested, done from tasks order by created_at, id limit 5000`;
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).json(rows);
    }

    const src = (req.method === 'DELETE' ? req.query : req.body) || {};
    const code = clean(src.code, 2), city = clean(src.city, 60), text = clean(src.text, 160);
    if (!/^[a-z]{2}$/.test(code) || !text) return res.status(400).send('Invalid task');

    if (req.method === 'POST') {
      const from = clean(src.from, 160);
      if (from && from !== text) {          // an edited task: rename it in place
        await sql`
          update tasks set text = ${text} where country_code = ${code} and city = ${city} and text = ${from}
          and not exists (select 1 from tasks where country_code = ${code} and city = ${city} and text = ${text})`;
        await sql`delete from tasks where country_code = ${code} and city = ${city} and text = ${from}`;
      }
      await sql`
        insert into tasks (country_code, city, text, suggested, done)
        values (${code}, ${city}, ${text}, ${src.suggested === true}, ${src.done === true})
        on conflict (country_code, city, text) do update set done = excluded.done`;
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      await sql`delete from tasks where country_code = ${code} and city = ${city} and text = ${text}`;
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).send('Method not allowed');
  } catch (err) {
    console.error(err);
    return res.status(500).send('Server error');
  }
}
