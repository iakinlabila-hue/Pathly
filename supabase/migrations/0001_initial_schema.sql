create extension if not exists pgcrypto;

create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text not null unique,
  plan text not null default 'free' check (plan in ('free', 'pro', 'premium')),
  created_at timestamptz not null default now()
);

create table if not exists public.career_assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  career_status text not null,
  education_level text not null,
  course_studied text not null,
  current_role text,
  work_experience text,
  current_skills text[] not null default '{}',
  tools_known text[] not null default '{}',
  enjoys_doing text[] not null default '{}',
  dislikes_doing text[] not null default '{}',
  strengths text[] not null default '{}',
  weaknesses text[] not null default '{}',
  career_paths_considered text[] not null default '{}',
  preferred_work_style text not null,
  income_goal text,
  job_market text,
  learning_timeline text not null,
  hours_available text,
  learning_budget text not null,
  career_goal text,
  cv_text text,
  linkedin_text text,
  cv_file_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.career_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  assessment_id uuid not null references public.career_assessments (id) on delete cascade,
  ai_report_json jsonb not null,
  best_fit_path text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.roadmap_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  report_id uuid not null references public.career_reports (id) on delete cascade,
  week text not null,
  theme text not null,
  task text not null,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  report_id uuid not null references public.career_reports (id) on delete cascade,
  project_title text not null,
  project_description text not null,
  project_link text,
  file_url text,
  notes text,
  status text not null default 'submitted',
  created_at timestamptz not null default now()
);

create index if not exists idx_career_assessments_user_id on public.career_assessments (user_id);
create index if not exists idx_career_reports_user_id on public.career_reports (user_id);
create index if not exists idx_roadmap_tasks_report_id on public.roadmap_tasks (report_id);
create index if not exists idx_project_submissions_report_id on public.project_submissions (report_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists roadmap_tasks_set_updated_at on public.roadmap_tasks;
create trigger roadmap_tasks_set_updated_at
before update on public.roadmap_tasks
for each row
execute procedure public.set_updated_at();

alter table public.users enable row level security;
alter table public.career_assessments enable row level security;
alter table public.career_reports enable row level security;
alter table public.roadmap_tasks enable row level security;
alter table public.project_submissions enable row level security;

create policy if not exists "Users can view their profile"
on public.users
for select
to authenticated
using (auth.uid() = id);

create policy if not exists "Users can insert their profile"
on public.users
for insert
to authenticated
with check (auth.uid() = id);

create policy if not exists "Users can update their profile"
on public.users
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create policy if not exists "Users can manage their assessments"
on public.career_assessments
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy if not exists "Users can manage their reports"
on public.career_reports
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy if not exists "Users can manage their roadmap tasks"
on public.roadmap_tasks
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy if not exists "Users can manage their project submissions"
on public.project_submissions
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('career-files', 'career-files', true)
on conflict (id) do nothing;

create policy if not exists "Users can upload their files"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'career-files'
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy if not exists "Users can view their files"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'career-files'
  and auth.uid()::text = (storage.foldername(name))[1]
);