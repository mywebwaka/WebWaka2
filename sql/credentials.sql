create extension if not exists "pgcrypto";
create table if not exists diag_ping (
  id uuid primary key default gen_random_uuid(),
  note text,
  at timestamptz default now()
);
