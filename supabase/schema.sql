-- Grayson Learning: safe starter schema for Supabase.
-- No real student names or contact details belong in this database.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('student','teacher','parent','admin')),
  display_code text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id),
  name text not null,
  access_code text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.enrollments (
  class_id uuid not null references public.classes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  primary key (class_id, student_id)
);

create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  teacher_id uuid not null references public.profiles(id),
  title text not null,
  instructions text not null default '',
  due_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  student_id uuid not null references public.profiles(id),
  note text not null default '',
  status text not null default 'submitted' check (status in ('draft','submitted','reviewed')),
  teacher_feedback text not null default '',
  score text,
  submitted_at timestamptz not null default now(),
  unique (assignment_id, student_id)
);

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.enrollments enable row level security;
alter table public.assignments enable row level security;
alter table public.submissions enable row level security;

create or replace function public.my_role() returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid();
$$;

create policy "own profile" on public.profiles for select using (id = auth.uid());
create policy "teachers manage own classes" on public.classes for all using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
create policy "class members can view enrollment" on public.enrollments for select using (student_id = auth.uid() or exists (select 1 from public.classes c where c.id = class_id and c.teacher_id = auth.uid()));
create policy "students see enrolled assignments" on public.assignments for select using (teacher_id = auth.uid() or exists (select 1 from public.enrollments e where e.class_id = assignments.class_id and e.student_id = auth.uid()));
create policy "teachers create assignments" on public.assignments for insert with check (teacher_id = auth.uid() and public.my_role() in ('teacher','admin'));
create policy "students create own submissions" on public.submissions for insert with check (student_id = auth.uid());
create policy "students view own submissions" on public.submissions for select using (student_id = auth.uid() or exists (select 1 from public.assignments a where a.id = assignment_id and a.teacher_id = auth.uid()));
create policy "teachers review submissions" on public.submissions for update using (exists (select 1 from public.assignments a where a.id = assignment_id and a.teacher_id = auth.uid()));

insert into storage.buckets (id, name, public) values ('student-submissions', 'student-submissions', false) on conflict (id) do nothing;
create policy "submission owner can upload" on storage.objects for insert to authenticated with check (bucket_id = 'student-submissions' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "submission owner or teacher can read" on storage.objects for select to authenticated using (bucket_id = 'student-submissions' and ((storage.foldername(name))[1] = auth.uid()::text or public.my_role() in ('teacher','admin')));
