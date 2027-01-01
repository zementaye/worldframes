import { sql, init } from './_db.js';
import { guard } from './_auth.js';

export default async function handler(req, res) {
  try {
    if (!guard(req, res)) return;
    await init();
    const id = Number(req.query.id);
    if (!Number.isInteger(id)) return res.status(400).send('Bad id');
    // ?t=1 asks for the small thumbnail; older photos without one fall back to the full image
    const rows = req.query.t
      ? await sql`select encode(coalesce(thumb, image), 'base64') as b64 from memories where id = ${id}`
      : await sql`select encode(image, 'base64') as b64 from memories where id = ${id}`;
    if (!rows.length) return res.status(404).send('Not found');
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'private, max-age=31536000, immutable');
    return res.status(200).send(Buffer.from(rows[0].b64, 'base64'));
  } catch (err) {
    console.error(err);
    return res.status(500).send('Server error');
  }
}
