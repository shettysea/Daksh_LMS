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
