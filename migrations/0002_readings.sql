create table if not exists readings (
  id text primary key,
  user_id text not null,
  question text not null default '',
  method text not null,
  lines_csv text not null,
  primary_id integer not null,
  relating_id integer,
  notes text not null default '',
  verdict text not null default 'unverified',
  reflections_json text not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists readings_user_id_idx on readings (user_id, created_at desc);
