-- Databaseskema. Er allerede kørt på projektet; bruges til et nyt projekt via SQL Editor → New query → Run.

create table if not exists public.progress (
  user_id    uuid not null default auth.uid() references auth.users on delete cascade,
  item_id    text not null,
  box        int not null default 0,
  due        timestamptz not null default now(),
  correct    int not null default 0,
  wrong      int not null default 0,
  last_error text,
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

create table if not exists public.attempts (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users on delete cascade,
  item_id    text not null,
  correct    boolean not null,
  answer     text,
  error_type text,
  created_at timestamptz not null default now()
);

create index if not exists attempts_user_item on public.attempts (user_id, item_id);

-- Row Level Security: hver bruger ser og ændrer kun sine egne rækker.
alter table public.progress enable row level security;
alter table public.attempts enable row level security;

drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "own attempts" on public.attempts;
create policy "own attempts" on public.attempts
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
