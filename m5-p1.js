LMS.lesson('m5', {
  id: 'p1', minutes: 25,
  title: 'How Module 5 works: plan, marks and rubric',
  intro: 'Thirty hours of practice is a lot of time. This lesson shows how to use it, what is assessed and how marks are earned.',
  sections: [
    { title: 'Your 30 hours', blocks: [
      { t: 'html', html: LMS.tbl(['Block', 'Approx. hours', 'What you do', 'Output'], [
        ['<b>Guided labs</b> (lessons 2 and 3)', '8', 'Instructor datasets: revise Modules 1 to 4 hands-on', 'Completed lab sheets'],
        ['<b>Troubleshooting clinic</b> (lesson 5)', '4', 'Bring your own problems. Fix errors. Doubt solving', 'A list of fixes in your log book'],
        ['<b>Final project</b> (lesson 4)', '12', 'Independent dataset analysis with charts or a dashboard', 'Dataset, analysis file, report, presentation'],
        ['<b>Peer review and mock exam</b> (lesson 6)', '6', 'Review another student\'s work and take a timed practical', 'Review sheet and mock exam answers']]) +
        '<p>Treat it like a job: arrive with a plan, work in focused blocks, and write the log book the same day.</p>' },
      { t: 'html', html: '<h4>How the course is assessed</h4><p class="muted">Component marks follow the syllabus given to your class. Your faculty will confirm the final split.</p>' + LMS.tbl(['Component', 'Marks', 'What is looked for'], [
        ['Practical assignments with log book (CIA)', '20', 'Every practical done, log entries with dates, numbers and honest problems'],
        ['Mini project: dataset, analysis, presentation (CIA)', '25', 'Real data, cleaned, analysed, clear presentation'],
        ['Participation and attendance (CIA)', '10', 'Present, working and helping others'],
        ['Semester practical exam (2 hours)', '50', 'First question is a basic data analysis task on a given dataset; further tasks on charts, metrics and a short interpretation']]) },
      { t: 'html', html: '<h4>Rubric for the final project (25 marks)</h4>' + LMS.tbl(['Criterion', 'Marks', 'Full marks look like'], [
        ['Question and data', '4', 'A clear question, a real dataset, source and date named'],
        ['Cleaning', '5', 'Errors found, cleaned with a complete cleaning log, original kept'],
        ['Analysis', '6', 'Right calculations, rates not just counts, median vs mean chosen well, a finding backed by numbers'],
        ['Visuals', '5', 'Right chart types, honest axes, finding titles, clean layout, a dashboard or 3 to 5 charts'],
        ['Story and recommendation', '3', 'Clear headline, a recommended action, limits stated'],
        ['Presentation', '2', '5 minutes, clear voice, answers questions']]) },
      { t: 'checklist', id: 'm5p1-plan', title: 'Set up your workspace', items: ['Folder created: Raw, Clean, Charts, Report, Log', 'Log book started with today\'s date', 'Datasets from the instructor downloaded and kept untouched', 'A backup (cloud or pen drive) of your project', 'Project question idea written down (1 line)'] },
      { t: 'notepad', id: 'm5p1-goals', title: 'My goals for Module 5', placeholder: 'Skills I want to be strong in, what I will finish each week', text: 'Skill I want to improve most:\nBy the end of week 1 I will have:\nBy the end of week 2 I will have:\nWho I will ask for help:\nMy project question (draft):' }
    ] },
    { title: 'Good habits', blocks: [
      { t: 'html', html: LMS.ul(['<b>Save versions.</b> project_v1, v2, v3. Never overwrite the only copy.', '<b>Write as you go.</b> A log entry takes 5 minutes now and 50 minutes if you wait a week.', '<b>Check every number twice.</b> Recalculate one figure by hand or with a different method.', '<b>Ask for help early,</b> with the exact error message and what you tried.', '<b>Explain your work aloud</b> to a classmate. Where you stumble is where you need to revise.', '<b>Time-box.</b> Stuck for 20 minutes? Note the problem and move on, then ask.']) },
      { t: 'quiz', id: 'm5p1-quiz', title: 'Lesson 1 quiz', questions: [
        { q: 'The CIA mini project carries:', options: ['10 marks', '20 marks', '25 marks', '50 marks'], answer: 2, why: 'Mini project: 25 marks.' },
        { q: 'The first task of the practical exam is:', options: ['A video edit', 'A basic data analysis on a given dataset', 'An essay', 'A viva only'], answer: 1, why: 'Per the syllabus.' },
        { q: 'You should keep the original raw data:', options: ['Never', 'Always untouched', 'Only when asked', 'Only in pdf'], answer: 1, why: 'Work on a copy.' },
        { q: 'Practical assignments with the log book are assessed for:', options: ['Only the final answer', 'Every practical done, with dated entries, numbers and honest problems', 'Handwriting', 'Length'], answer: 1, why: 'The log book proves the work.' },
        { q: 'When stuck for 20 minutes you should:', options: ['Quit', 'Note it, move on and ask for help', 'Delete the data', 'Copy a friend'], answer: 1, why: 'Time-box and ask early.' }
      ] }
    ] }
  ]
});
