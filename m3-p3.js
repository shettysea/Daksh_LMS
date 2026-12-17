LMS.lesson('m3', {
  id: 'p3', minutes: 35,
  title: 'Spatial and geographic visualisation',
  intro: 'Where something happens is often the story: where viewers live, where a campaign worked, where a storm hit. This lesson shows when a map helps and how to make an honest one.',
  sections: [
    { title: 'Does location matter to the story?', blocks: [
      { t: 'html', html: '<p>Use a map when <b>position carries meaning</b>: distance, neighbours, regions, borders. If you only want to rank states by viewers, a sorted bar chart is clearer than a map, because a large state with few viewers looks important on a map just because it takes up space.</p>' + LMS.tbl(['Map type', 'Shows', 'Media example', 'Watch out'], [
        ['<b>Choropleth</b> (areas shaded by value)', 'A rate or density by region', 'Share of households watching a channel, by state', 'Use rates, not raw counts. Big areas dominate'],
        ['<b>Dot or symbol map</b>', 'Individual places or sized dots by quantity', 'Cinema screens in Mumbai; reporters on the ground', 'Overlapping dots in crowded cities'],
        ['<b>Heat map</b>', 'Concentration of points', 'Where footfall is highest at a festival', 'Colour scale needs a legend'],
        ['<b>Flow map</b>', 'Movement from place to place', 'Migration of viewers or traffic of a story', 'Too many lines become a hairball'],
        ['<b>Cartogram</b>', 'Areas resized by the value', 'States sized by population', 'Unfamiliar shapes need a guide']]) },
      { t: 'callout', kind: 'warn', title: 'The raw count trap', html: '<p>A map shaded by total viewers will always show the biggest states darkest, which only tells you where people live. Shade by <b>viewers per 1,000 people</b> or by percentage of the population, and the real pattern appears.</p>' },
      { t: 'calc', title: 'Counts vs rates', help: 'Two states. Which has the stronger audience?', fields: [{ id: 'v1', label: 'State A viewers', value: 900000 }, { id: 'p1', label: 'State A population', value: 112000000 }, { id: 'v2', label: 'State B viewers', value: 300000 }, { id: 'p2', label: 'State B population', value: 20000000 }],
        outputs: [{ label: 'State A viewers per 1,000 people', fn: function (v) { return v.p1 ? v.v1 / v.p1 * 1000 : 0; } }, { label: 'State B viewers per 1,000 people', fn: function (v) { return v.p2 ? v.v2 / v.p2 * 1000 : 0; } }, { label: 'State B is stronger by (times)', fn: function (v) { var a = v.p1 ? v.v1 / v.p1 : 0, b = v.p2 ? v.v2 / v.p2 : 0; return a ? b / a : 0; } }],
        takeaway: 'State A has three times the viewers, but State B has about twice the penetration. A count map would hide this.' }
    ] },
    { title: 'Making a map in the tools you have', blocks: [
      { t: 'html', html: LMS.tbl(['Tool', 'How', 'Notes'], [
        ['<b>Excel</b>', 'Select a column of state or country names and values, Insert, Maps, Filled Map', 'Needs recognisable names and an internet connection. Check unmatched places'],
        ['<b>Google Sheets</b>', 'Insert, Chart, Chart type, Geo chart', 'Works for countries and some regions'],
        ['<b>Tableau</b>', 'Drag State to the canvas, then a measure to Colour', 'Handles Indian states automatically. Set Geographic Role if names do not match'],
        ['<b>Power BI</b>', 'Filled map or shape map visual, drop State into Location', 'Add Country to avoid confusion between places with the same name'],
        ['<b>Google My Maps and Datawrapper</b>', 'Paste a table, choose a map', 'Simple and free, good for public-facing graphics']]) +
        LMS.ul(['<b>Clean the place names first.</b> "Orissa" and "Odisha", "Bombay" and "Mumbai" break maps. This is a cleaning problem from Module 2.', '<b>Use a sequential colour scale</b> (light to dark of one colour) for values, and a diverging scale (two colours meeting at a middle value) for change above and below zero.', '<b>Use 5 or fewer colour classes</b>, with a clear legend and the unit written on it.', '<b>Show the source and the date</b> on every map.', '<b>Respect borders.</b> Use the official map of India (Survey of India outline) in India-facing media. Wrong borders cause legal trouble.']) },
      { t: 'chart', type: 'hbar', title: 'Better than a map for ranking: viewers per 1,000 people, by state (sample data)', labels: ['Kerala', 'Maharashtra', 'Tamil Nadu', 'Gujarat', 'Karnataka', 'Uttar Pradesh'], series: [{ name: 'Viewers per 1,000', values: [48, 41, 39, 33, 31, 12] }], note: 'Sample figures for practice. Pair a map with a ranked bar so that readers can see exact order.' }
    ] },
    { title: 'Media uses of maps', blocks: [
      { t: 'html', html: LMS.tbl(['Field', 'Map question', 'Data you would need'], [['Journalism', 'Where did the flood or election result concentrate?', 'District data, public election or disaster data'], ['Film and OTT', 'Which cities stream a series most? Where should the next screen open?', 'Platform region reports, footfall'], ['Advertising', 'Where does the campaign reach and where is it weak?', 'Impressions by city or pin code'], ['Radio and events', 'Where do listeners tune in? Which venue catchments overlap?', 'Listener survey with locations'], ['Sports', 'Where are the fans of each team?', 'Ticketing and social follower location']]) +
        '<p><b>Ethics.</b> Showing exact home addresses or small dots in sensitive areas can identify people. For personal data, aggregate to district or city level.</p>' },
      { t: 'notepad', id: 'm3p3-plan', title: 'Map or no map? Plan one', help: 'Pick a media story of your choice and decide.', placeholder: 'My story, the question, why location matters (or not), measure (rate not count), map type, colour scale, source', text: 'Story:\nQuestion:\nDoes position matter? Why:\nMeasure (rate or percent):\nMap type:\nColour scale:\nSource and date:\nAlternative chart:' },
      { t: 'quiz', id: 'm3p3-quiz', title: 'Lesson 3 quiz', questions: [
        { q: 'A choropleth map should be shaded by:', options: ['Raw totals', 'Rates or percentages', 'Alphabetical order', 'Random colours'], answer: 1, why: 'Rates remove the effect of population and area.' },
        { type: 'num', q: 'A city has 45,000 viewers and 3,000,000 people. Viewers per 1,000 people?', answer: 15, tol: 0.01, why: '45,000 / 3,000,000 x 1000 = 15.' },
        { q: 'You mainly want to rank 10 states. Best choice?', options: ['A map only', 'A sorted bar chart', 'A 3D pie', 'A word cloud'], answer: 1, why: 'Ranking is clearer on a sorted bar.' },
        { q: 'Why clean place names before mapping?', options: ['For style', 'Tools cannot match different spellings', 'It speeds up Excel', 'It is optional'], answer: 1, why: 'Unmatched names appear as blank areas.' },
        { q: 'Which colour scale shows change above and below zero?', options: ['Sequential', 'Diverging', 'Rainbow', 'Black and white'], answer: 1, why: 'Two colours meeting at a mid value.' }
      ] }
    ] }
  ]
});
