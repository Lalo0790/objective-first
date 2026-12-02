-- Objective First schema (prefix fce_; same Supabase project as objective-ielts and objective-ket, separate tables and bucket)
create table if not exists public.fce_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('student','teacher')),
  display_name text not null,
  created_at timestamptz default now(),
  exercises_per_week int not null default 5 check (exercises_per_week in (3, 5)),
  start_date date,
  study_days int[],
  diagnostic jsonb
);

create or replace function public.fce_is_teacher() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from fce_profiles where id = auth.uid() and role = 'teacher');
$$;
create or replace function public.fce_is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from fce_profiles where id = auth.uid());
$$;

create table if not exists public.fce_settings (
  id int primary key default 1 check (id = 1),
  student_id uuid references auth.users(id),
  start_date date not null default date '2026-11-30',
  exam_date date not null default date '2027-06-19',
  exam_tentative boolean not null default true,
  study_days int[] not null default '{1,2,3,4,5}',
  exam_kind text not null default 'first' check (exam_kind in ('first','first_schools')),
  updated_at timestamptz default now()
);

create table if not exists public.fce_submissions (
  id bigserial primary key,
  student_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  week_start date not null,
  task_id text not null,
  skill text not null,
  title text,
  kind text,
  answers jsonb,
  auto_score numeric,
  auto_max numeric,
  text_answer text,
  audio_path text,
  meta jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (student_id, task_id)
);

create table if not exists public.fce_item_feedback (
  submission_id bigint primary key references public.fce_submissions(id) on delete cascade,
  comment text,
  grade numeric(3,1),
  updated_at timestamptz default now()
);

create table if not exists public.fce_weekly_reviews (
  id bigserial primary key,
  student_id uuid not null references auth.users(id) on delete cascade,
  week_start date not null,
  grade_reading numeric(3,1),
  grade_listening numeric(3,1),
  grade_writing numeric(3,1),
  grade_speaking numeric(3,1),
  comment_reading text,
  comment_listening text,
  comment_writing text,
  comment_speaking text,
  summary text,
  published boolean default true,
  updated_at timestamptz default now(),
  unique (student_id, week_start)
);

alter table fce_profiles enable row level security;
alter table fce_settings enable row level security;
alter table fce_submissions enable row level security;
alter table fce_item_feedback enable row level security;
alter table fce_weekly_reviews enable row level security;

drop policy if exists fce_p_profiles_read on fce_profiles;
create policy fce_p_profiles_read on fce_profiles for select to authenticated using (id = auth.uid() or fce_is_teacher());

drop policy if exists fce_p_settings_read on fce_settings;
create policy fce_p_settings_read on fce_settings for select to authenticated using (fce_is_member());
drop policy if exists fce_p_settings_write on fce_settings;
create policy fce_p_settings_write on fce_settings for update to authenticated using (fce_is_teacher()) with check (fce_is_teacher());

drop policy if exists fce_p_sub_read on fce_submissions;
create policy fce_p_sub_read on fce_submissions for select to authenticated using (student_id = auth.uid() or fce_is_teacher());
drop policy if exists fce_p_sub_ins on fce_submissions;
create policy fce_p_sub_ins on fce_submissions for insert to authenticated with check (student_id = auth.uid() and fce_is_member());
drop policy if exists fce_p_sub_upd on fce_submissions;
create policy fce_p_sub_upd on fce_submissions for update to authenticated using (student_id = auth.uid() and fce_is_member()) with check (student_id = auth.uid());

drop policy if exists fce_p_fb_read on fce_item_feedback;
create policy fce_p_fb_read on fce_item_feedback for select to authenticated using (
  fce_is_teacher() or exists(select 1 from fce_submissions s where s.id = submission_id and s.student_id = auth.uid()));
drop policy if exists fce_p_fb_write on fce_item_feedback;
create policy fce_p_fb_write on fce_item_feedback for all to authenticated using (fce_is_teacher()) with check (fce_is_teacher());

drop policy if exists fce_p_wr_read on fce_weekly_reviews;
create policy fce_p_wr_read on fce_weekly_reviews for select to authenticated using (fce_is_teacher() or (student_id = auth.uid() and published));
drop policy if exists fce_p_wr_write on fce_weekly_reviews;
create policy fce_p_wr_write on fce_weekly_reviews for all to authenticated using (fce_is_teacher()) with check (fce_is_teacher());

-- storage for speaking recordings (own bucket)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fce-speaking','fce-speaking', false, 15728640, array['audio/webm','audio/mp4','audio/ogg','audio/mpeg','audio/wav','audio/aac','audio/x-m4a'])
on conflict (id) do nothing;

drop policy if exists fce_p_audio_ins on storage.objects;
create policy fce_p_audio_ins on storage.objects for insert to authenticated
  with check (bucket_id = 'fce-speaking' and public.fce_is_member() and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists fce_p_audio_upd on storage.objects;
create policy fce_p_audio_upd on storage.objects for update to authenticated
  using (bucket_id = 'fce-speaking' and public.fce_is_member() and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists fce_p_audio_read on storage.objects;
create policy fce_p_audio_read on storage.objects for select to authenticated
  using (bucket_id = 'fce-speaking' and ((storage.foldername(name))[1] = auth.uid()::text or public.fce_is_teacher()));

insert into fce_settings (id) values (1) on conflict do nothing;


-- diagnostic: starting point shown on the teacher panel and in Progreso (no placement test in this app).
-- Example: {"date":"2026-12-01","score":35,"max":45,"level":"B1","target":"B2 First (FCE)","weak":[...]}
