-- Starter schema. Enable Row Level Security before production use.
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade default auth.uid(),
  title text not null,
  caption text,
  scheduled_at timestamptz not null,
  timezone text not null default 'Asia/Karachi',
  target_audience text not null default 'worldwide',
  platforms text[] not null default '{}',
  status text not null default 'draft',
  created_at timestamptz not null default now()
);
alter table public.posts enable row level security;
create policy "Users can view their own posts" on public.posts for select using (auth.uid() = user_id);
create policy "Users can insert their own posts" on public.posts for insert with check (auth.uid() = user_id);
create policy "Users can update their own posts" on public.posts for update using (auth.uid() = user_id);
-- Do not add platform tokens to this table. Store OAuth secrets only in server-side secret storage.