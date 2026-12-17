LMS.lesson('m3', {
  id: 'p5', minutes: 45,
  title: 'Dashboards: design and tools (Excel, Tableau, Power BI)',
  intro: 'A dashboard is a one-page answer to a recurring question. Learn how to design one that a busy editor or client reads in ten seconds, and how the three main tools build it.',
  sections: [
    { title: 'What a dashboard is for', blocks: [
      { t: 'html', html: '<p>A dashboard shows the few numbers someone needs to decide what to do next, on one screen, updated from live or regularly refreshed data. It is not a dumping ground for every chart you can make.</p>' + LMS.tbl(['Type', 'Who uses it', 'Question', 'Media example'], [['<b>Operational</b>', 'Social desk, producers', 'What is happening right now?', 'Live traffic and trending stories on the newsroom screen'], ['<b>Analytical</b>', 'Analysts, strategists', 'Why did it happen?', 'Explore campaign results by city and format'], ['<b>Strategic</b>', 'Editors, directors, clients', 'Are we on track?', 'Monthly KPIs against targets']]) },
      { t: 'stepper', title: 'Design a dashboard in six steps', steps: [
        { title: 'Name the user and the decision', text: 'Who looks at this and what will they do differently after seeing it?', example: 'Social media editor decides which format to produce next week.' },
        { title: 'Choose 3 to 5 KPIs', text: 'Each KPI must tie to a decision. Remove vanity numbers.', example: 'Median reach, engagement rate, follower growth, top format, cost per click.' },
        { title: 'Sketch on paper', text: 'Draw boxes. Most important at top left. KPI cards on top, one trend, one comparison, one detail table below.', example: 'Top row: 4 KPI cards. Middle: line chart and bar chart. Bottom: table.' },
        { title: 'Build the data model', text: 'Clean tables, one row per record, dates as real dates. Calculate rates before charting.', example: 'A Table named Posts with a derived column Engagement Rate.' },
        { title: 'Add interaction', text: 'Slicers or filters for date, platform and topic. Keep the number of filters small.', example: 'A date slicer and a platform slicer.' },
        { title: 'Test with a real user', text: 'Show it for ten seconds. Ask what they saw. If they miss the main point, redesign.', example: 'An editor says "Reels are up but Facebook is down". Success.' }
      ] },
      { t: 'html', html: '<h4>Layout rules</h4>' + LMS.ul(['<b>Z-pattern:</b> eyes go top left, across, then down. Place the headline KPI top left.', '<b>KPI cards:</b> big number, small label, an arrow or percentage change versus last period.', '<b>Consistent colour:</b> one colour for good, one for attention, grey for the rest. The same colour must mean the same thing on every chart.', '<b>White space:</b> a crowded dashboard is an unread dashboard.', '<b>Mobile:</b> if people check on phones, build a phone layout too (Power BI and Tableau both have one).', '<b>Dates and source:</b> always show "Data as of" and where it comes from.']) }
    ] },
    { title: 'Tool 1: Excel dashboard', blocks: [
      { t: 'html', html: '<p>Best when you need something quick and everyone has Excel.</p>' + LMS.ol(['Put clean data in a sheet and make it a Table (Ctrl+T).', 'On a new sheet build a pivot table for each chart (by format, by month, by platform).', 'From each pivot insert a pivot chart. Format them in the same style.', 'Move the charts to a "Dashboard" sheet. Hide gridlines (View, untick Gridlines).', 'Insert slicers (PivotTable Analyze, Insert Slicer). Link every slicer to every pivot (Report Connections).', 'Build KPI cards with formulas: <code>=MEDIAN(Posts[Reach])</code> in a large font.', 'Lock the layout: Review, Protect Sheet, leave slicers unlocked.']) },
      { t: 'html', html: '<h4>KPI card formulas</h4>' + LMS.tbl(['KPI', 'Formula'], [['Total reach', '<code>=SUM(Posts[Reach])</code>'], ['Median reach', '<code>=MEDIAN(Posts[Reach])</code>'], ['Engagement rate', '<code>=SUM(Posts[Interactions])/SUM(Posts[Reach])</code>'], ['Change vs last month', '<code>=(ThisMonth-LastMonth)/LastMonth</code>'], ['Best format', '<code>=INDEX(Fmt,MATCH(MAX(Vals),Vals,0))</code>']]) }
    ] },
    { title: 'Tool 2 and 3: Tableau and Power BI', blocks: [
      { t: 'html', html: LMS.tbl(['', 'Tableau (Public is free)', 'Power BI (Desktop is free)'], [
        ['Connect to data', 'Connect, Text file or Excel', 'Home, Get data, Excel or Text/CSV'],
        ['Clean in the tool', 'Data Interpreter, data source tab', 'Power Query: Transform data (remove duplicates, change type, split columns)'],
        ['Build a chart', 'Drag fields to Rows, Columns, Colour, Size (a sheet)', 'Pick a visual, drag fields into Axis, Values (a report page)'],
        ['Calculated fields', 'Create calculated field, e.g. <code>SUM([Interactions])/SUM([Reach])</code>', 'New measure in DAX: <code>ER = DIVIDE(SUM(Posts[Interactions]),SUM(Posts[Reach]))</code>'],
        ['Combine charts', 'New Dashboard, drag sheets in', 'Place visuals on one report page'],
        ['Filters', 'Show Filter, "Use as filter" on a chart', 'Slicer visual; click a bar to cross-filter'],
        ['Publish', 'Tableau Public (profile is public, never use private data)', 'Power BI Service (needs a work or school account for sharing)'],
        ['Strength', 'Beautiful visuals, strong maps', 'Excel-like, strong modelling, common in companies']]) +
        '<p><b>Privacy warning:</b> anything on Tableau Public is public. Never upload client data or personal data. Use sample or public data for student work.</p>' },
      { t: 'callout', kind: 'tip', title: 'Power BI measures in plain words', html: '<p>A <b>column</b> calculates for every row and is stored. A <b>measure</b> calculates on demand for whatever the filters select. Rates (engagement rate, CPC, CTR) should always be measures, so they stay correct when someone filters by platform. A column that divides row by row and then averages gives the wrong answer (the trap from lesson 4 of Module 2).</p>' },
      { t: 'classify', id: 'm3p5-dash', title: 'Dashboard element or clutter?', prompt: 'Should it be on a one-page strategic dashboard?', categories: ['Keep', 'Remove'], items: [
        { text: 'Four KPI cards with change vs last month', answer: 0, why: 'Answers "are we on track" at once.' },
        { text: 'A 3D pie with ten slices', answer: 1, why: 'Hard to read and misleading.' },
        { text: 'A line chart of weekly reach with the target line', answer: 0, why: 'Shows progress against the goal.' },
        { text: 'A table of 800 rows', answer: 1, why: 'Belongs in a drill-through page or the data sheet.' },
        { text: 'A date slicer and a platform slicer', answer: 0, why: 'Few, useful filters.' },
        { text: 'Twelve different colours', answer: 1, why: 'Colour must carry meaning.' }
      ] },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'Why make engagement rate a measure rather than a column?', a: '<p>A measure recalculates for the current filter, dividing total interactions by total reach. An averaged column would be an average of rates and mislead for mixed-size posts.</p>' },
        { q: 'You are given an 8-chart dashboard request. What do you ask first?', a: '<p>Who will use it and what decision it supports. Then cut to the 3 to 5 numbers that serve that decision.</p>' }
      ] },
      { t: 'quiz', id: 'm3p5-quiz', title: 'Lesson 5 quiz', questions: [
        { q: 'The first step of designing a dashboard is:', options: ['Pick colours', 'Name the user and the decision', 'Add every chart', 'Choose the tool'], answer: 1, why: 'Purpose before pictures.' },
        { q: 'How many KPIs belong on a focused dashboard?', options: ['1 to 2', '3 to 5', '15 to 20', 'As many as possible'], answer: 1, why: 'Too many hide the message.' },
        { q: 'Content you must never put on Tableau Public:', options: ['Sample data', 'Public data', 'Private client data', 'Charts'], answer: 2, why: 'Everything is public.' },
        { q: 'The Excel feature that makes clickable filters is a:', options: ['Macro', 'Slicer', 'Comment', 'Ruler'], answer: 1, why: 'Slicers connect to pivots.' },
        { q: 'Rates such as engagement rate should be calculated as:', options: ['Averages of row rates', 'Total interactions divided by total reach', 'Medians', 'Text'], answer: 1, why: 'Weighted by size.' }
      ] }
    ] }
  ]
});
