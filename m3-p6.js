LMS.lesson('m3', {
  id: 'p6', minutes: 50,
  title: 'Data storytelling: turning numbers into media content',
  intro: 'Numbers do not persuade people. Stories do. This lesson shows how to structure a data story and convert one dataset into a short report, an infographic and a social post.',
  sections: [
    { title: 'The story structure', blocks: [
      { t: 'html', html: '<p>A good data story has the same bones as any story: a setting, a tension, a turn and a resolution. The data supplies the evidence.</p>' + LMS.tbl(['Beat', 'Question it answers', 'Example (a news channel)'], [
        ['<b>1. Hook</b>', 'Why should I care?', 'One in three of our viewers never finish a bulletin.'],
        ['<b>2. Context</b>', 'What is normal?', 'Average bulletin is 22 minutes, drop-off happens at minute 7.'],
        ['<b>3. Tension (the finding)</b>', 'What did the data reveal?', 'Viewers leave at the first long political package.'],
        ['<b>4. Evidence</b>', 'Show me.', 'Chart of viewers by minute with the drop circled.'],
        ['<b>5. So what</b>', 'What should be done?', 'Move the package to minute 12 and lead with two short stories.'],
        ['<b>6. Limits</b>', 'How sure are we?', 'Based on 40 bulletins in one month, test again in January.']]) },
      { t: 'callout', kind: 'tip', title: 'The headline test', html: '<p>Write the finding as a headline before you build any chart. "Viewers leave at minute 7" is a headline. "Viewership analysis" is not. If you cannot write the headline, you do not have an insight yet.</p>' },
      { t: 'html', html: '<h4>From a number to an insight</h4>' + LMS.tbl(['Level', 'Statement', 'Value'], [['Data', 'Median watch time is 6.8 minutes.', 'A fact'], ['Insight', 'Viewers leave right after the political package.', 'A pattern with a cause to test'], ['Action', 'Move the package later and measure again.', 'Something a team can do']]) +
        '<p>Always push to the third row. An editor does not need the number, they need the next decision.</p>' }
    ] },
    { title: 'Same data, four formats', blocks: [
      { t: 'html', html: LMS.tbl(['Format', 'Length', 'Audience', 'Rule'], [['<b>Short report</b>', '1 page', 'Editor or client', 'Headline, three findings, one chart each, recommendation, method note'], ['<b>Infographic</b>', 'One tall image', 'Public, social media', 'One theme, 3 to 5 big numbers, simple icons, source line'], ['<b>Social post or carousel</b>', '5 to 8 slides', 'Followers', 'Hook slide, one chart per slide, last slide with the takeaway'], ['<b>Data segment for TV or video</b>', '30 to 60 seconds', 'Viewers', 'One number on screen at a time, voice-over speaks the meaning']]) },
      { t: 'html', html: '<h4>Short report template (copy and use)</h4><div class="formula">Title: the finding as a headline<br>Date, author, data source and period<br><br>1. Summary (3 lines): what we looked at, what we found, what to do<br>2. Finding 1 + chart + one sentence of meaning<br>3. Finding 2 + chart + one sentence of meaning<br>4. Finding 3 + chart + one sentence of meaning<br>5. Recommendation (numbered, specific, with an owner)<br>6. Method and limits: sample size, cleaning done, what could be wrong<br>Appendix: data table and the cleaning log</div>' },
      { t: 'html', html: '<h4>Infographic checklist</h4>' + LMS.ul(['One topic and one headline, in 10 words or fewer.', 'Three to five numbers, each with a label and an icon.', 'One accent colour, same fonts as your brand.', 'Flow from top to bottom with clear sections.', 'Source and date in the footer.', 'Tools: Canva (templates), Datawrapper (charts), Flourish (animated), Piktochart.']) }
    ] },
    { title: 'Worked example: one dataset, one story', blocks: [
      { t: 'datasets', title: 'Dataset for the story: OTT series weekly viewers', sets: [{ name: 'Series weekly viewers (thousand)', note: 'Sample data for practice.', csv: 'week,episode,viewers,completion_pct,city_tier\nW1,Ep1,520,78,Metro\nW2,Ep2,610,76,Metro\nW3,Ep3,880,74,Metro\nW4,Ep4,1240,71,Metro\nW5,Ep5,1910,69,Metro\nW6,Ep6,2400,72,Metro\nW1,Ep1,180,70,Tier2\nW2,Ep2,260,69,Tier2\nW3,Ep3,520,68,Tier2\nW4,Ep4,980,66,Tier2\nW5,Ep5,1700,65,Tier2\nW6,Ep6,2300,64,Tier2' }] },
      { t: 'chartLab', title: 'Find the story', help: 'Step 1: line chart, X = week, Y = viewers (summarise by Total). Step 2: switch to Average of completion_pct. What changes? Write a headline in your notebook below.', csv: 'week,episode,viewers,completion_pct,city_tier\nW1,Ep1,520,78,Metro\nW2,Ep2,610,76,Metro\nW3,Ep3,880,74,Metro\nW4,Ep4,1240,71,Metro\nW5,Ep5,1910,69,Metro\nW6,Ep6,2400,72,Metro\nW1,Ep1,180,70,Tier2\nW2,Ep2,260,69,Tier2\nW3,Ep3,520,68,Tier2\nW4,Ep4,980,66,Tier2\nW5,Ep5,1700,65,Tier2\nW6,Ep6,2300,64,Tier2', type: 'line', x: 'week', y: 'viewers' },
      { t: 'reveal', title: 'A possible reading', items: [{ q: 'What is the story in this data?', a: '<p><b>Headline:</b> The series snowballed, and Tier 2 cities caught up with the metros by episode 6. <b>Evidence:</b> viewers grew about 4.6 times in six weeks, Tier 2 grew from 180 to 2,300 (nearly 13 times) and closed the gap with the metros (2,300 vs 2,400). <b>Tension:</b> completion fell in Tier 2 from 70% to 64%, so new viewers join but drop sooner. <b>Action:</b> push regional-language promotion in Tier 2 and test shorter recaps for new joiners. <b>Limit:</b> six episodes, one season.</p>' }] },
      { t: 'notepad', id: 'm3p6-story', title: 'Write your data story', help: 'Use the six beats. Keep it under 150 words.', placeholder: 'Headline, context, finding, evidence, action, limits', text: 'Headline:\nContext:\nFinding:\nEvidence (chart and number):\nSo what (action):\nLimits:' }
    ] },
    { title: 'Story ethics', blocks: [
      { t: 'html', html: '<p>The power to shape a story is the power to mislead. Hold to these rules.</p>' + LMS.ul(['Show the full time period, not the flattering slice.', 'Keep axes honest and state the base number beside every percentage.', 'Say how many posts, people or days the finding rests on.', 'Separate what the data shows from what you think it means.', 'Credit the source and say when it was collected.', 'Do not expose individuals. Aggregate personal data.', 'If the data does not support a headline, change the headline, not the data.']) },
      { t: 'quiz', id: 'm3p6-quiz', title: 'Lesson 6 quiz', questions: [
        { q: 'A data story should end with:', options: ['A table', 'A recommended action and its limits', 'More charts', 'The raw data'], answer: 1, why: 'The point is a decision.' },
        { q: 'Which is an insight, not just a fact?', options: ['Median watch time is 6.8 minutes', 'Viewers leave right after the political package', 'We have 40 bulletins', 'The sheet has 12 columns'], answer: 1, why: 'It names a pattern that points to action.' },
        { q: 'The headline test says:', options: ['Write the finding as a headline before building charts', 'Write headlines last', 'Never use headlines', 'Use long headlines'], answer: 0, why: 'No headline means no insight yet.' },
        { type: 'num', q: 'Tier 2 viewers rose from 180 to 2,300 (thousand). How many times bigger (round to 1 decimal)?', answer: 12.8, tol: 0.1, why: '2300 / 180 = 12.78.' },
        { q: 'Which format suits a one-page brief for an editor?', options: ['Infographic', 'Short report', 'Reel', 'Poster'], answer: 1, why: 'An editor needs the finding, evidence and action together.' }
      ] }
    ] }
  ]
});
