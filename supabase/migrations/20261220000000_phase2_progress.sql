-- Daksh Learning classroom, Phase 2: progress saved to the student's account, and class leaderboards.
-- Run once in Supabase > SQL Editor on the Classroom project, after the Phase 1 file (see CLASSES-SETUP.md).
-- Safe to run before or after the site code is deployed. Until this runs, progress stays in the
-- browser only, exactly as before, and no leaderboard shows.

-- ---------- table ----------

-- One row per student. data is the same shape the site keeps in the browser
-- (lessons, quiz, checks, games, days, seen), without personal lesson notes.
-- xp, lessons_done and streak are copies worked out by the site, for rosters and leaderboards.
create table if not exists public.progress (
  user_id       uuid primary key references auth.users (id) on delete cascade,
  data          jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 262144),
  xp            integer not null default 0 check (xp between 0 and 10000000),
  lessons_done  integer not null default 0 check (lessons_done between 0 and 100000),
  streak        integer not null default 0 check (streak between 0 and 10000),
  updated_at    timestamptz not null default now()
);

-- Trainers can switch a class's leaderboard off. On by default.
alter table public.classes add column if not exists leaderboard boolean not null default true;

create or replace function public.progress_touch()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists progress_touch on public.progress;
create trigger progress_touch before insert or update on public.progress
  for each row execute function public.progress_touch();

-- ---------- access rules ----------
-- Students read and write only their own row. Trainers and admins read every row.

alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select on public.progress to authenticated;
grant insert (user_id, data, xp, lessons_done, streak) on public.progress to authenticated;
grant update (user_id, data, xp, lessons_done, streak) on public.progress to authenticated;

drop policy if exists progress_read on public.progress;
create policy progress_read on public.progress for select to authenticated
  using (user_id = auth.uid() or public.is_staff());

drop policy if exists progress_insert_own on public.progress;
create policy progress_insert_own on public.progress for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists progress_update_own on public.progress;
create policy progress_update_own on public.progress for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- class leaderboard ----------
-- Top students by XP in one class, shown as first name and last initial only.
-- Only members of the class (and trainers) can read it. The caller's own row is
-- always included, even outside the top. Empty when the class has it switched off.

create or replace function public.class_leaderboard(p_class uuid, p_limit integer default 10)
returns table (rank integer, name text, xp integer, me boolean)
language plpgsql stable security definer set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then return; end if;
  if not public.is_staff() and not exists (
      select 1 from public.enrolments e where e.class_id = p_class and e.user_id = v_uid) then
    return;
  end if;
  if not exists (select 1 from public.classes c where c.id = p_class and c.leaderboard) then
    return;
  end if;
  return query
    with ranked as (
      select (rank() over (order by coalesce(g.xp, 0) desc))::integer as rk,
             p.full_name, coalesce(g.xp, 0) as x, e.user_id = v_uid as is_me
      from public.enrolments e
      join public.profiles p on p.id = e.user_id
      left join public.progress g on g.user_id = e.user_id
      where e.class_id = p_class and p.role = 'student'
    )
    select r.rk,
           split_part(btrim(r.full_name), ' ', 1)
             || case when position(' ' in btrim(r.full_name)) > 0
                     then ' ' || upper(left(reverse(split_part(reverse(btrim(r.full_name)), ' ', 1)), 1)) || '.'
                     else '' end,
           r.x, r.is_me
    from ranked r
    where r.rk <= greatest(1, least(coalesce(p_limit, 10), 50)) or r.is_me
    order by r.rk, r.full_name;
end;
$$;

revoke all on function public.class_leaderboard(uuid, integer) from public, anon;
grant execute on function public.class_leaderboard(uuid, integer) to authenticated;
revoke all on function public.progress_touch() from public, anon, authenticated;
