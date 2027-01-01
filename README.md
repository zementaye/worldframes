# WorldFrames
A globe of the world. Tap a country, take a photo with someone from there.

- `index.html` is the whole front end (globe, camera, gallery).
- `travel.js` + `travel-data.js` + `travel-new.js` are the travel checklist. Add countries or cities in `travel-data.js`.
- `api/` holds the Vercel functions that talk to Neon Postgres. Photos are stored in the database.
- Needs two env vars: `DATABASE_URL` (added automatically when you connect Neon to the Vercel project) and `ADMIN_KEY` (your owner key).
