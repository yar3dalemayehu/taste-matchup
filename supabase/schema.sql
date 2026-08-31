create table if not exists profiles (
  spotify_id text primary key,
  display_name text not null,
  image_url text,
  top_artists jsonb not null default '[]',
  genre_weights jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

-- Row-level security stays on; all reads/writes go through the
-- service-role key from server-side API routes, never the browser.
alter table profiles enable row level security;
