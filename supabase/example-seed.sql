-- EXAMPLE ONLY. Not run automatically. Copy, change the values, then run in Supabase > SQL Editor.
-- Codes must be capital letters, numbers and hyphens, 4 to 32 characters, e.g. DGMC-AIBA-26.

-- 1. Make yourself admin (sign in on the site and fill in your profile first).
-- update public.profiles set role = 'admin' where email = 'YOUR-GOOGLE-EMAIL';

-- 2. Add colleges (short_code: 2 to 12 capital letters or numbers).
-- insert into public.colleges (short_code, name) values
--   ('EXAMPLE', 'Example College of Arts and Science');

-- 3. Add a class. program_id must match an id in programs.js: 'dam' or 'fma' today.
-- insert into public.classes (code, program_id, college_id, batch, title, starts_on, ends_on)
-- select 'EXAMPLE-FMA-26', 'fma', id, 'Example batch 2026-27', 'Finance and Marketing Analytics', '2027-01-05', '2027-03-31'
-- from public.colleges where short_code = 'EXAMPLE';
-- Join link to share: https://classroom.dakshlearning.com/join/EXAMPLE-FMA-26

-- 4. Close a code when a batch ends or a link leaks (students already in keep access).
-- update public.classes set status = 'closed' where code = 'EXAMPLE-FMA-26';

-- 5. Reset a leaked code: give the class a new code. Old link stops working, students already in stay in.
-- update public.classes set code = 'EXAMPLE-FMA-26B' where code = 'EXAMPLE-FMA-26';

-- 6. Who joined a class.
-- select p.full_name, p.roll_no, coalesce(c.name, p.college_other) as college, p.course, p.year, e.joined_at
-- from public.enrolments e join public.profiles p on p.id = e.user_id
-- join public.classes k on k.id = e.class_id left join public.colleges c on c.id = p.college_id
-- where k.code = 'EXAMPLE-FMA-26' order by p.roll_no;
