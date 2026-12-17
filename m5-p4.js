LMS.lesson('m5', {
  id: 'p4', minutes: 50,
  title: 'The final project: brief, workflow and report template',
  intro: 'Your independent project is the heart of Module 5. This lesson gives you the brief, a week-by-week workflow, ideas, a report template and a presentation plan.',
  sections: [
    { title: 'The brief', blocks: [
      { t: 'html', html: '<p><b>Task.</b> Choose a media question, find or collect a real dataset of at least 40 rows, clean it, analyse it, visualise it and deliver a report and a 5-minute presentation with a clear recommendation.</p>' + LMS.tbl(['Deliverable', 'Details'], [['1. Project proposal', 'One page: question, data source, method, risks (submit in week 1)'], ['2. Dataset files', 'Raw sheet untouched, Clean sheet, cleaning log'], ['3. Analysis file', 'Excel, Sheets, Tableau Public or Power BI workbook with formulas and pivots visible'], ['4. Visuals', '3 to 5 charts or a one-page dashboard'], ['5. Report', '2 to 3 pages using the template below'], ['6. Presentation', '5 minutes, 5 slides, plus 2 minutes of questions'], ['7. Log book', 'Dated entries of what you did, found and fixed']]) },
      { t: 'html', html: '<h4>Project ideas</h4>' + LMS.tbl(['Area', 'Question', 'Data you can use (public or collected)'], [
        ['Social media', 'Which content format and posting time works best for [a public brand or news page]?', '30 to 60 posts recorded by hand from a public page'],
        ['Film and OTT', 'What drives box-office or rating of Hindi films in the last 3 years?', 'Public box-office tables and ratings lists'],
        ['News', 'How does coverage of a topic vary across 4 news websites?', 'Headlines collected for 2 weeks, tagged by topic'],
        ['Advertising', 'Which ad campaigns of a sector got the most engagement and why?', 'Public YouTube view counts and likes'],
        ['Music and audio', 'How have streaming charts changed in a year?', 'Public chart tables'],
        ['Sports', 'Which team, player or format gets the most social buzz during a tournament?', 'Public follower counts and post metrics'],
        ['Audience survey', 'How do students in your college consume news?', 'A survey of 40+ respondents with a Google Form'],
        ['Public datasets', 'A trend in a government or open dataset related to media', 'data.gov.in, Kaggle, TRAI, BARC public releases']]) +
        '<p><b>Data rules.</b> Use public data or data you collect yourself with consent. Do not collect personal details. State the source and date. If you use a survey, keep answers anonymous.</p>' },
      { t: 'callout', kind: 'tip', title: 'A good project question', html: '<p>It is specific, can be answered with data you can get in a week, and leads to an action. "How is Instagram used?" is too wide. "Which of the three formats on [page] gives the highest engagement rate per post, and what should it post next week?" is a project.</p>' }
    ] },
    { title: 'Workflow and timeline', blocks: [
      { t: 'stepper', title: 'Twelve project hours, step by step', steps: [
        { title: 'Hours 1 to 2: question and data', text: 'Write the proposal. Find the data source. Collect or download the data. Save the raw copy.', example: '60 posts from a public news page recorded in a sheet.' },
        { title: 'Hours 3 to 4: clean', text: 'Run the first-look routine. Fix errors. Write the cleaning log.', example: 'Dates standardised, 3 duplicates removed.' },
        { title: 'Hours 5 to 7: analyse', text: 'Derived columns, pivots, statistics, trends. Write down each finding with its number.', example: 'Median ER by format. Best day. Outliers explained.' },
        { title: 'Hours 8 to 9: visualise', text: 'Choose the right chart for each finding. Polish with the checklist.', example: '4 charts with finding titles.' },
        { title: 'Hours 10 to 11: report and slides', text: 'Write the report with the template. Build five slides.', example: 'Headline, findings, recommendation, limits.' },
        { title: 'Hour 12: practise and check', text: 'Rehearse the presentation. Check every number. Peer-check the report.', example: '5 minutes, timed.' }
      ] },
      { t: 'html', html: '<h4>Report template</h4><div class="formula">1. Title: the main finding as a headline<br>2. Name, course, date, data source and period<br>3. Summary: question, answer, recommendation (4 lines)<br>4. Data: where from, how many rows, how it was collected<br>5. Cleaning: what was wrong, what you did (table from your log)<br>6. Findings: 3 findings, each with a chart, a number and one sentence of meaning<br>7. Recommendation: specific actions<br>8. Limits: sample size, period, what could mislead<br>9. Appendix: data table, formulas, cleaning log</div>' },
      { t: 'html', html: '<h4>Presentation plan (5 slides, 5 minutes)</h4>' + LMS.tbl(['Slide', 'Content', 'Time'], [['1', 'Headline finding and the question', '45 sec'], ['2', 'Data and cleaning in one picture (rows, errors fixed)', '45 sec'], ['3', 'Finding 1 with chart', '1 min'], ['4', 'Findings 2 and 3 with charts', '1.5 min'], ['5', 'Recommendation and limits', '1 min']]) }
    ] },
    { title: 'Plan your project', blocks: [
      { t: 'notepad', id: 'm5p4-proposal', title: 'Project proposal (one page)', help: 'Saved in this browser.', placeholder: 'Question, data source, method, deliverable, risks', text: 'Project title (as a question):\nWhy it matters to a media person:\nData source and how I will get it:\nExpected number of rows:\nCleaning issues I expect:\nMetrics and charts I will use:\nThe decision this will help with:\nRisks and how I will handle them:' },
      { t: 'checklist', id: 'm5p4-final', title: 'Submission checklist', items: ['Proposal approved by faculty', 'Raw data untouched in its own sheet', 'Clean data and cleaning log complete', 'All formulas visible, no hard-coded totals', 'Every chart has a finding title, units and source', 'Report follows the template (2 to 3 pages)', 'Five slides, rehearsed to 5 minutes', 'Every number in the report matches the sheet', 'Log book up to date', 'File names clear (Name_Project_v3)'] },
      { t: 'quiz', id: 'm5p4-quiz', title: 'Lesson 4 quiz', questions: [
        { q: 'A good project question is:', options: ['Very broad', 'Specific, answerable with available data, and tied to an action', 'Impossible to measure', 'About private data'], answer: 1, why: 'Scope and action.' },
        { q: 'The raw data sheet should be:', options: ['Edited', 'Untouched', 'Deleted', 'Hidden from faculty'], answer: 1, why: 'It is the evidence.' },
        { q: 'The report summary comes:', options: ['At the end', 'Near the top, after the title', 'Never', 'In the appendix'], answer: 1, why: 'Readers need the answer first.' },
        { q: 'Which data may you collect?', options: ['Private details of classmates without consent', 'Public data or data collected with consent and anonymised', 'Passwords', 'Medical records'], answer: 1, why: 'Respect privacy and consent.' },
        { q: 'A presentation of 5 minutes should have about:', options: ['25 slides', '5 slides', '1 slide with 500 words', 'No slides'], answer: 1, why: 'About a minute per slide.' }
      ] }
    ] }
  ]
});
