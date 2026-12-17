LMS.lesson('m5', {
  id: 'p6', minutes: 90,
  title: 'Peer review, mock practical exam and the final test',
  intro: 'The last lesson of the programme. Review a classmate\'s work, sit a timed mock exam, and take the full revision test across all five modules.',
  sections: [
    { title: 'Peer review', blocks: [
      { t: 'html', html: '<p>Reviewing someone else\'s work is the fastest way to improve your own. Swap project files with a classmate and spend 20 minutes on a review.</p>' + LMS.tbl(['Check', 'Questions to ask', 'Score 1 to 5'], [['Question', 'Is it clear and answerable?', ''], ['Data', 'Is the source named, the raw data kept, the rows enough?', ''], ['Cleaning', 'Is there a log? Anything missed (duplicates, labels, types)?', ''], ['Analysis', 'Right formulas? Rates not just counts? Mean vs median sensible?', ''], ['Charts', 'Right chart type, zero baseline, finding title, readable?', ''], ['Story', 'Does the headline match the evidence? Is there an action?', ''], ['Limits', 'Are the weaknesses honest?', '']]) },
      { t: 'html', html: '<h4>How to give feedback</h4>' + LMS.ul(['Start with one thing that works, with a reason.', 'Name one or two changes that would improve it most, specific and kind: "The y-axis starts at 40, which makes the gap look large. Start it at zero."', 'Point at the work, not the person.', 'Ask a question when unsure: "What does this column mean?"', 'When receiving feedback, listen, take notes, and decide what to change.']) },
      { t: 'notepad', id: 'm5p6-review', title: 'My peer review', placeholder: 'What worked, two improvements, a question', text: 'Reviewing (name):\nOne strong thing and why:\nImprovement 1:\nImprovement 2:\nA question for the author:\nOverall score out of 35:' }
    ] },
    { title: 'Mock practical exam (2 hours)', blocks: [
      { t: 'html', html: '<p>Set a timer. Work alone. Use Excel or Sheets. Submit one file with a sheet per task and a short note. The structure copies the real exam: first a basic data analysis task, then charts and metrics, then a short interpretation.</p>' },
      { t: 'datasets', title: 'Exam dataset: a music streaming app, 12 tracks', sets: [{ name: 'Raw export for the mock exam', note: 'Contains deliberate errors. Keep the raw sheet.', csv:
        'track_id,artist,genre,release_month,plays,saves,shares,skip_pct,city\n1,Arjun V,Pop,Jan,12.4K,980,310,22,Mumbai\n2,Meera K,indie,Jan,8900,720,150,18,Pune\n3,Arjun V,Pop,Feb,15200,1100,420,25,Mumbai\n4,DJ Rhea,Dance,Feb,21000,640,500,41,Delhi\n5,Meera K,Indie,Mar,9600,810,170,17,pune\n6,DJ Rhea,Dance,Mar,24500,700,610,44,Delhi\n6,DJ Rhea,Dance,Mar,24500,700,610,44,Delhi\n7,Arjun V,Pop,Apr,13800,900,360,,Mumbai\n8,Sam T,Rock,Apr,6200,380,90,30,Chennai\n9,Meera K,Indie,May,10100,860,190,16,Pune\n10,Sam T,Rock,May,5800,350,80,33,chennai\n11,DJ Rhea,Dance,Jun,380000,720,640,43,Delhi\n12,Arjun V,Pop,Jun,16100,1200,450,24,Mumbai' }] },
      { t: 'html', html: '<h4>Tasks and marks (50)</h4>' + LMS.tbl(['Task', 'What to do', 'Marks'], [
        ['<b>1. Basic data analysis</b>', 'Clean the dataset (labels, text numbers, duplicate, blank, the impossible value). Record a cleaning log. Add columns: save rate (saves / plays) and share rate (shares / plays). Report mean and median plays and the genre with the best save rate.', '20'],
        ['<b>2. Charts</b>', 'Build: a sorted bar of total plays by artist; a line of total plays by month; a scatter of skip % against save rate. Give each a finding title.', '12'],
        ['<b>3. Metrics and audience</b>', 'Find which city gives the highest median plays. Segment tracks into High, Medium and Low skip (bands of your choice, stated). Say which segment to promote.', '8'],
        ['<b>4. Interpretation</b>', 'Write a 100 word note for the label head: headline, two findings with numbers, one recommendation, one limit.', '10']]) },
      { t: 'calc', title: 'Self-marking helper: check three numbers', help: 'After your cleaning, total plays of the cleaned data (12 unique tracks, track 11 corrected to 38,000) should match.', fields: [{ id: 'saves', label: 'Total saves (cleaned)', value: 9360 }, { id: 'plays', label: 'Total plays (cleaned)', value: 181600 }, { id: 'tracks', label: 'Number of tracks', value: 12 }],
        outputs: [{ label: 'Save rate overall', fn: function (v) { return v.plays ? v.saves / v.plays : 0; }, fmt: 'pct' }, { label: 'Average plays per track', fn: function (v) { return v.tracks ? v.plays / v.tracks : 0; } }],
        takeaway: 'Your own totals may differ. If so, find why: duplicates, text numbers or the outlier. Totals depend on how you handled track 11.' },
      { t: 'reveal', title: 'Marking guide (read after the mock)', items: [
        { q: 'What errors were planted?', a: '<p>1) Plays as text "12.4K" (track 1). 2) Genre case: "indie" vs "Indie". 3) City case: "pune", "chennai". 4) Duplicate row of track 6. 5) Blank skip % for track 7. 6) Plays of 380,000 for track 11 against 21,000 to 24,500 for the same artist, almost certainly 38,000 or an error to be verified. A strong answer verifies, corrects with a note and logs it, and says the choice affects the totals.</p>' },
        { q: 'What does a strong interpretation look like?', a: '<p>Example: "Indie tracks save best (about 8.4% of plays against 7.3% for pop), while dance tracks get the most plays but also the highest skips (about 43%) and the weakest saves (about 2.5%). Promote the indie catalogue for loyal listeners and use dance for reach. Note: only 12 tracks over 6 months, one outlier corrected." A weak answer lists numbers with no action.</p>' }
      ] }
    ] },
    { title: 'Final revision test: all five modules', blocks: [
      { t: 'quiz', id: 'm5p6-final', title: 'Final test (15 questions)', questions: [
        { q: 'The six steps of analytics begin with:', options: ['Chart', 'Define the question', 'Clean', 'Report'], answer: 1, why: 'Question first.' },
        { type: 'num', q: '800 interactions on 20,000 reach. Engagement rate by reach in percent?', answer: 4, tol: 0.01, unit: '%', why: '800 / 20000.' },
        { q: 'Which is NOT one of the six error types?', options: ['Duplicates', 'Missing values', 'Too many charts', 'Wrong data type'], answer: 2, why: 'Charts are not data errors.' },
        { q: 'The typical value when one post went viral:', options: ['Mean', 'Median', 'Maximum', 'Sum'], answer: 1, why: 'Median resists outliers.' },
        { type: 'num', q: 'Q1 = 1,000, Q3 = 3,000. Upper outlier fence?', answer: 6000, tol: 1, why: '3000 + 1.5 x 2000.' },
        { q: 'Best chart for a trend over time:', options: ['Line', 'Pie', 'Funnel', 'Map'], answer: 0, why: 'Ordered time.' },
        { q: 'A bar chart axis should start at:', options: ['The minimum', 'Zero', 'Any number', '100'], answer: 1, why: 'Length must match value.' },
        { q: 'A choropleth should be shaded by:', options: ['Counts', 'Rates', 'Alphabet', 'Rank only'], answer: 1, why: 'Rates control for population.' },
        { q: 'A good dashboard begins with:', options: ['Colours', 'The user and the decision', 'The tool', 'All data'], answer: 1, why: 'Purpose first.' },
        { type: 'num', q: 'Spend Rs 50,000 and 2,000,000 impressions. CPM in rupees?', answer: 25, tol: 0.01, why: '50000 / 2000000 x 1000.' },
        { q: 'Reach differs from impressions because reach counts:', options: ['Clicks', 'Unique accounts', 'Times shown', 'Revenue'], answer: 1, why: 'Unique people.' },
        { q: 'In BARC and TV measurement, data come from:', options: ['A panel of sample homes', 'Every household', 'Social likes', 'Website logs'], answer: 0, why: 'Panel based.' },
        { q: 'Sentiment tools often fail on:', options: ['Sarcasm and mixed language', 'Counting words', 'Dates', 'Hashtags'], answer: 0, why: 'Context-dependent meaning.' },
        { q: 'Using AI to produce an exact figure for engagement rate:', options: ['Is the best method', 'Needs verification with a formula', 'Is always correct', 'Replaces data'], answer: 1, why: 'Recalculate.' },
        { q: 'A data story should end with:', options: ['A table', 'An action and the limits', 'Another chart', 'A joke'], answer: 1, why: 'Decision and honesty.' }
      ] },
      { t: 'callout', kind: 'tip', title: 'You made it', html: '<p>You can clean data, find the pattern, show it honestly and tell the story. The tools will change. The method will not. Keep your log book, keep a portfolio of your best project, and share it with pride.</p>' }
    ] }
  ]
});
