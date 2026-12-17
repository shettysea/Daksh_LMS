LMS.lesson('m3', {
  id: 'p2', minutes: 40,
  title: 'Choosing the right chart',
  intro: 'Start from the question, not from the chart menu. Five questions cover almost every chart you will draw in media work.',
  sections: [
    { title: 'The five questions', blocks: [
      { t: 'html', html: LMS.tbl(['Your question', 'Best chart', 'Media example', 'Avoid'], [
        ['<b>Compare</b> categories', 'Bar or column (sorted)', 'Reach by format; revenue by channel', 'Pie with many slices'],
        ['<b>Trend</b> over time', 'Line (or columns for few periods)', 'Daily viewers over a season', 'Bars for 100 dates'],
        ['<b>Distribution</b> (how values spread)', 'Histogram or box plot', 'How many posts get under 2k, 2k to 5k, above 5k', 'Average only'],
        ['<b>Relationship</b> between two numbers', 'Scatter plot', 'Ad spend against reach', 'Two lines with two axes'],
        ['<b>Part of a whole</b>', 'Stacked bar, 100% bar, or a pie/donut for 2 to 4 parts', 'Audience by age band', 'Pie with 9 slices'],
        ['<b>Ranking</b>', 'Horizontal bar', 'Top 10 shows by watch time', 'Unsorted columns'],
        ['<b>Geography</b>', 'Map (filled or dots) plus a ranked bar', 'Viewers by state', 'A map when position adds nothing'],
        ['<b>Flow or funnel</b>', 'Funnel or Sankey', 'Impression to click to subscribe', 'A table of numbers']]) },
      { t: 'callout', kind: 'tip', title: 'Pie charts: when they are allowed', html: '<p>Two to four parts, one clearly larger, and you want to show "about half" or "a quarter". Everything else is a bar chart. A donut is a pie with a hole and has the same limits.</p>' }
    ] },
    { title: 'See the same data three ways', blocks: [
      { t: 'chart', type: 'hbar', title: 'Compare: reach by content format (sorted)', labels: ['Short', 'Reel', 'Video', 'Carousel', 'Static', 'Story'], series: [{ name: 'Reach', values: [58, 52, 26, 22, 19, 11] }], note: 'Sorted horizontal bars: easy to rank and long labels fit.' },
      { t: 'chart', type: 'line', title: 'Trend: weekly viewers of a news bulletin (thousands)', labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'], series: [{ name: 'Viewers', values: [120, 128, 125, 140, 152, 149, 171, 180] }], yTitle: 'Viewers (000)', note: 'A line suits ordered time and shows direction.' },
      { t: 'chart', type: 'stacked', title: 'Part of whole: audience age bands by platform (% of audience)', labels: ['Instagram', 'YouTube', 'Facebook'], series: [{ name: '18 to 24', values: [42, 30, 10] }, { name: '25 to 34', values: [35, 33, 25] }, { name: '35 plus', values: [23, 37, 65] }], yTitle: '% of audience', note: 'Stacked bars show composition. Limit it to three or four segments.' }
    ] },
    { title: 'Distribution and relationship', blocks: [
      { t: 'html', html: '<p><b>Distribution.</b> A histogram counts how many values fall in each band. In Excel: Insert, Statistic Chart, Histogram. Without it, make bands with COUNTIFS. It shows whether most posts are small with a few giants (skewed), which is what the median was warning you about.</p>' },
      { t: 'chart', type: 'bar', title: 'Distribution: how many posts fall in each reach band', labels: ['0-2k', '2-4k', '4-6k', '6-8k', '8-10k', '10k+'], series: [{ name: 'Posts', values: [14, 11, 7, 4, 2, 2] }], yTitle: 'Number of posts', note: 'Most posts sit in the lowest bands, a few reach far. The mean would sit well above where most posts are.' },
      { t: 'chartLab', title: 'Chart lab: pick the chart for each question', help: 'Compare channels (column), then trend by month (line), then spend against viewers (scatter: X = spend, Y = viewers).', csv: 'month,channel,spend,viewers\nJan,YouTube,20000,41000\nFeb,YouTube,25000,52000\nMar,YouTube,30000,60000\nJan,Instagram,15000,28000\nFeb,Instagram,18000,36000\nMar,Instagram,22000,43000\nJan,Facebook,12000,15000\nFeb,Facebook,12000,14000\nMar,Facebook,10000,12000', type: 'bar', x: 'channel', y: 'viewers' }
    ] },
    { title: 'Choose for the situation', blocks: [
      { t: 'classify', id: 'm3p2-pick', title: 'Pick the chart', prompt: 'Which chart fits the question?', categories: ['Bar', 'Line', 'Scatter', 'Histogram', 'Pie or stacked'], items: [
        { text: 'How did daily web traffic change over 60 days?', answer: 1, why: 'Time order, so a line.' },
        { text: 'Which of six shows has the highest average rating?', answer: 0, why: 'Comparing categories.' },
        { text: 'Does more ad spend bring more reach?', answer: 2, why: 'Relationship between two numbers.' },
        { text: 'How are post reach values spread, many small, few large?', answer: 3, why: 'Distribution of one number.' },
        { text: 'What share of viewers watch on mobile, TV and laptop?', answer: 4, why: 'Parts of a whole, few parts.' }
      ] },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'A client wants all 12 months for 5 channels on one chart. What do you do?', a: '<p>Do not draw 60 bars. Use a line chart with five lines only if the lines do not tangle, or small multiples (one small line chart per channel with the same axes). Highlight the one channel that matters in colour and grey the rest.</p>' },
        { q: 'Why can a histogram tell you more than an average?', a: '<p>It shows the shape: whether values are bunched, skewed or have two groups. An average hides this.</p>' },
        { q: 'When would a table beat a chart?', a: '<p>When people need exact values to look up, or when there are few numbers and precision matters. Charts are for patterns, tables for lookups.</p>' }
      ] },
      { t: 'quiz', id: 'm3p2-quiz', title: 'Lesson 2 quiz', questions: [
        { q: 'Which chart shows a relationship between two numeric variables?', options: ['Pie', 'Bar', 'Scatter plot', 'Donut'], answer: 2, why: 'Each point has an x and a y value.' },
        { q: 'Best chart for weekly viewers over 8 weeks:', options: ['Line', 'Pie', 'Scatter', 'Funnel'], answer: 0, why: 'Ordered time shows direction in a line.' },
        { q: 'A pie chart is acceptable when:', options: ['There are 9 slices', 'There are 2 to 4 parts of a whole', 'Values are negative', 'Comparing time'], answer: 1, why: 'Few parts make angles readable.' },
        { q: 'The shape of how values spread is shown by a:', options: ['Histogram', 'Line', 'Pie', 'Map'], answer: 0, why: 'A histogram counts values per band.' },
        { q: 'To show the steps from impression to click to subscribe use a:', options: ['Funnel', 'Scatter', 'Histogram', 'Pie'], answer: 0, why: 'A funnel shows drop-off at each step.' }
      ] }
    ] }
  ]
});
