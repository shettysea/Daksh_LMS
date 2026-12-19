# Class codes and student profiles (Phase 1): how to switch them on

What this adds:
- Join links like `classroom.dakshlearning.com/join/DGMC-AIBA-26`, plus a "Join class" box on the home page.
- A one-time profile after first sign-in: name, college, course, year, roll number.
- "My classes" on the home page. Students see only the programs of the classes they joined. Trainers and admins see everything.
- A box on the sign-in page that tells students inside WhatsApp, Instagram and other app browsers to open the page in Chrome or Safari.
- Sign-in now returns students to the page they were going to, such as a join link.

Order does not matter. Until step 1 is done, the site works exactly as before (everyone sees every program).

## 1. Create the tables (5 minutes)
1. Supabase > project **Classroom** > SQL Editor > New query.
2. Paste the whole of `supabase/migrations/20261219000000_phase1_classes.sql` and click Run.
3. Table Editor should now show colleges, profiles, classes, enrolments, join_attempts.

The moment this runs, every signed-in student is asked for their profile on their next visit, and students who are not in a class see only the join box. So run it when you are ready to share join links.

## 2. Make yourself admin
1. Open the site, sign in, fill in your profile.
2. In the SQL Editor run (with your own Google email):
   `update public.profiles set role = 'admin' where email = 'your-google-email';`
3. Reload the site: you see every program again.

## 3. Add colleges and classes
Use the examples in `supabase/example-seed.sql`. Each class gets one code; the join link is `https://classroom.dakshlearning.com/join/CODE`. Close or change a code with the same file's examples. (A trainer page for this comes in Phase 3.)

## Switch the class filter off
In `classes.js`, set `ONLY_MY_CLASS_PROGRAMS = false` to show every program to every student while keeping profiles and join codes.

## Notes
- Wrong codes are limited to 10 tries per 15 minutes per student, to slow down guessing.
- Students cannot change their own role, see other students, or add themselves to a class without a code.
- This hides other programs from students on screen. A determined student could still load the lesson files directly; a real lock is a later phase.

# Phase 2: progress saved to the account

## Switch it on
1. Supabase > project **Classroom** > SQL Editor > New query.
2. Paste the whole of `supabase/migrations/20261220000000_phase2_progress.sql` and click Run.
3. Table Editor should now show a `progress` table.

Until this runs, progress stays in each browser exactly as before. After it runs, the next time a student opens the classroom, the progress in their browser is uploaded and merged with their account, so nobody loses XP. From then on every change saves to the account a few seconds after it happens.

## What students see
- The note under the programs says progress is saved to their account.
- Under My classes, a **Class leaderboard** with the top 10 by XP (first name and last initial only). Each student also sees their own place.

## Switch a class leaderboard off
`update public.classes set leaderboard = false where code = 'CODE';` (the Phase 3 trainer page has a switch for this).

## Notes
- Lesson notes stay on the device and are never uploaded.
- On a shared computer, a second student who signs in starts from their own account's progress, not from the previous student's.
- XP is worked out in the browser, so a student who edits their browser storage could inflate their own XP. Fine for motivation; don't use the leaderboard for marks.
