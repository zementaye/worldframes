import { neon } from '@neondatabase/serverless';

export const sql = neon(process.env.DATABASE_URL);

let ready;
export function init() {
  ready ??= (async () => {
    await sql`
      create table if not exists memories (
        id serial primary key,
        country_code text not null,
        country_name text not null,
        person_name text,
        image bytea not null,
        created_at timestamptz not null default now()
      )`;
    await sql`alter table memories add column if not exists thumb bytea`;
    await sql`alter table memories add column if not exists caption text`;
    await sql`alter table memories add column if not exists taken_on date`;
    await sql`alter table memories add column if not exists place text`;
    await sql`create table if not exists wishlist (country_code text primary key, added_at timestamptz not null default now())`;
    await sql`alter table memories add column if not exists cover boolean not null default false`;
    await sql`
      create table if not exists tasks (
        id serial primary key,
        country_code text not null,
        city text not null default '',
        text text not null,
        suggested boolean not null default false,
        done boolean not null default false,
        created_at timestamptz not null default now(),
        unique (country_code, city, text)
      )`;
  })();
  return ready;
}
