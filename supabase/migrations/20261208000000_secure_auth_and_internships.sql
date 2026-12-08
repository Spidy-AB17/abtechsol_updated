-- AB TechSol: project enquiries + internship applications, locked down with RLS.
-- Run once in a fresh Supabase project (SQL Editor -> paste -> Run), or `supabase db push`.
--
-- Who can do what (enforced by Postgres, not by the browser):
--   visitor (anon)      : submit an enquiry. Cannot read, edit or delete any.
--   student (signed in) : submit applications for themselves, read only their own.
--   admin               : read / update / delete everything.
-- Admin = a user whose app_metadata.role is 'admin'. app_metadata can only be written
-- with the service role, so nobody can promote themselves. Promote with:
--   update auth.users set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'
--   where email = 'abtechsol660@gmail.com';
-- (then sign out and back in so the new role is in the token)

create or replace function public.is_admin()
returns boolean language sql stable
set search_path = ''
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin'
$$;

-- True only if the caller's email is verified. Defence in depth: hosted projects
-- already refuse sessions for unconfirmed emails when "Confirm email" is on.
create or replace function public.email_confirmed()
returns boolean language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from auth.users
    where id = auth.uid() and email_confirmed_at is not null
  )
$$;
revoke execute on function public.email_confirmed() from public, anon;
grant execute on function public.email_confirmed() to authenticated;

-- ---------------------------------------------------------------- enquiries
create table if not exists public.enquiries (
  id               text primary key check (char_length(id) between 4 and 40),
  full_name        text not null check (char_length(full_name) between 1 and 120),
  company_name     text check (char_length(company_name) <= 160),
  email            text not null check (char_length(email) <= 254),
  phone            text check (char_length(phone) <= 40),
  country          text check (char_length(country) <= 80),
  service_required text check (char_length(service_required) <= 160),
  project_type     text check (char_length(project_type) <= 160),
  estimated_budget text check (char_length(estimated_budget) <= 120),
  timeline         text check (char_length(timeline) <= 120),
  description      text check (char_length(description) <= 5000),
  heard_from       text check (char_length(heard_from) <= 120),
  status           text not null default 'New' check (status in
                     ('New','Contacted','Discussion','Meeting Scheduled','Proposal Sent','Negotiation','Won','Lost')),
  created_at       timestamptz not null default now(),
  scheduled_meeting_date date,
  scheduled_meeting_time text,
  meeting_platform text,
  meeting_link     text,
  deal_amount      text,
  deal_notes       text,
  reply_history    text
);

-- Existing projects: bring an older enquiries table up to date (no data is touched).
alter table public.enquiries add column if not exists scheduled_meeting_date date;
alter table public.enquiries add column if not exists scheduled_meeting_time text;
alter table public.enquiries add column if not exists meeting_platform text;
alter table public.enquiries add column if not exists meeting_link text;
alter table public.enquiries add column if not exists deal_amount text;
alter table public.enquiries add column if not exists deal_notes text;
alter table public.enquiries add column if not exists reply_history text;

alter table public.enquiries enable row level security;

-- Remove the old wide-open policies. Policies are OR-ed together, so leaving any of
-- these in place would keep every lead readable and deletable by anyone on the internet.
drop policy if exists "Allow public insert" on public.enquiries;
drop policy if exists "Allow public select" on public.enquiries;
drop policy if exists "Allow public update" on public.enquiries;
drop policy if exists "Allow public delete" on public.enquiries;

drop policy if exists "anyone can submit an enquiry" on public.enquiries;
create policy "anyone can submit an enquiry" on public.enquiries
  for insert to anon, authenticated
  with check (
    status = 'New'
    and scheduled_meeting_date is null and meeting_link is null
    and deal_amount is null and deal_notes is null and reply_history is null
  );

drop policy if exists "admin reads enquiries" on public.enquiries;
create policy "admin reads enquiries" on public.enquiries
  for select to authenticated using (public.is_admin());

drop policy if exists "admin updates enquiries" on public.enquiries;
create policy "admin updates enquiries" on public.enquiries
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin deletes enquiries" on public.enquiries;
create policy "admin deletes enquiries" on public.enquiries
  for delete to authenticated using (public.is_admin());

-- ------------------------------------------------- internship applications
create table if not exists public.internship_applications (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null default auth.uid() references auth.users (id) on delete cascade,
  email           text not null default (auth.jwt() ->> 'email'),
  full_name       text not null check (char_length(btrim(full_name)) between 2 and 120),
  phone           text not null check (phone ~ '^\+?[0-9][0-9 ()-]{6,18}[0-9]$'),
  program_id      text not null check (program_id in ('gen-ai','oracle','full-stack','ai-data-science')),
  mode            text not null check (mode in ('Online','Offline','Hybrid')),
  college         text not null check (char_length(btrim(college)) between 2 and 160),
  qualification   text not null check (char_length(btrim(qualification)) between 2 and 80),
  graduation_year int  not null check (graduation_year between 2000 and 2035),
  profile_url     text check (profile_url is null or (profile_url ~ '^https://' and char_length(profile_url) <= 300)),
  motivation      text check (char_length(motivation) <= 1500),
  status          text not null default 'Applied' check (status in ('Applied','Shortlisted','Enrolled','Completed','Rejected')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  unique (user_id, program_id)
);

create index if not exists internship_applications_user_idx on public.internship_applications (user_id);

alter table public.internship_applications enable row level security;

drop policy if exists "students apply for themselves" on public.internship_applications;
create policy "students apply for themselves" on public.internship_applications
  for insert to authenticated
  with check (
    user_id = auth.uid()
    and email = (auth.jwt() ->> 'email')
    and status = 'Applied'
    and public.email_confirmed()
  );

drop policy if exists "students read own, admin reads all" on public.internship_applications;
create policy "students read own, admin reads all" on public.internship_applications
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

drop policy if exists "admin updates applications" on public.internship_applications;
create policy "admin updates applications" on public.internship_applications
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin deletes applications" on public.internship_applications;
create policy "admin deletes applications" on public.internship_applications
  for delete to authenticated using (public.is_admin());

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists internship_applications_touch on public.internship_applications;
create trigger internship_applications_touch before update on public.internship_applications
  for each row execute function public.touch_updated_at();

-- Nothing here is readable without signing in.
revoke all on public.internship_applications from anon;
revoke select, update, delete on public.enquiries from anon;
