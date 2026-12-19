-- Daksh Learning classroom, Phase 4: live session codes, attendance and polls.
-- Run once in Supabase > SQL Editor on the Classroom project, after the Phase 1 to 3 files
-- (see CLASSES-SETUP.md). Until this runs, the trainer page shows no Live sessions panel
-- and /here tells students that live sessions are not switched on yet.

-- ---------- tables ----------

-- One row per lecture. The code students type is worked out from seed and the clock
-- (see session_code_at), so it can change every minute. seed is never shown to students.
create table if not exists public.sessions (
  id           uuid primary key default gen_random_uuid(),
  class_id     uuid not null references public.classes (id) on delete cascade,
  title        text check (title is null or char_length(title) <= 120),
  seed         text not null default replace(gen_random_uuid()::text, '-', ''),
  rotate_secs  integer not null default 60 check (rotate_secs = 0 or rotate_secs between 15 and 600),
  opens_at     timestamptz not null default now(),
  expires_at   timestamptz not null default now() + interval '10 minutes',
  closed_at    timestamptz,
  created_by   uuid references auth.users (id) on delete set null default auth.uid(),
  created_at   timestamptz not null default now(),
  check (expires_at > opens_at and expires_at <= opens_at + interval '12 hours')
);
create index if not exists sessions_class_idx on public.sessions (class_id, opens_at desc);

create table if not exists public.attendance (
  session_id  uuid not null references public.sessions (id) on delete cascade,
  user_id     uuid not null references auth.users (id) on delete cascade,
  marked_at   timestamptz not null default now(),
  method      text not null default 'code' check (method in ('code', 'trainer')),
  primary key (session_id, user_id)
);
create index if not exists attendance_user_idx on public.attendance (user_id);

create table if not exists public.polls (
  id          uuid primary key default gen_random_uuid(),
  session_id  uuid not null references public.sessions (id) on delete cascade,
  question    text not null check (char_length(btrim(question)) between 1 and 300),
  options     jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 2 and 6),
  correct     integer check (correct is null or correct >= 0),
  status      text not null default 'draft' check (status in ('draft', 'open', 'closed')),
  opened_at   timestamptz,
  created_at  timestamptz not null default now()
);
create index if not exists polls_session_idx on public.polls (session_id, created_at);

create table if not exists public.poll_answers (
  poll_id      uuid not null references public.polls (id) on delete cascade,
  user_id      uuid not null references auth.users (id) on delete cascade,
  choice       integer not null check (choice >= 0),
  answered_at  timestamptz not null default now(),
  primary key (poll_id, user_id)
);

-- Wrong session codes, only used to slow down guessing.
create table if not exists public.session_attempts (
  id       bigint generated always as identity primary key,
  user_id  uuid not null references auth.users (id) on delete cascade,
  ok       boolean not null,
  at       timestamptz not null default now()
);
create index if not exists session_attempts_user_at_idx on public.session_attempts (user_id, at desc);

-- ---------- codes ----------

-- Six characters from an alphabet without look-alikes (no 0/O, 1/I/L).
create or replace function public.session_code_at(p_seed text, p_window bigint)
returns text
language plpgsql immutable set search_path = public
as $$
declare
  a  text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  b  bytea := decode(md5(p_seed || ':' || p_window::text), 'hex');
  r  text := '';
begin
  for i in 0..5 loop
    r := r || substr(a, (get_byte(b, i) % 31) + 1, 1);
  end loop;
  return r;
end;
$$;

create or replace function public.session_window(p_rotate integer, p_at timestamptz default now())
returns bigint
language sql immutable
as $$
  select case when p_rotate = 0 then 0::bigint else floor(extract(epoch from p_at) / p_rotate)::bigint end;
$$;

-- For the trainer's projector: the code to show now and when it changes.
create or replace function public.session_code(p_session uuid)
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare
  s  public.sessions%rowtype;
  w  bigint;
begin
  if not public.is_staff() then
    return jsonb_build_object('ok', false, 'error', 'not_staff');
  end if;
  select * into s from public.sessions where id = p_session;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'not_found');
  end if;
  w := public.session_window(s.rotate_secs);
  return jsonb_build_object(
    'ok', true,
    'code', public.session_code_at(s.seed, w),
    'live', s.closed_at is null and now() >= s.opens_at and now() < s.expires_at,
    'changes_in', case when s.rotate_secs = 0 then null
                       else s.rotate_secs - (floor(extract(epoch from now()))::bigint % s.rotate_secs) end,
    'expires_at', s.expires_at,
    'closed_at', s.closed_at,
    'server_now', now());
end;
$$;

-- Start, extend, end or reopen a session on the database clock, so a trainer's laptop clock
-- being off never cuts a session short.
create or replace function public.start_session(p_class uuid, p_title text default null, p_minutes integer default 10, p_rotate integer default 60)
returns uuid
language plpgsql security definer set search_path = public
as $$
declare v_id uuid;
begin
  if not public.is_staff() then raise exception 'not_staff' using errcode = '42501'; end if;
  insert into public.sessions (class_id, title, rotate_secs, opens_at, expires_at, created_by)
  values (p_class, nullif(btrim(p_title), ''), coalesce(p_rotate, 60), now(),
          now() + make_interval(mins => least(greatest(coalesce(p_minutes, 10), 1), 720)), auth.uid())
  returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.session_time(p_session uuid, p_add_minutes integer default 0, p_end boolean default false)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if not public.is_staff() then raise exception 'not_staff' using errcode = '42501'; end if;
  if p_end then
    update public.sessions set closed_at = now() where id = p_session;
  else
    update public.sessions
      set closed_at = null,
          expires_at = least(greatest(now(), expires_at) + make_interval(mins => greatest(coalesce(p_add_minutes, 0), 0)),
                             opens_at + interval '12 hours')
      where id = p_session;
  end if;
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
end;
$$;

-- ---------- marking attendance ----------

create or replace function public.mark_attendance(p_code text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_uid   uuid := auth.uid();
  v_code  text := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
  s       public.sessions%rowtype;
  hit     public.sessions%rowtype;
  v_new   boolean;
  v_class public.classes%rowtype;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'error', 'not_signed_in');
  end if;
  if not exists (select 1 from public.profiles where id = v_uid) then
    return jsonb_build_object('ok', false, 'error', 'no_profile');
  end if;
  if (select count(*) from public.session_attempts
      where user_id = v_uid and not ok and at > now() - interval '15 minutes') >= 10 then
    return jsonb_build_object('ok', false, 'error', 'too_many_tries');
  end if;

  -- Live sessions whose code matches now or the previous rotation (a little grace for slow typing).
  -- When two live sessions share a code, prefer the one in the student's own class.
  for s in
    select x.* from public.sessions x
    where x.closed_at is null and now() >= x.opens_at and now() < x.expires_at
    order by exists (select 1 from public.enrolments e where e.class_id = x.class_id and e.user_id = v_uid) desc, x.opens_at desc
  loop
    if length(v_code) = 6 and (
         public.session_code_at(s.seed, public.session_window(s.rotate_secs)) = v_code
      or (s.rotate_secs > 0 and public.session_code_at(s.seed, public.session_window(s.rotate_secs) - 1) = v_code)) then
      hit := s; exit;
    end if;
  end loop;

  if hit.id is null then
    insert into public.session_attempts (user_id, ok) values (v_uid, false);
    return jsonb_build_object('ok', false, 'error', 'code_wrong');
  end if;

  select * into v_class from public.classes where id = hit.class_id;
  if not exists (select 1 from public.enrolments where class_id = hit.class_id and user_id = v_uid) then
    insert into public.session_attempts (user_id, ok) values (v_uid, true);
    return jsonb_build_object('ok', false, 'error', 'not_in_class', 'class_title', v_class.title);
  end if;

  insert into public.attendance (session_id, user_id, method) values (hit.id, v_uid, 'code')
    on conflict do nothing;
  v_new := found;
  insert into public.session_attempts (user_id, ok) values (v_uid, true);
  return jsonb_build_object('ok', true, 'already', not v_new, 'session_id', hit.id,
    'session_title', hit.title, 'class_title', v_class.title, 'class_code', v_class.code,
    'program_id', v_class.program_id, 'marked_at', now());
end;
$$;

-- ---------- polls for students ----------

-- The poll a student should see now in a session they are marked present for:
-- the open one, or else the most recently closed one with its results.
create or replace function public.live_poll(p_session uuid)
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  p     public.polls%rowtype;
  v_my  integer;
  v_cnt jsonb;
begin
  if v_uid is null or not exists (select 1 from public.attendance where session_id = p_session and user_id = v_uid) then
    return jsonb_build_object('ok', false, 'error', 'not_present');
  end if;
  select * into p from public.polls where session_id = p_session and status = 'open' order by opened_at desc nulls last limit 1;
  if not found then
    select * into p from public.polls where session_id = p_session and status = 'closed' order by opened_at desc nulls last limit 1;
  end if;
  if not found then
    return jsonb_build_object('ok', true, 'poll', null);
  end if;
  select choice into v_my from public.poll_answers where poll_id = p.id and user_id = v_uid;
  if p.status = 'closed' then
    select coalesce(jsonb_object_agg(choice::text, n), '{}'::jsonb) into v_cnt
      from (select choice, count(*) n from public.poll_answers where poll_id = p.id group by choice) t;
  end if;
  return jsonb_build_object('ok', true, 'poll', jsonb_build_object(
    'id', p.id, 'question', p.question, 'options', p.options, 'status', p.status, 'my_choice', v_my,
    'correct', case when p.status = 'closed' then p.correct end,
    'counts', v_cnt));
end;
$$;

create or replace function public.answer_poll(p_poll uuid, p_choice integer)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  p     public.polls%rowtype;
begin
  select * into p from public.polls where id = p_poll;
  if not found or p.status <> 'open' then
    return jsonb_build_object('ok', false, 'error', 'poll_closed');
  end if;
  if v_uid is null or not exists (select 1 from public.attendance where session_id = p.session_id and user_id = v_uid) then
    return jsonb_build_object('ok', false, 'error', 'not_present');
  end if;
  if p_choice is null or p_choice < 0 or p_choice >= jsonb_array_length(p.options) then
    return jsonb_build_object('ok', false, 'error', 'bad_choice');
  end if;
  insert into public.poll_answers (poll_id, user_id, choice) values (p.id, v_uid, p_choice)
    on conflict (poll_id, user_id) do update set choice = excluded.choice, answered_at = now();
  return jsonb_build_object('ok', true, 'choice', p_choice);
end;
$$;

-- ---------- access rules ----------
-- Students: no direct access to these tables. They mark attendance and answer polls only
-- through the functions above, and read their own attendance rows.
-- Trainers and admins: start, extend and end sessions (through the functions), mark or unmark attendance by hand,
-- run polls, and read everything (except the code seed, which only the functions use).

alter table public.sessions         enable row level security;
alter table public.attendance       enable row level security;
alter table public.polls            enable row level security;
alter table public.poll_answers     enable row level security;
alter table public.session_attempts enable row level security;

revoke all on public.sessions, public.attendance, public.polls, public.poll_answers, public.session_attempts from anon, authenticated;

grant select (id, class_id, title, rotate_secs, opens_at, expires_at, closed_at, created_by, created_at) on public.sessions to authenticated;
grant update (title) on public.sessions to authenticated;
-- Sessions are started, extended and ended through start_session and session_time (database clock).
grant select on public.attendance to authenticated;
grant insert (session_id, user_id, method) on public.attendance to authenticated;
grant delete on public.attendance to authenticated;
grant select on public.polls to authenticated;
grant insert (session_id, question, options, correct) on public.polls to authenticated;
grant update (question, options, correct, status, opened_at) on public.polls to authenticated;
grant delete on public.polls to authenticated;
grant select on public.poll_answers to authenticated;

drop policy if exists sessions_staff on public.sessions;
create policy sessions_staff on public.sessions for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

drop policy if exists attendance_read on public.attendance;
create policy attendance_read on public.attendance for select to authenticated
  using (user_id = auth.uid() or public.is_staff());

drop policy if exists attendance_staff_insert on public.attendance;
create policy attendance_staff_insert on public.attendance for insert to authenticated
  with check (public.is_staff() and method = 'trainer');

drop policy if exists attendance_staff_delete on public.attendance;
create policy attendance_staff_delete on public.attendance for delete to authenticated
  using (public.is_staff());

drop policy if exists polls_staff on public.polls;
create policy polls_staff on public.polls for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

drop policy if exists poll_answers_staff_read on public.poll_answers;
create policy poll_answers_staff_read on public.poll_answers for select to authenticated
  using (public.is_staff());

revoke all on function public.start_session(uuid, text, integer, integer) from public, anon;
grant execute on function public.start_session(uuid, text, integer, integer) to authenticated;
revoke all on function public.session_time(uuid, integer, boolean) from public, anon;
grant execute on function public.session_time(uuid, integer, boolean) to authenticated;
revoke all on function public.session_code(uuid) from public, anon;
grant execute on function public.session_code(uuid) to authenticated;
revoke all on function public.mark_attendance(text) from public, anon;
grant execute on function public.mark_attendance(text) to authenticated;
revoke all on function public.live_poll(uuid) from public, anon;
grant execute on function public.live_poll(uuid) to authenticated;
revoke all on function public.answer_poll(uuid, integer) from public, anon;
grant execute on function public.answer_poll(uuid, integer) to authenticated;
revoke all on function public.session_code_at(text, bigint) from public, anon, authenticated;
revoke all on function public.session_window(integer, timestamptz) from public, anon;
grant execute on function public.session_window(integer, timestamptz) to authenticated;
