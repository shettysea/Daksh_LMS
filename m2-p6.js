LMS.lesson('m2', {
  id: 'p6', minutes: 60,
  title: 'Practicals and mini-project: clean and analyse a raw dataset',
  intro: 'Do the work. Clean a raw dataset, calculate the basics, find the trends, and write your log book entry. This is the practical that is examined.',
  sections: [
    { title: 'Practical 1: clean a raw dataset', blocks: [
      { t: 'html', html: '<p>Copy the data below into Excel or Sheets (use the Copy button, then Data, Split text to columns, comma). It has deliberate errors. Find them all.</p>' },
      { t: 'datasets', title: 'Raw dataset: a news channel\'s digital posts', sets: [{ name: 'Raw posts export', note: 'Contains duplicates, mixed spellings, text numbers, mixed dates, a blank and an impossible value.', csv:
        'post_id,date,platform,format,topic,reach,likes,comments,shares\n101,2026-11-02,Instagram,Reel,Politics,8200,610,44,90\n102,3 Nov 2026,instagram,Reel,Sports,12.4K,980,71,160\n103,2026-11-04,YouTube,Short,Sports,15300,1100,80,210\n104,2026-11-05,Facebook,Video,Politics,6100,240,35,40\n105,2026-11-05,Instagram,carousel,Business,3900,300,25,55\n105,2026-11-05,Instagram,carousel,Business,3900,300,25,55\n106,2026-11-07,YouTube,Video,Business,9800,520,,75\n107,2026-11-08,Facebook,Static,Lifestyle,2100,90,8,6\n108,2026-11-09,Instagram,Reel,Lifestyle,7400,-520,39,102\n109,2026-11-10,youtube,Short,Politics,980000,12,3,2\n110,11/11/2026,Instagram,Static,Sports,4200,260,18,31' },
        { name: 'Answer key: what was wrong', note: 'Check your findings against this list only after you try.', csv: 'row,problem,fix\n102,Platform lower case and reach 12.4K and date as text,Instagram; 12400; 2026-11-03\n105,Exact duplicate,Delete one copy\n106,Comments blank,Check post; set 0 if none\n108,Likes negative,Check source; likely 520\n109,Platform lower case and reach 980000 with 12 likes,Check source; likely 9800\n110,Date 11/11/2026 format differs and format lowercase carousel in 105,Standardise dates and capitalise Carousel' }] },
      { t: 'checklist', id: 'm2p6-clean', title: 'Cleaning checklist', items: ['Copied raw data to a Raw sheet and worked on a Clean sheet', 'Row count before and after noted', 'Platform and format labels standardised', 'Text numbers (12.4K) converted', 'All dates one format', 'Duplicate row removed', 'Blank comment checked and handled', 'Negative likes and the 980,000 reach investigated', 'Cleaning log written for every change'] }
    ] },
    { title: 'Practical 2: basic calculations and trends', blocks: [
      { t: 'html', html: '<p>On your cleaned data, do each task and paste the formula you used in your log book.</p>' + LMS.ol([
        'Add the derived columns: interactions and engagement rate by reach.',
        'Count posts by platform and by format with COUNTIF.',
        'Total and average reach by platform with SUMIF and AVERAGEIF.',
        'Report mean, median, Q1, Q3 and standard deviation of reach. Which is better to quote, and why?',
        'Find outliers by the IQR rule. For each, say error or genuine.',
        'Build a pivot table of average engagement rate by format and platform.',
        'Calculate the correlation between reach and shares.',
        'Which topic performs best by median reach? Write one sentence with a number.']) },
      { t: 'pivotLab', title: 'Check your pivot', help: 'This is the cleaned version of the data. Compare your pivot table with this one.', csv: 'post_id,platform,format,topic,reach,likes,comments,shares\n101,Instagram,Reel,Politics,8200,610,44,90\n102,Instagram,Reel,Sports,12400,980,71,160\n103,YouTube,Short,Sports,15300,1100,80,210\n104,Facebook,Video,Politics,6100,240,35,40\n105,Instagram,Carousel,Business,3900,300,25,55\n106,YouTube,Video,Business,9800,520,0,75\n107,Facebook,Static,Lifestyle,2100,90,8,6\n108,Instagram,Reel,Lifestyle,7400,520,39,102\n109,YouTube,Short,Politics,9800,12,3,2\n110,Instagram,Static,Sports,4200,260,18,31', row: 'platform', col: 'format', val: 'reach' },
      { t: 'statsLab', title: 'Check your statistics', help: 'Reach of the 10 cleaned posts.', values: '8200 12400 15300 6100 3900 9800 2100 7400 9800 4200' }
    ] },
    { title: 'Mini-project and log book', blocks: [
      { t: 'html', html: '<p><b>Mini-project brief.</b> Pick a real public page (a news channel, a brand, a film or a college). Record at least 20 recent posts by hand into a sheet (date, format, topic, reach or views, likes, comments, shares). Clean it, add derived columns, and answer one question such as "Which format works best for this page?". Submit the Raw sheet, the Clean sheet, the cleaning log and a half-page finding.</p>' + LMS.tbl(['Marks guide', 'What earns it'], [['Data collection', 'Real, dated, enough rows, source named'], ['Cleaning log', 'Every change recorded with a reason'], ['Analysis', 'Right formulas, median and mean chosen with a reason'], ['Insight', 'One clear finding with numbers and an honest limit']]) },
      { t: 'notepad', id: 'm2p6-log', title: 'Log book entry', help: 'Saved in this browser. Copy it into your log book.', placeholder: 'Date, task, what I did, what I found, problems, what I learned', text: 'Date:\nPractical:\nDataset and source:\nRows before and after cleaning:\nErrors found (type and count):\nKey numbers (median, mean, top format):\nOne insight:\nProblems and fixes:\nNext step:' },
      { t: 'html', html: '<h4>Self-assessment</h4>' + LMS.tbl(['I can...', 'Yes / Not yet'], [['Name the six error types and spot them', ''], ['Clean text, numbers and dates', ''], ['Decide what to do with a blank and an outlier', ''], ['Build engagement rate and other derived columns', ''], ['Report mean, median and spread and pick the right one', ''], ['Build a pivot table', ''], ['Write a cleaning log', '']]) },
      { t: 'quiz', id: 'm2p6-quiz', title: 'Module 2 practice test', questions: [
        { q: 'You find a post with 980,000 reach on a small page. First step?', options: ['Delete it', 'Check the post on the platform', 'Use the average instead', 'Hide the row'], answer: 1, why: 'Verify before deciding.' },
        { q: 'Which order is right?', options: ['Remove duplicates, then fix labels', 'Fix labels, then remove duplicates', 'Chart first, clean later', 'Delete blanks first'], answer: 1, why: 'Labels must match before duplicates can be seen.' },
        { type: 'num', q: 'Reach 10,000 with 300 likes, 50 comments, 100 shares, 50 saves. Engagement rate by reach in percent?', answer: 5, tol: 0.01, unit: '%', why: '500 / 10,000.' },
        { q: 'Which function counts Reels on Instagram with reach over 5000?', options: ['COUNTIF', 'COUNTIFS', 'SUMIF', 'AVERAGEIF'], answer: 1, why: 'COUNTIFS accepts several conditions.' },
        { q: 'The cleaning log mainly exists to:', options: ['Look neat', 'Make every change checkable and reversible', 'Replace the raw data', 'Save time'], answer: 1, why: 'Trust and traceability.' }
      ] }
    ] }
  ]
});
