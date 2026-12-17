LMS.lesson('m2', {
  id: 'p5', minutes: 40,
  title: 'Patterns and trends: growth, moving averages, correlation',
  intro: 'Cleaning and statistics lead to this: reading what the data is doing over time and across variables, without fooling yourself.',
  sections: [
    { title: 'Trends over time', blocks: [
      { t: 'html', html: '<p>A trend is a direction over time. Four calculations cover most media questions.</p>' + LMS.tbl(['Measure', 'Formula', 'Question it answers'], [
        ['Period-on-period growth', '(this period - last period) / last period', 'Is it up or down since last week or month?'],
        ['Cumulative growth', '(latest - first) / first', 'How far have we come since the start?'],
        ['CAGR or average growth per period', '(latest / first)^(1/periods) - 1', 'What steady rate would give this result?'],
        ['Moving average', 'Average of the last n periods', 'What is the direction once the daily noise is smoothed out?']]) },
      { t: 'calc', title: 'Growth calculator', fields: [{ id: 'a', label: 'First value (e.g. followers in Jan)', value: 8000 }, { id: 'b', label: 'Last value (e.g. followers in Jun)', value: 11200 }, { id: 'n', label: 'Number of periods between them', value: 5 }],
        outputs: [{ label: 'Cumulative growth', fn: function (v) { return v.a ? (v.b - v.a) / v.a : 0; }, fmt: 'pct' }, { label: 'Average growth per period (compound)', fn: function (v) { return v.a > 0 && v.n > 0 ? Math.pow(v.b / v.a, 1 / v.n) - 1 : 0; }, fmt: 'pct' }, { label: 'Simple gain per period', fn: function (v) { return v.n ? (v.b - v.a) / v.n : 0; } }],
        takeaway: 'Followers grew 40% in five months, about 7% a month compounded. Quote the compound rate when growth builds on itself.' },
      { t: 'chart', type: 'line', title: 'Daily reach and its 3-day moving average', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'], series: [{ name: 'Daily reach', values: [4200, 2600, 3900, 5800, 3100, 6400, 4800, 5200, 3600, 6100] }, { name: '3-day average', values: [NaN, NaN, 3567, 4100, 4267, 5100, 4767, 5467, 4533, 4967] }], yTitle: 'Reach', note: 'The daily line zigzags. The moving average shows a slow climb. In Excel: <code>=AVERAGE(B2:B4)</code>, dragged down.' },
      { t: 'html', html: '<p><b>Seasonality.</b> Media data repeats: weekends, festivals, exam season, IPL nights, a finale on Sunday. Compare Diwali week with last Diwali week, not with the week before it. When a drop appears, ask whether the same week dropped last year before you panic.</p>' }
    ] },
    { title: 'Correlation: do two things move together?', blocks: [
      { t: 'html', html: '<p><b>Correlation (r)</b> is a number from -1 to +1. Excel: <code>=CORREL(B2:B49,C2:C49)</code>.</p>' + LMS.tbl(['r', 'Reading'], [['+0.7 to +1', 'Strong: they rise together'], ['+0.3 to +0.7', 'Moderate'], ['-0.3 to +0.3', 'Weak or none'], ['-1 to -0.3', 'They move in opposite directions']]) +
        '<p><b>Correlation is not causation.</b> Ice cream sales and drowning both rise in summer. Posts with more hashtags may get more reach, or good posts may simply attract more hashtags from the team. To test cause, run an experiment: post similar content with and without the change.</p>' },
      { t: 'chartLab', title: 'Chart lab: ad spend against reach', help: 'Choose Scatter, with Spend on X and Reach on Y. Read the correlation under the chart. Then edit one row to add an outlier and see r change.', csv: 'campaign,spend,reach,clicks\nA,2000,41000,820\nB,5000,98000,1900\nC,8000,150000,2600\nD,3000,52000,1100\nE,10000,171000,3300\nF,6000,128000,2150\nG,4000,70000,1300\nH,1000,24000,430', type: 'scatter', x: 'spend', y: 'reach' }
    ] },
    { title: 'Pivot tables: summarise in seconds', blocks: [
      { t: 'html', html: '<p>A pivot table groups rows and summarises them without a single formula. Excel: Insert, PivotTable. Sheets: Insert, Pivot table. Drag fields to <b>Rows</b> (groups), <b>Columns</b> (a second split), <b>Values</b> (what to add up) and <b>Filters</b>.</p>' + LMS.ul(['Right click a value, Summarize Values By, to switch between sum, average, count, max.', 'Show Values As, % of Column Total, turns totals into shares.', 'Refresh the pivot after you change the data.', 'Group dates into months or weeks with Group Field.']) },
      { t: 'pivotLab', title: 'Pivot lab: which format wins on which platform?', help: 'Try Rows = platform, Columns = format, Values = reach, then change Summarise to Average. Then swap rows for format.', csv: 'post_id,platform,format,reach,likes,comments\n1,Instagram,Reel,5200,410,31\n2,Instagram,Reel,6100,510,44\n3,Instagram,Static,1900,120,9\n4,Instagram,Carousel,2200,160,12\n5,YouTube,Short,5800,420,38\n6,YouTube,Short,4900,350,30\n7,YouTube,Video,2600,190,22\n8,YouTube,Video,3100,230,26\n9,Instagram,Reel,7300,640,52\n10,Instagram,Static,2100,140,8', row: 'platform', col: 'format', val: 'reach', takeaway: 'Totals favour the format used most. Averages show which format works best per post. Always check both.' }
    ] },
    { title: 'Reading a pattern honestly', blocks: [
      { t: 'html', html: '<p>Before you say "this is a trend", run the checklist.</p>' + LMS.ol(['Is the sample big enough? Three posts are an anecdote, thirty are a pattern.', 'Is the time window fair? Did a festival, a controversy or a platform change fall inside it?', 'Is it one outlier? Remove the biggest value and see if the pattern holds.', 'Does it appear in more than one group (platform, city, age band)?', 'Is there a simple second explanation (post length, posting time, paid boost)?', 'State it with the right strength: "suggests", "is linked with", not "proves" or "causes".']) },
      { t: 'classify', id: 'm2p5-claims', title: 'Is the claim supported?', prompt: 'Pick the fair verdict.', categories: ['Fair claim', 'Overclaim'], items: [
        { text: 'Over 40 posts, Reels average 2.3x the reach of static images.', answer: 0, why: 'Based on a decent sample and a comparison, stated as a pattern.' },
        { text: 'Posting at 8 pm causes more reach (from 3 posts).', answer: 1, why: 'Three posts and a cause claim. Too weak.' },
        { text: 'Reach and ad spend are strongly linked (r = 0.98), though spend is only one factor.', answer: 0, why: 'Reports a link and does not claim sole cause.' },
        { text: 'Our new logo doubled followers.', answer: 1, why: 'Other things changed at the same time. Needs a test.' }
      ] },
      { t: 'quiz', id: 'm2p5-quiz', title: 'Lesson 5 quiz', questions: [
        { type: 'num', q: 'Reach was 4,000 last week and 5,000 this week. Growth in percent?', answer: 25, tol: 0.01, unit: '%', why: '1,000 / 4,000 = 25%.' },
        { q: 'What does a moving average do?', options: ['Finds the biggest value', 'Smooths noise to show direction', 'Removes duplicates', 'Counts rows'], answer: 1, why: 'It averages a rolling window so zigzags fade.' },
        { q: 'A correlation of 0.05 means:', options: ['Strong link', 'Almost no straight-line link', 'Negative link', 'Perfect cause'], answer: 1, why: 'Near zero means weak or none.' },
        { q: 'Which proves that a change caused a result?', options: ['A high correlation', 'A controlled test with and without the change', 'A big chart', 'A larger average'], answer: 1, why: 'Only a fair test isolates the cause.' },
        { type: 'num', q: 'Compound growth: 1,000 followers to 1,210 in 2 periods. Average growth per period in percent?', answer: 10, tol: 0.05, unit: '%', why: '(1210 / 1000)^(1/2) - 1 = 10%.' }
      ] }
    ] }
  ]
});
