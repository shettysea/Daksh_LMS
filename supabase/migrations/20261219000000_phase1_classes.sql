-- Daksh Learning classroom, Phase 1: colleges, student profiles, classes and join codes.
-- Run once in Supabase > SQL Editor on the Classroom project (see CLASSES-SETUP.md).
-- Safe to run before or after the site code is deployed: the site falls back to
-- today's behaviour (everyone sees every program) until these tables exist.

-- ---------- tables ----------

create table if not exists public.colleges (
  id          uuid primary key default gen_random_uuid(),
  short_code  text not null unique check (short_code ~ '^[A-Z0-9]{2,12}$'),
  name        text not null check (char_length(name) between 2 and 160),
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  full_name     text not null check (char_length(btrim(full_name)) between 1 and 120),
  email         text,
  college_id    uuid references public.colleges (id),
  college_other text check (college_other is null or char_length(btrim(college_other)) between 2 and 160),
  course        text not null check (char_length(btrim(course)) between 1 and 120),
  year          text not null check (char_length(btrim(year)) between 1 and 40),
  roll_no       text not null check (char_length(btrim(roll_no)) between 1 and 40),
  role          text not null default 'student' check (role in ('student', 'trainer', 'admin')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint profiles_college_given check (college_id is not null or college_other is not null)
);

create table if not exists public.classes (
  id          uuid primary key default gen_random_uuid(),
  code        text not null unique check (code ~ '^[A-Z0-9]+(-[A-Z0-9]+)*$' and char_length(code) between 4 and 32),
  program_id  text not null,          -- matches an id in programs.js, e.g. 'dam' or 'fma'
  college_id  uuid references public.colleges (id),
  batch       text,                   -- e.g. 'MA PR Sem IV 2026-27'
  title       text not null check (char_length(title) between 2 and 160),
  status      text not null default 'open' check (status in ('open', 'closed')),
  starts_on   date,
  ends_on     date,
  created_by  uuid references auth.users (id) on delete set null,
  created_at  timestamptz not null default now()
);

create table if not exists public.enrolments (
  class_id   uuid not null references public.classes (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  joined_at  timestamptz not null default now(),
  primary key (class_id, user_id)
);
create index if not exists enrolments_user_idx on public.enrolments (user_id);

-- Failed and successful code attempts, used only to slow down code guessing.
create table if not exists public.join_attempts (
  id       bigint generated always as identity primary key,
  user_id  uuid not null references auth.users (id) on delete cascade,
  code     text not null,
  ok       boolean not null,
  at       timestamptz not null default now()
);
create index if not exists join_attempts_user_at_idx on public.join_attempts (user_id, at desc);

-- ---------- helpers ----------

-- True when the signed-in person is a trainer or admin. Security definer so
-- policies on profiles can call it without looping back into those policies.
create or replace function public.is_staff()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('trainer', 'admin'));
$$;

-- Email always comes from the Google account, never from the form.
create or replace function public.profiles_fill()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  new.email := (select u.email from auth.users u where u.id = new.id);
  new.full_name := btrim(new.full_name);
  new.roll_no := btrim(new.roll_no);
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists profiles_fill on public.profiles;
create trigger profiles_fill before insert or update on public.profiles
  for each row execute function public.profiles_fill();

-- ---------- access rules ----------
-- Students: read colleges, read and edit their own profile (not their role),
-- read only the classes they joined. Joining happens only through join_class().
-- Trainers and admins: read everything. Creating classes and colleges is done in
-- the SQL editor until the Phase 3 trainer page exists.

alter table public.colleges      enable row level security;
alter table public.profiles      enable row level security;
alter table public.classes       enable row level security;
alter table public.enrolments    enable row level security;
alter table public.join_attempts enable row level security;

revoke all on public.colleges, public.profiles, public.classes, public.enrolments, public.join_attempts from anon, authenticated;

grant select on public.colleges   to authenticated;
grant select on public.classes    to authenticated;
grant select on public.enrolments to authenticated;
grant select on public.profiles   to authenticated;
grant insert (id, full_name, college_id, college_other, course, year, roll_no) on public.profiles to authenticated;
grant update (full_name, college_id, college_other, course, year, roll_no)     on public.profiles to authenticated;
-- join_attempts: no grants. Only join_class() touches it.

drop policy if exists colleges_read on public.colleges;
create policy colleges_read on public.colleges for select to authenticated
  using (active or public.is_staff());

drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_staff());

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles for insert to authenticated
  with check (id = auth.uid() and role = 'student');

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists classes_read on public.classes;
create policy classes_read on public.classes for select to authenticated
  using (public.is_staff() or exists (
    select 1 from public.enrolments e where e.class_id = classes.id and e.user_id = auth.uid()));

drop policy if exists enrolments_read on public.enrolments;
create policy enrolments_read on public.enrolments for select to authenticated
  using (user_id = auth.uid() or public.is_staff());

-- ---------- joining a class ----------

create or replace function public.join_class(p_code text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_uid   uuid := auth.uid();
  v_code  text := upper(regexp_replace(btrim(coalesce(p_code, '')), '\s+', '-', 'g'));
  v_class public.classes%rowtype;
  v_new   boolean;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'error', 'not_signed_in');
  end if;
  if not exists (select 1 from public.profiles where id = v_uid) then
    return jsonb_build_object('ok', false, 'error', 'no_profile');
  end if;
  if (select count(*) from public.join_attempts
      where user_id = v_uid and not ok and at > now() - interval '15 minutes') >= 10 then
    return jsonb_build_object('ok', false, 'error', 'too_many_tries');
  end if;

  select * into v_class from public.classes where code = v_code;
  if not found then
    insert into public.join_attempts (user_id, code, ok) values (v_uid, left(v_code, 40), false);
    return jsonb_build_object('ok', false, 'error', 'code_not_found');
  end if;
  if v_class.status <> 'open' then
    insert into public.join_attempts (user_id, code, ok) values (v_uid, v_code, false);
    return jsonb_build_object('ok', false, 'error', 'code_closed');
  end if;

  insert into public.enrolments (class_id, user_id) values (v_class.id, v_uid)
    on conflict do nothing;
  v_new := found;
  insert into public.join_attempts (user_id, code, ok) values (v_uid, v_code, true);

  return jsonb_build_object('ok', true, 'already', not v_new, 'class', jsonb_build_object(
    'id', v_class.id, 'code', v_class.code, 'title', v_class.title,
    'program_id', v_class.program_id, 'batch', v_class.batch,
    'college', (select name from public.colleges where id = v_class.college_id)));
end;
$$;

revoke all on function public.join_class(text) from public, anon;
grant execute on function public.join_class(text) to authenticated;
revoke all on function public.is_staff() from public, anon;
grant execute on function public.is_staff() to authenticated;
revoke all on function public.profiles_fill() from public, anon, authenticated;
