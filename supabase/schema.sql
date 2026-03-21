create table if not exists public.daily_logs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now() not null,
  user_id uuid not null default auth.uid(),
  date date not null,
  water_intake_liters numeric not null default 0,
  sleep_hours numeric not null default 0,
  exercise_minutes integer not null default 0,
  diet_notes text default ''
);

alter table public.daily_logs enable row level security;

create policy "Users can view own daily logs"
  on public.daily_logs for select
  using (auth.uid() = user_id);

create policy "Users can insert own daily logs"
  on public.daily_logs for insert
  with check (auth.uid() = user_id);
