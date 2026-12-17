LMS.lesson('m2', {
  id: 'p4', minutes: 40,
  title: 'Basic statistics for media data',
  intro: 'Averages can mislead. This lesson gives you the six numbers every analyst reports, the outlier rule, and the habit of choosing mean or median on purpose.',
  sections: [
    { title: 'Centre: mean, median, mode', blocks: [
      { t: 'html', html: LMS.tbl(['Measure', 'What it is', 'Excel', 'Best for'], [
        ['<b>Mean</b>', 'Add all, divide by count', '<code>=AVERAGE(F2:F49)</code>', 'Evenly spread data'],
        ['<b>Median</b>', 'The middle value when sorted', '<code>=MEDIAN(F2:F49)</code>', 'Data with a few giant values (views, followers, revenue)'],
        ['<b>Mode</b>', 'The most frequent value', '<code>=MODE.SNGL(F2:F49)</code>', 'Categories, ratings, most common post time']]) +
        '<p>Social data is almost always <b>skewed</b>: many small posts and a few huge ones. The mean gets dragged up by the huge ones, so a report that says "average reach 12,000" can be true while 9 out of 10 posts get under 3,000. Report the <b>median</b> as the typical post, and show the mean as well when there are viral hits.</p>' },
      { t: 'statsLab', title: 'Stats lab: try the mean against the median', help: 'The numbers are the reach of seven posts, and one went viral. Replace the 95 with 14 and watch the mean fall back to the median.', values: '10 12 11 13 12 14 95' }
    ] },
    { title: 'Spread: range, quartiles, standard deviation', blocks: [
      { t: 'html', html: LMS.tbl(['Measure', 'Meaning', 'Excel'], [
        ['Range', 'Max minus min', '<code>=MAX(F:F)-MIN(F:F)</code>'],
        ['Q1 (25th percentile)', 'A quarter of posts are below this', '<code>=QUARTILE.INC(F2:F49,1)</code>'],
        ['Q3 (75th percentile)', 'Three quarters of posts are below this', '<code>=QUARTILE.INC(F2:F49,3)</code>'],
        ['IQR', 'Q3 minus Q1, the spread of the middle half', '<code>=Q3-Q1</code>'],
        ['Standard deviation', 'Typical distance of values from the mean', '<code>=STDEV.S(F2:F49)</code>'],
        ['Percentile rank', 'Share of posts below a value', '<code>=PERCENTRANK.INC(F2:F49,5200)</code>']]) +
        '<p>Two pages can have the same average reach and very different risk. A low standard deviation means consistent performance. A high one means hits and misses. A client buying ad space wants consistency.</p>' },
      { t: 'html', html: '<h4>The 1.5 x IQR outlier rule</h4><p>A value is an outlier when it is below <b>Q1 - 1.5 x IQR</b> or above <b>Q3 + 1.5 x IQR</b>. The statsLab above applies this rule for you. Remember what lesson 1 taught: an outlier is a question, not a verdict. Check the source before you delete it.</p>' },
      { t: 'calc', title: 'Outlier fences', help: 'Enter the quartiles from your data.', fields: [{ id: 'q1', label: 'Q1', value: 2100 }, { id: 'q3', label: 'Q3', value: 4300 }, { id: 'x', label: 'Value to test', value: 12500 }],
        outputs: [{ label: 'IQR', fn: function (v) { return v.q3 - v.q1; } }, { label: 'Lower fence', fn: function (v) { return v.q1 - 1.5 * (v.q3 - v.q1); } }, { label: 'Upper fence', fn: function (v) { return v.q3 + 1.5 * (v.q3 - v.q1); } },
          { label: 'Is the value an outlier? (1 = yes)', fn: function (v) { var i = v.q3 - v.q1; return v.x > v.q3 + 1.5 * i || v.x < v.q1 - 1.5 * i ? 1 : 0; } }],
        takeaway: 'The upper fence is 7,600, so 12,500 is flagged. Now check the post on the platform: error or viral hit?' }
    ] },
    { title: 'Percentages, ratios and the traps around them', blocks: [
      { t: 'html', html: LMS.tbl(['Calculation', 'Formula', 'Example'], [
        ['Percentage of total', 'part / total x 100', 'Reels 18 of 48 posts is 37.5%'],
        ['Percentage change', '(new - old) / old x 100', 'Followers 8,000 to 8,600 is +7.5%'],
        ['Percentage point change', 'new % minus old %', 'Engagement 4% to 6% is +2 percentage points, but +50% in relative terms'],
        ['Weighted average', 'sum(value x weight) / sum(weight)', 'Average engagement rate across posts of different reach']]) +
        '<p><b>Trap 1.</b> An average of percentages is not the overall percentage. If a post with reach 100 has 50% engagement and another with reach 10,000 has 5%, the right overall rate is (50 + 500) / 10,100 = 5.4%, not 27.5%.</p><p><b>Trap 2.</b> A rise from 2 to 4 is +100%, but it is only 2 extra. Always show the base number next to the percentage.</p>' },
      { t: 'calc', title: 'Average of rates vs real overall rate', fields: [{ id: 'r1', label: 'Post 1 reach', value: 100 }, { id: 'i1', label: 'Post 1 interactions', value: 50 }, { id: 'r2', label: 'Post 2 reach', value: 10000 }, { id: 'i2', label: 'Post 2 interactions', value: 500 }],
        outputs: [{ label: 'Simple average of the two rates', fn: function (v) { return ((v.r1 ? v.i1 / v.r1 : 0) + (v.r2 ? v.i2 / v.r2 : 0)) / 2; }, fmt: 'pct' }, { label: 'Correct overall rate (weighted)', fn: function (v) { return (v.r1 + v.r2) ? (v.i1 + v.i2) / (v.r1 + v.r2) : 0; }, fmt: 'pct' }],
        takeaway: 'The simple average says 27.5% and the true rate is 5.4%. Big posts must count more than small ones.' },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'Reach: 10, 12, 11, 13, 12, 95. Report the typical post.', a: '<p>Use the median, 12. The mean (25.5) is pulled up by the single 95. Mention the 95 separately as a possible viral post or an error to be checked.</p>' },
        { q: 'Engagement moved from 4% to 6%. What are the two correct statements?', a: '<p>It rose by 2 percentage points, and by 50% in relative terms. Saying "rose by 2%" is wrong because it mixes the two.</p>' },
        { q: 'Why does a high standard deviation matter to an advertiser?', a: '<p>It means results vary a lot from post to post, so a single paid post is a gamble. A low value means predictable performance.</p>' }
      ] },
      { t: 'quiz', id: 'm2p4-quiz', title: 'Lesson 4 quiz', questions: [
        { q: 'Which is better for typical reach when one post went viral?', options: ['Mean', 'Median', 'Maximum', 'Range'], answer: 1, why: 'The median is not dragged by extreme values.' },
        { type: 'num', q: 'Q1 = 2,000 and Q3 = 6,000. What is the upper outlier fence?', answer: 12000, tol: 1, why: 'IQR 4,000. 6,000 + 1.5 x 4,000 = 12,000.' },
        { type: 'num', q: 'Followers rise from 8,000 to 9,200. Percentage change?', answer: 15, tol: 0.01, unit: '%', why: '1,200 / 8,000 = 15%.' },
        { q: 'Engagement rises from 3% to 5%. Which is correct?', options: ['Up 2%', 'Up 2 percentage points', 'Up 5%', 'Up 3 points'], answer: 1, why: 'Subtracting two percentages gives percentage points.' },
        { q: 'An outlier should first be:', options: ['Deleted', 'Replaced by the mean', 'Checked against the source', 'Ignored in the chart'], answer: 2, why: 'It may be an error or a genuine hit. Check before acting.' }
      ] }
    ] }
  ]
});
