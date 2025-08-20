create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  amount numeric(12,2) not null,
  description text,
  spent_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);