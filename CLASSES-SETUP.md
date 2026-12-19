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

# Phase 3: the trainer page

## Switch it on
1. Supabase > project **Classroom** > SQL Editor > New query.
2. Paste the whole of `supabase/migrations/20261221000000_phase3_trainer.sql` and click Run.
3. Make sure your own account is admin (Phase 1, step 2). Then open `https://classroom.dakshlearning.com/teach`. Staff also see a **Trainer page** link under My classes.

Before step 2 the page still opens and shows classes and rosters, but creating or changing anything is refused by the database.

## What it does
- **Classes:** every class with its code, college, batch, student count and status. Copy the join link or a ready WhatsApp message.
- **New class:** pick program and college; the title and code fill in (like DGMC-FMA-26) and you can edit both. Add a college from the same page.
- **One class:** close or reopen the code, change the code if the link leaked (the old link stops working, students already in keep access), switch the leaderboard on or off.
- **Students:** roster with roll number, college, course and year, join date, and (after Phase 2) XP, lessons done, streak and last active. Filter by college, download CSV for college reports, remove a student.
- **Trainers:** admins give or remove trainer access by the email the person signs in with. They must sign in once and fill in their profile first.

## Notes
- Trainers see every class and every student, across colleges. Faculty logins that see only their own college are a later phase.
- CSV files open in Excel and Google Sheets. Cells starting with = + - @ get a leading ' so they never run as formulas.

# Phase 4: live sessions, attendance and questions

## Switch it on
1. Phase 3 must be switched on first.
2. Supabase > project **Classroom** > SQL Editor > New query.
3. Paste the whole of `supabase/migrations/20261222000000_phase4_live.sql` and click Run.
4. Table Editor should now show `sessions`, `attendance`, `polls`, `poll_answers` and `session_attempts`.

Until this runs, the class pages show "Live sessions are not switched on yet" and `/here` tells students the same.

## In the lecture
1. Trainer page > the class > **Start session** (or the **Live** tab). Pick how long students can mark (10 minutes is the default) and whether the code changes every minute (default) or stays the same.
2. The screen shows a 6-character code, a QR code and `classroom.dakshlearning.com/here`. Press **Full screen** and put it on the projector.
3. Students scan the QR, or open the classroom and type the code under **In a lecture now?**. They must be signed in, have a profile and have joined that class.
4. The head count updates every few seconds. **+5 minutes**, **+15 minutes** and **End attendance** change the window. Mark someone present or absent by hand in **Who is here**.
5. **Questions:** add a question with 2 to 6 answers (and the correct letter, if there is one), then **Ask now**. Students who are marked present see it on their phone. **Close and show answer** shows the right answer and the result bars to everyone. One question is open at a time.

## Attendance sheet for the college
On the class page, pick the month and press **Download attendance CSV**: one row per student (roll number, name, college, course, year), one P or A column per session, then present, total and %. It feeds the college sheets; it does not replace them.

## How the code is protected
- The code changes every minute, worked out on the database from a secret that is never sent to any browser. A photo of the screen sent to a friend at home stops working within about two minutes (unless you picked one code for the whole session).
- A code only works while the session is open, and only for students in that class.
- 10 wrong codes in 15 minutes blocks a student from trying again for a while.
- A student cannot mark anyone else present, and cannot see other students' answers.

## Notes
- Times (start, +5 minutes, end) use the database clock, so a laptop with the wrong time cannot cut a session short.
- A session can stay open for at most 12 hours.

# Phase 5: admin and trainer logins, trainer requests, one code for students

## What it does
- **Admin login:** `classroom.dakshlearning.com/admin`. **Trainer login:** `classroom.dakshlearning.com/trainer`. Both use Google sign-in and go to the trainer page. The student sign-in page links to both.
- **Trainer requests:** a new trainer signs in at /trainer and presses **Request trainer access**. They never see the student profile form. The admin sees the request under **Trainers** (the menu shows the count) and presses **Approve** or **Decline**. Approve makes them a trainer.
- **One code for students:** the home page has one box. A class code (like DGMC-FMA-26) joins the class. The 6-character code on the projector marks attendance, and if the student is not in that class yet, it adds them to it (open classes only). So in a lecture, sign-in plus the code on the screen is all a student needs, after the one-time profile.
- The Arcade tab is gone from the top bar. Lessons, XP and the leaderboard stay.

## Set it up
1. Merge the pull request.
2. Run `supabase/migrations/20261223000000_phase5_access.sql` once in the SQL Editor. Until it runs, trainer requests show "not switched on yet" and live codes still need the class code first.
