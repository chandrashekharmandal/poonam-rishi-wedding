-- Shared blessings wall for Poonam & Rishi
-- Paste into Supabase → SQL Editor → Run. Safe to run more than once.

create table if not exists public.wishes (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text not null check (char_length(name) between 1 and 60),
  city       text          check (city is null or char_length(city) <= 60),
  msg        text not null check (char_length(msg)  between 1 and 500),
  vid        text          check (vid is null or (char_length(vid) <= 300 and vid ~* '^https?://')),
  em         text not null default '🌸' check (char_length(em) <= 8),
  hidden     boolean not null default false   -- set true in the Table Editor to remove a wish from the wall
);

create index if not exists wishes_created_at_idx on public.wishes (created_at desc);

alter table public.wishes enable row level security;

-- Guests (anon) may read visible wishes and add new ones. Nobody but you (dashboard) can edit or delete.
drop policy if exists "read visible wishes" on public.wishes;
create policy "read visible wishes" on public.wishes
  for select to anon using (hidden = false);

drop policy if exists "add a wish" on public.wishes;
create policy "add a wish" on public.wishes
  for insert to anon with check (hidden = false);

-- Column-level limits: guests can only write the content columns, and cannot read the hidden flag's history.
revoke all on public.wishes from anon;
grant select (id, created_at, name, city, msg, vid, em) on public.wishes to anon;
grant insert (name, city, msg, vid, em) on public.wishes to anon;
