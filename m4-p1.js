LMS.lesson('m4', {
  id: 'p1', minutes: 40,
  title: 'Audience segmentation and behaviour',
  intro: 'There is no "the audience". There are groups with different needs, habits and values. Learn to split an audience sensibly and to read what each group does.',
  sections: [
    { title: 'Why segment', blocks: [
      { t: 'html', html: '<p>A single average hides the groups inside it. A film channel with an average viewer age of 29 may really be two groups: students aged 18 to 22 and parents aged 40 to 50, who want completely different content. Segmenting lets you make the right thing for the right people and report honestly.</p>' + LMS.tbl(['Basis', 'Variables', 'Media example', 'Where the data comes from'], [
        ['<b>Demographic</b>', 'Age, gender, city, income band, language, education', 'Hindi vs Marathi audience for a news app', 'Platform insights, surveys, subscription forms'],
        ['<b>Geographic</b>', 'Country, state, city tier, urban or rural', 'Metro vs Tier 2 viewers of a series', 'Platform insights, analytics'],
        ['<b>Behavioural</b>', 'Watch time, frequency, device, time of day, completion, loyalty', 'Binge watchers vs weekend viewers', 'Analytics, app logs'],
        ['<b>Psychographic and interest</b>', 'Interests, values, lifestyle, topics followed', 'Cricket fans vs film buffs', 'Surveys, social listening, interest categories'],
        ['<b>Value-based</b>', 'Revenue or lifetime value', 'Paying subscribers vs free viewers', 'Subscription data']]) },
      { t: 'html', html: '<h4>A good segment is...</h4>' + LMS.ul(['<b>Different:</b> it behaves differently from other segments.', '<b>Big enough</b> to matter.', '<b>Reachable:</b> you can address it with a channel or message.', '<b>Stable enough</b> to plan around.', '<b>Actionable:</b> it changes what you will make or say.']) }
    ] },
    { title: 'Segment from the data: an RFM-style example for media', blocks: [
      { t: 'html', html: '<p>For subscribers you can segment by behaviour using three simple measures: <b>Recency</b> (days since last watch), <b>Frequency</b> (sessions per month) and <b>Depth</b> (average minutes per session). The workflow is the same as in any segmentation: calculate, band, name and act.</p>' + LMS.tbl(['Segment', 'Rule', 'Action'], [['Fans', 'Watched in last 7 days, 12+ sessions a month', 'Early access, ask for referrals'], ['Regulars', 'Last 14 days, 4 to 11 sessions', 'Recommend related shows'], ['Drifters', 'Last watch 15 to 45 days ago', 'Reminder with the most-watched new episode'], ['Lapsed', 'More than 45 days', 'Win-back offer, ask why they left']]) },
      { t: 'pivotLab', title: 'Pivot lab: segment sizes and behaviour', help: 'Rows = segment, Values = minutes, Summarise = Average. Then Count to see segment sizes.', csv: 'user,segment,age_band,city_tier,minutes,sessions\n1,Fan,18-24,Metro,420,18\n2,Fan,25-34,Metro,380,15\n3,Regular,18-24,Tier2,210,7\n4,Regular,35-44,Metro,190,6\n5,Drifter,25-34,Tier2,70,2\n6,Drifter,18-24,Metro,60,2\n7,Lapsed,35-44,Tier2,10,0\n8,Regular,25-34,Metro,230,8\n9,Fan,18-24,Tier2,450,20\n10,Lapsed,45+,Metro,5,0\n11,Regular,45+,Tier2,150,5\n12,Drifter,35-44,Metro,80,3', row: 'segment', val: 'minutes', takeaway: 'Segments differ in time spent by 40x. A single average of all users would describe none of them.' }
    ] },
    { title: 'Audience behaviour: what to look at', blocks: [
      { t: 'html', html: LMS.tbl(['Behaviour measure', 'Meaning', 'Use'], [
        ['<b>New vs returning</b>', 'Share of first-time and repeat audience', 'Growth or loyalty?'],
        ['<b>Time on page, watch time, completion</b>', 'How deeply they consumed', 'Quality of content, where to cut'],
        ['<b>Traffic source</b>', 'Search, social, direct, referral, email', 'Where to invest'],
        ['<b>Device</b>', 'Mobile, desktop, TV, tablet', 'Format and design choices'],
        ['<b>Time and day</b>', 'When they show up', 'Posting and release timing'],
        ['<b>Bounce or drop-off</b>', 'Left after one view or at a point in the video', 'Hook and pacing problems'],
        ['<b>Path</b>', 'What they watch or read next', 'Series design and recommendations']]) },
      { t: 'chart', type: 'stacked', title: 'Audience by age band and city tier (sample)', labels: ['Metro', 'Tier 2', 'Tier 3'], series: [{ name: '18 to 24', values: [38, 46, 52] }, { name: '25 to 34', values: [34, 30, 28] }, { name: '35 plus', values: [28, 24, 20] }], yTitle: '% of audience', note: 'Younger viewers are a larger share outside the metros. Content for Tier 3 should be built for 18 to 24 on mobile.' },
      { t: 'callout', kind: 'warn', title: 'Privacy and fairness', html: '<p>Segments are about groups, not about spying on individuals. Use aggregated platform data. In India, the Digital Personal Data Protection Act expects consent and a clear purpose for personal data. Do not target or exclude people on sensitive grounds (religion, caste, health). A segment you cannot explain publicly is a segment you should not use.</p>' },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'A show has an average viewer age of 30. Why can this mislead?', a: '<p>It can hide two groups, for example 18 to 22 and 40 to 50, whose average is 30 though nobody is 30. Look at the distribution by age band.</p>' },
        { q: 'List the five tests of a good segment.', a: '<p>Different, big enough, reachable, stable, actionable.</p>' }
      ] },
      { t: 'quiz', id: 'm4p1-quiz', title: 'Lesson 1 quiz', questions: [
        { q: 'Segmenting viewers by watch frequency is:', options: ['Demographic', 'Behavioural', 'Geographic', 'Psychographic'], answer: 1, why: 'It is based on what they do.' },
        { q: 'A segment is useful when it is:', options: ['Large only', 'Actionable and different', 'Random', 'Anonymous'], answer: 1, why: 'It must change a decision.' },
        { q: 'Segmenting by city tier is:', options: ['Geographic', 'Behavioural', 'Psychographic', 'Value-based'], answer: 0, why: 'Based on place.' },
        { q: 'Which is the best use of aggregated data?', options: ['Tracking one named person', 'Reporting segment-level trends', 'Selling phone numbers', 'Guessing religion'], answer: 1, why: 'Aggregate and purposeful.' },
        { type: 'num', q: 'A segment of 1,200 users out of 8,000 is what percent of the audience?', answer: 15, tol: 0.01, unit: '%', why: '1200 / 8000.' }
      ] }
    ] }
  ]
});
