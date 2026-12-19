-- Daksh Learning classroom, Phase 5: trainer access requests and one-code attendance.
-- Run once in Supabase > SQL Editor on the Classroom project, after Phases 1 to 4.
-- Safe to run twice.
--
-- 1. Trainers sign in at /trainer and press "Request trainer access".
--    The admin sees the request on the trainer page and approves or declines it.
-- 2. A student who types the live code shown in a lecture is added to that class
--    automatically (if the class is open), so the code on the screen is the only step.

create table if not exists public.staff_requests (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null check (char_length(btrim(full_name)) between 1 and 120),
  org         text check (org is null or char_length(org) <= 160),
  note        text check (note is null or char_length(note) <= 300),
  status      text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  created_at  timestamptz not null default now(),
  decided_at  timestamptz,
  decided_by  uuid references auth.users (id) on delete set null
);

alter table public.staff_requests enable row level security;
revoke all on public.staff_requests from anon, authenticated;
grant select on public.staff_requests to authenticated;

drop policy if exists staff_requests_read on public.staff_requests;
create policy staff_requests_read on public.staff_requests for select to authenticated
  using (user_id = auth.uid()
         or exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

-- Ask for trainer access. Creates a short profile if the person has none yet,
-- so trainers never see the student profile form.
create or replace function public.request_trainer_access(p_name text, p_org text default null, p_note text default null)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_uid   uuid := auth.uid();
  v_role  text;
  v_name  text := btrim(coalesce(p_name, ''));
  v_org   text := nullif(btrim(coalesce(p_org, '')), '');
  v_note  text := nullif(btrim(coalesce(p_note, '')), '');
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'error', 'not_signed_in');
  end if;
  if char_length(v_name) < 2 then
    return jsonb_build_object('ok', false, 'error', 'name_needed');
  end if;
  select role into v_role from public.profiles where id = v_uid;
  if v_role in ('trainer', 'admin') then
    return jsonb_build_object('ok', true, 'status', 'approved', 'already', true);
  end if;
  if v_role is null then
    insert into public.profiles (id, full_name, college_other, course, year, roll_no, role)
    values (v_uid, left(v_name, 120), left(coalesce(v_org, 'Trainer'), 160), 'Trainer', 'Staff', '-', 'student');
  end if;
  insert into public.staff_requests (user_id, full_name, org, note, status, created_at, decided_at, decided_by)
  values (v_uid, left(v_name, 120), left(v_org, 160), left(v_note, 300), 'pending', now(), null, null)
  on conflict (user_id) do update
    set full_name = excluded.full_name, org = excluded.org, note = excluded.note,
        status = 'pending', created_at = now(), decided_at = null, decided_by = null;
  return jsonb_build_object('ok', true, 'status', 'pending');
end;
$$;

-- Admin approves (role becomes trainer) or declines a request.
create or replace function public.decide_staff_request(p_user uuid, p_approve boolean)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_req public.staff_requests%rowtype;
begin
  if not exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') then
    return jsonb_build_object('ok', false, 'error', 'not_admin');
  end if;
  select * into v_req from public.staff_requests where user_id = p_user;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'not_found');
  end if;
  update public.staff_requests
    set status = case when p_approve then 'approved' else 'declined' end,
        decided_at = now(), decided_by = auth.uid()
    where user_id = p_user;
  if p_approve then
    update public.profiles set role = 'trainer' where id = p_user and role = 'student';
  end if;
  return jsonb_build_object('ok', true, 'status', case when p_approve then 'approved' else 'declined' end);
end;
$$;

revoke all on function public.request_trainer_access(text, text, text) from public, anon;
grant execute on function public.request_trainer_access(text, text, text) to authenticated;
revoke all on function public.decide_staff_request(uuid, boolean) from public, anon;
grant execute on function public.decide_staff_request(uuid, boolean) to authenticated;

-- One-code attendance: the live code also adds the student to an open class.
create or replace function public.mark_attendance(p_code text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_uid    uuid := auth.uid();
  v_code   text := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
  s        public.sessions%rowtype;
  hit      public.sessions%rowtype;
  v_new    boolean;
  v_joined boolean := false;
  v_class  public.classes%rowtype;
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
    if v_class.status <> 'open' then
      insert into public.session_attempts (user_id, ok) values (v_uid, true);
      return jsonb_build_object('ok', false, 'error', 'not_in_class', 'class_title', v_class.title);
    end if;
    insert into public.enrolments (class_id, user_id) values (hit.class_id, v_uid) on conflict do nothing;
    v_joined := true;
  end if;

  insert into public.attendance (session_id, user_id, method) values (hit.id, v_uid, 'code')
    on conflict do nothing;
  v_new := found;
  insert into public.session_attempts (user_id, ok) values (v_uid, true);
  return jsonb_build_object('ok', true, 'already', not v_new, 'joined', v_joined, 'session_id', hit.id,
    'session_title', hit.title, 'class_title', v_class.title, 'class_code', v_class.code,
    'program_id', v_class.program_id, 'marked_at', now());
end;
$$;

revoke all on function public.mark_attendance(text) from public, anon;
grant execute on function public.mark_attendance(text) to authenticated;
