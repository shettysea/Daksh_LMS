LMS.lesson('m3', {
  id: 'p1', minutes: 35,
  title: 'How people see a chart: visual perception and design principles',
  intro: 'A chart is a message with a deadline of about three seconds. This lesson explains how the eye and brain read visuals so that your charts win those three seconds.',
  sections: [
    { title: 'Why we draw at all', blocks: [
      { t: 'html', html: '<p>Four tiny datasets can share the same mean, spread and correlation and still look completely different when plotted (this is the famous Anscombe example). Numbers hide shape. A picture shows it. That is the whole reason visualisation exists: to find patterns, to explain them and to persuade.</p>' + LMS.tbl(['Purpose', 'Audience', 'Example'], [['<b>Explore</b>', 'You', 'Quick scatter plot to see if something odd is hiding in the data'], ['<b>Explain</b>', 'A manager, editor or client', 'A clean bar chart that shows which format wins'], ['<b>Persuade or inform the public</b>', 'Readers and viewers', 'A news graphic or an infographic for social media']]) + '<p>Design changes with purpose. An exploring chart can be rough. An explaining chart must have one message and nothing else.</p>' }
    ] },
    { title: 'What the eye reads best', blocks: [
      { t: 'html', html: '<p>Research on visual perception ranks how accurately people can compare different visual marks. From most accurate to least:</p>' + LMS.ol(['<b>Position</b> on a common scale (dots or bars lined up on the same axis)', '<b>Length</b> (bars)', '<b>Angle and slope</b> (lines, pie slices)', '<b>Area</b> (bubbles, tree maps)', '<b>Colour intensity</b> (heat maps, maps shaded by value)']) +
        '<p>That is why a bar chart beats a pie chart for comparing values: we are very good at comparing lengths and poor at comparing angles. Use colour for categories or to point at one thing, not to carry precise numbers.</p>' },
      { t: 'html', html: '<h4>Pre-attentive attributes: what jumps out before you think</h4><p>The brain notices certain differences instantly: colour, size, position, shape and motion. Use one of them to point at the thing that matters, and keep the rest quiet.</p>' + LMS.ul(['Grey out everything and colour one bar: the viewer looks at the coloured bar first.', 'Make the key number large. Make the supporting detail small.', 'Never use five bright colours. Everything shouting means nothing is heard.']) },
      { t: 'chart', type: 'bar', title: 'Share of Reel reach by month (one bar highlighted by position and label)', labels: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec'], series: [{ name: 'Reach', values: [42, 47, 51, 88, 64] }], yTitle: 'Reach (thousand)', note: 'Bars on a common baseline starting at zero. The eye reads the November spike at once.' }
    ] },
    { title: 'Seven design principles', blocks: [
      { t: 'html', html: LMS.tbl(['Principle', 'Do', 'Avoid'], [
        ['<b>1. One message per chart</b>', 'Write the finding as the title: "Reels get 2.3x the reach of static posts"', 'Titles like "Reach by format"'],
        ['<b>2. Start bars at zero</b>', 'Zero baseline for bars and columns', 'Truncated axes that make a 2% gap look huge'],
        ['<b>3. Remove clutter</b>', 'Delete gridlines, borders, 3D, shadows, repeated labels', 'Decoration that carries no data'],
        ['<b>4. Label directly</b>', 'Put the value or the series name on the mark', 'Legends the eye must travel to and back from'],
        ['<b>5. Use colour with purpose</b>', 'Grey plus one accent. Same colour = same meaning everywhere', 'Rainbow palettes and red-green pairs'],
        ['<b>6. Order sensibly</b>', 'Sort bars by value. Time runs left to right', 'Alphabetical bars with no reason'],
        ['<b>7. Make it readable on a phone</b>', 'Large text, few categories, vertical or square shapes', 'Tiny labels and wide dashboards for a mobile audience']]) },
      { t: 'callout', kind: 'tip', title: 'Colour and accessibility', html: '<p>About 1 in 12 men cannot tell red from green. Use blue and orange instead, add labels so colour is never the only clue, and check contrast between text and background. Indian audiences read a lot on small screens in sunlight, so strong contrast matters.</p>' },
      { t: 'html', html: '<h4>Spot the lie: misleading charts</h4>' + LMS.tbl(['Trick', 'What it does', 'Fix'], [['Truncated axis', 'A bar axis starting at 90 makes 92 vs 95 look like a doubling', 'Start at zero or use a dot plot'], ['3D pie or bars', 'Front slices look bigger', 'Use flat charts'], ['Too many slices', '9 slices cannot be compared', 'Top 5 plus "Other" as a bar chart'], ['Dual axes', 'Two lines look related only because of the chosen scales', 'Two small charts side by side'], ['Cherry-picked dates', 'Starting at the dip makes growth look big', 'Show the full period'], ['Area of icons', 'Doubling the height quadruples the area', 'Use length']]) }
    ] },
    { title: 'Practise', blocks: [
      { t: 'chartLab', title: 'Chart lab: build it and judge it', help: 'Try Column, then Pie, with Format on the category and Reach as the value. Which is easier to read? Switch Summarise between Total and Average and see how the story changes.', csv: 'format,reach\nReel,52000\nStatic,19000\nCarousel,22000\nShort,58000\nVideo,26000\nStory,11000', type: 'bar', x: 'format', y: 'reach' },
      { t: 'classify', id: 'm3p1-judge', title: 'Good practice or a chart crime?', prompt: 'Judge each practice.', categories: ['Good practice', 'Misleading or weak'], items: [
        { text: 'A bar chart whose axis starts at 80.', answer: 1, why: 'Bars encode length, so the baseline must be zero.' },
        { text: 'All bars grey except the one the headline is about, in blue.', answer: 0, why: 'Uses colour to direct attention.' },
        { text: 'A 3D pie chart with 9 slices.', answer: 1, why: 'Angles are hard to read and 3D distorts.' },
        { text: 'A title that states the finding: "Reels now bring 60% of reach".', answer: 0, why: 'The chart explains itself.' },
        { text: 'Red and green bars for loss and gain with no labels.', answer: 1, why: 'Fails for colour-blind readers and carries no numbers.' },
        { text: 'Values written on the end of each bar and no gridlines.', answer: 0, why: 'Direct labelling reduces clutter.' }
      ] },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'Why is a bar chart better than a pie for comparing six values?', a: '<p>We compare lengths on a common baseline far more accurately than angles or areas. With six slices of similar size the pie hides differences that bars show clearly.</p>' },
        { q: 'What is wrong with a bar chart axis that starts at 90?', a: '<p>The bar length no longer matches the value, so small differences look big. It exaggerates and misleads. Bars must start at zero.</p>' },
        { q: 'How do you make one bar stand out without shouting?', a: '<p>Colour all other bars a calm grey and the one bar in the accent colour, and put the headline number beside it.</p>' }
      ] },
      { t: 'quiz', id: 'm3p1-quiz', title: 'Lesson 1 quiz', questions: [
        { q: 'Which visual mark do people compare most accurately?', options: ['Area', 'Colour shade', 'Position on a common scale', 'Angle'], answer: 2, why: 'Position on a common scale is the most accurate.' },
        { q: 'The best chart title is:', options: ['Reach by format', 'Chart 1', 'Reels get 2.3x the reach of static posts', 'Data'], answer: 2, why: 'A title that states the finding does the explaining.' },
        { q: 'A truncated axis on a bar chart:', options: ['Saves space', 'Exaggerates differences', 'Is required for percentages', 'Improves accuracy'], answer: 1, why: 'Bar length must match value.' },
        { q: 'For a colour-blind friendly palette use:', options: ['Red and green', 'Blue and orange', 'Rainbow', 'Five bright colours'], answer: 1, why: 'Blue and orange are separable by most viewers.' },
        { q: 'Pre-attentive attributes are things that:', options: ['The viewer notices instantly', 'Take long to read', 'Only apply to maps', 'Are hidden'], answer: 0, why: 'Colour, size and position are noticed before conscious thought.' }
      ] }
    ] }
  ]
});
