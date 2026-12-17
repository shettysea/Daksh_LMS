LMS.lesson('m5', {
  id: 'p2', minutes: 70,
  title: 'Guided lab A: clean and analyse (revision of Modules 1 and 2)',
  intro: 'A full guided exercise. Follow the steps in order, check your work against the checkpoints, and compare with the solution only at the end.',
  sections: [
    { title: 'The brief', blocks: [
      { t: 'html', html: '<p><b>Scenario.</b> You are the data analyst at a regional OTT platform. The content head asks: <i>"Which genre and which release day should we use for the next original series, and are we spending enough on promotion?"</i> You have the export below. It is messy, as exports are.</p>' },
      { t: 'datasets', title: 'Lab A data: episode performance export', sets: [{ name: 'Raw export (messy)', note: 'Find and fix the problems. Keep this sheet untouched.', csv:
        'ep_id,series,genre,release_day,city_tier,viewers,completion_pct,promo_spend,rating\n1,Raat Baaki,thriller,Friday,Metro,14.2K,71,40000,4.3\n2,Raat Baaki,Thriller,Friday,Tier2,9.8K,66,25000,4.1\n3,Gharwapsi,Drama,Sunday,Metro,8800,78,15000,4.4\n4,Gharwapsi,drama,Sunday,Tier2,7100,74,12000,4.2\n5,Khel Khel Mein,Comedy,Saturday,Metro,11.5K,69,30000,3.9\n5,Khel Khel Mein,Comedy,Saturday,Metro,11.5K,69,30000,3.9\n6,Khel Khel Mein,Comedy,Saturday,Tier2,6400,,18000,3.8\n7,Raat Baaki,Thriller,Friday,Metro,16.1K,73,45000,4.5\n8,Gharwapsi,Drama,Sunday,Metro,9300,80,15000,4.5\n9,Khel Khel Mein,Comedy,saturday,Tier2,52000,70,20000,3.9\n10,Raat Baaki,Thriller,Friday,Tier2,10.4K,68,28000,4.2' },
        { name: 'Cleaned data (solution)', note: 'Open this only after your own attempt.', csv:
        'ep_id,series,genre,release_day,city_tier,viewers,completion_pct,promo_spend,rating\n1,Raat Baaki,Thriller,Friday,Metro,14200,71,40000,4.3\n2,Raat Baaki,Thriller,Friday,Tier2,9800,66,25000,4.1\n3,Gharwapsi,Drama,Sunday,Metro,8800,78,15000,4.4\n4,Gharwapsi,Drama,Sunday,Tier2,7100,74,12000,4.2\n5,Khel Khel Mein,Comedy,Saturday,Metro,11500,69,30000,3.9\n6,Khel Khel Mein,Comedy,Saturday,Tier2,6400,,18000,3.8\n7,Raat Baaki,Thriller,Friday,Metro,16100,73,45000,4.5\n8,Gharwapsi,Drama,Sunday,Metro,9300,80,15000,4.5\n9,Khel Khel Mein,Comedy,Saturday,Tier2,5200,70,20000,3.9\n10,Raat Baaki,Thriller,Friday,Tier2,10400,68,28000,4.2' }] }
    ] },
    { title: 'Steps and checkpoints', blocks: [
      { t: 'stepper', title: 'Work through the lab', steps: [
        { title: 'Copy and look', text: 'Duplicate the sheet. Count rows and columns. Filter each text column.', example: 'Checkpoint: 11 rows of data and 9 columns. Genre shows 5 spellings, release day 2.' },
        { title: 'Fix labels and types', text: 'PROPER on genre and day. Convert 14.2K style numbers.', example: 'Checkpoint: Genre has 3 values, release_day has 3 values, viewers all numeric.' },
        { title: 'Check impossible values', text: 'Sort viewers. Is anything out of line for the series?', example: 'Episode 9 shows 52,000 while its siblings are 6,000 to 11,500. Likely a typing slip (5,200). Check the source, and log the change.' },
        { title: 'Duplicates and blanks', text: 'Remove the exact repeat of episode 5. Decide on the blank completion for episode 6.', example: 'Checkpoint: 10 rows. Leave completion blank, flag it as not recorded.' },
        { title: 'Derived columns', text: 'Add promo cost per viewer = promo_spend / viewers. Add an engagement band from completion_pct.', example: 'Episode 1: 40000 / 14200 = Rs 2.82 per viewer.' },
        { title: 'Group and compare', text: 'Pivot by genre: average viewers, average completion, average promo cost per viewer. Then by release day.', example: 'Answer the content head in one sentence with numbers.' }
      ] },
      { t: 'pivotLab', title: 'Check against the cleaned data', help: 'Rows = genre, Values = viewers, Summarise = Average. Then try release_day and city_tier.', csv: 'ep_id,series,genre,release_day,city_tier,viewers,completion_pct,promo_spend,rating\n1,Raat Baaki,Thriller,Friday,Metro,14200,71,40000,4.3\n2,Raat Baaki,Thriller,Friday,Tier2,9800,66,25000,4.1\n3,Gharwapsi,Drama,Sunday,Metro,8800,78,15000,4.4\n4,Gharwapsi,Drama,Sunday,Tier2,7100,74,12000,4.2\n5,Khel Khel Mein,Comedy,Saturday,Metro,11500,69,30000,3.9\n6,Khel Khel Mein,Comedy,Saturday,Tier2,6400,,18000,3.8\n7,Raat Baaki,Thriller,Friday,Metro,16100,73,45000,4.5\n8,Gharwapsi,Drama,Sunday,Metro,9300,80,15000,4.5\n9,Khel Khel Mein,Comedy,Saturday,Tier2,5200,70,20000,3.9\n10,Raat Baaki,Thriller,Friday,Tier2,10400,68,28000,4.2', row: 'genre', val: 'viewers' },
      { t: 'statsLab', title: 'Stats check: viewers of the 10 cleaned episodes', values: '14200 9800 8800 7100 11500 6400 16100 9300 5200 10400' },
      { t: 'chartLab', title: 'Chart check: promo spend against viewers', help: 'Scatter, X = promo_spend, Y = viewers. Read r.', csv: 'ep_id,genre,promo_spend,viewers,completion_pct\n1,Thriller,40000,14200,71\n2,Thriller,25000,9800,66\n3,Drama,15000,8800,78\n4,Drama,12000,7100,74\n5,Comedy,30000,11500,69\n6,Comedy,18000,6400,\n7,Thriller,45000,16100,73\n8,Drama,15000,9300,80\n9,Comedy,20000,5200,70\n10,Thriller,28000,10400,68', type: 'scatter', x: 'promo_spend', y: 'viewers' }
    ] },
    { title: 'Compare with a model answer', blocks: [
      { t: 'reveal', title: 'Model answer (read after your own attempt)', items: [
        { q: 'What is the recommendation?', a: '<p><b>Finding:</b> Thrillers released on Friday average about 12,600 viewers per episode against 8,400 for dramas and 7,700 for comedies. Dramas, however, have the best completion (about 77%) and rating (4.4), so they hold viewers best. Promo spend and viewers move closely together (correlation about 0.89), but cost per viewer is lowest for dramas (about Rs 1.67) and highest for comedies (about Rs 2.94).</p><p><b>Recommendation:</b> Launch the next series as a thriller on Friday for reach, with a drama-style story depth to keep completion up. Keep promo near Rs 40,000 for the first episode. Re-test with more episodes before changing the genre mix.</p><p><b>Limits:</b> 10 episodes from three series. Episode 9 was corrected from 52,000 to 5,200 on a judgement call and the source should be verified. Correlation with spend does not prove spend causes viewers.</p>' },
        { q: 'What goes in the cleaning log?', a: '<p>1) Genre and release_day standardised with PROPER (5 rows). 2) Viewers converted from K shorthand (5 rows). 3) Duplicate of ep 5 deleted (1 row). 4) Ep 9 viewers corrected from 52,000 to 5,200 after checking neighbours (verify at source). 5) Ep 6 completion left blank and flagged as not recorded.</p>' }
      ] },
      { t: 'notepad', id: 'm5p2-log', title: 'Lab A log book entry', placeholder: 'Steps, formulas, findings, problems', text: 'Date:\nLab: A (clean and analyse)\nErrors found and fixed:\nFormulas used:\nKey numbers:\nRecommendation:\nLimits:\nWhat I would do differently:' },
      { t: 'quiz', id: 'm5p2-quiz', title: 'Lab A quiz', questions: [
        { type: 'num', q: 'Promo spend Rs 40,000 for 14,200 viewers. Cost per viewer in rupees (2 decimals)?', answer: 2.82, tol: 0.01, why: '40000 / 14200 = 2.817.' },
        { q: 'Episode 9 shows 52,000 viewers. First step?', options: ['Delete', 'Compare with siblings and verify the source', 'Keep as is', 'Average it'], answer: 1, why: 'Verify before changing.' },
        { q: 'An exact repeat of episode 5 should be:', options: ['Kept', 'Removed and logged', 'Averaged', 'Hidden'], answer: 1, why: 'Duplicates inflate counts.' },
        { q: 'The blank completion for episode 6 should be:', options: ['Filled with 0', 'Left blank and flagged', 'Filled with 100', 'Deleted with its row'], answer: 1, why: 'Zero would be false.' }
      ] }
    ] }
  ]
});
