-- Daksh Learning classroom, Phase 3: the trainer page (/teach).
-- Run once in Supabase > SQL Editor on the Classroom project, after the Phase 1 and Phase 2 files
-- (see CLASSES-SETUP.md). Until this runs, the trainer page can show classes and rosters but
-- cannot create, close or change anything.

-- New classes record who made them.
alter table public.classes alter column created_by set default auth.uid();

-- ---------- access rules for trainers and admins ----------
-- Trainers and admins create and edit classes and colleges, and can remove a student from a class.
-- Students get nothing new here.

grant insert (code, program_id, college_id, batch, title, status, starts_on, ends_on, leaderboard) on public.classes to authenticated;
grant update (code, program_id, college_id, batch, title, status, starts_on, ends_on, leaderboard) on public.classes to authenticated;
grant insert (short_code, name, active) on public.colleges to authenticated;
grant update (short_code, name, active) on public.colleges to authenticated;
grant delete on public.enrolments to authenticated;

drop policy if exists classes_staff_insert on public.classes;
create policy classes_staff_insert on public.classes for insert to authenticated
  with check (public.is_staff());

drop policy if exists classes_staff_update on public.classes;
create policy classes_staff_update on public.classes for update to authenticated
  using (public.is_staff()) with check (public.is_staff());

drop policy if exists colleges_staff_insert on public.colleges;
create policy colleges_staff_insert on public.colleges for insert to authenticated
  with check (public.is_staff());

drop policy if exists colleges_staff_update on public.colleges;
create policy colleges_staff_update on public.colleges for update to authenticated
  using (public.is_staff()) with check (public.is_staff());

drop policy if exists enrolments_staff_delete on public.enrolments;
create policy enrolments_staff_delete on public.enrolments for delete to authenticated
  using (public.is_staff());

-- ---------- trainer accounts ----------
-- Admins make someone a trainer (or admin, or back to student) by the email they sign in with.
-- The person must have signed in once and filled in their profile.

create or replace function public.set_staff_role(p_email text, p_role text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_id   uuid;
  v_old  text;
begin
  if not exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') then
    return jsonb_build_object('ok', false, 'error', 'not_admin');
  end if;
  if p_role not in ('student', 'trainer', 'admin') then
    return jsonb_build_object('ok', false, 'error', 'bad_role');
  end if;
  select id, role into v_id, v_old from public.profiles where lower(email) = lower(btrim(coalesce(p_email, '')));
  if v_id is null then
    return jsonb_build_object('ok', false, 'error', 'no_profile');
  end if;
  if v_old = 'admin' and p_role <> 'admin'
     and (select count(*) from public.profiles where role = 'admin') <= 1 then
    return jsonb_build_object('ok', false, 'error', 'last_admin');
  end if;
  update public.profiles set role = p_role where id = v_id;
  return jsonb_build_object('ok', true, 'role', p_role);
end;
$$;

revoke all on function public.set_staff_role(text, text) from public, anon;
grant execute on function public.set_staff_role(text, text) to authenticated;
