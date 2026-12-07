-- Initial Supabase schema draft. Review and add Row Level Security policies
-- before connecting a production client.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  country text,
  account_type text check (account_type in ('worker','employer','both','company')),
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  poster_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  company_name text,
  country text,
  city text,
  is_remote boolean not null default false,
  compensation_amount numeric,
  compensation_currency text,
  status text not null default 'open' check (status in ('draft','open','paused','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  worker_id uuid not null references public.profiles(id) on delete cascade,
  cover_note text,
  status text not null default 'submitted'
    check (status in ('submitted','reviewing','accepted','rejected','withdrawn')),
  created_at timestamptz not null default now(),
  unique(job_id, worker_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists jobs_status_created_idx on public.jobs(status, created_at desc);
create index if not exists applications_worker_idx on public.applications(worker_id, created_at desc);
create index if not exists messages_conversation_idx on public.messages(conversation_id, created_at);
