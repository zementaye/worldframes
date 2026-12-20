# WorldFrames
A globe of the world. Tap a country, take a photo with someone from there.

- `index.html` is the whole front end (globe, camera, gallery).
- `api/` holds two Vercel functions that talk to Neon Postgres. Photos are stored in the database.
- Needs one env var: `DATABASE_URL` (added automatically when you connect Neon to the Vercel project).
