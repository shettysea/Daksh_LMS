LMS.lesson('m2', {
  id: 'p3', minutes: 40,
  title: 'Organising data and building derived variables',
  intro: 'Clean data still needs shape. You will sort, filter and categorise, then build the new columns (derived variables) that turn raw counts into insight, such as engagement rate.',
  sections: [
    { title: 'Sort and filter without breaking the data', blocks: [
      { t: 'html', html: '<p><b>Sorting</b> puts rows in order. <b>Filtering</b> hides rows that do not match. Both are the fastest way to answer "which is biggest" and "show me only Reels".</p>' + LMS.ul([
        'Always select the <b>whole table</b> (click one cell, press Ctrl+A) before sorting, so rows stay together. Sorting one column alone scrambles the data.',
        'Use <b>multi-level sort</b>: Data, Sort, add a level. Example: platform A to Z, then reach largest to smallest.',
        'Use <b>filters</b> (Ctrl+Shift+L) and open each text column to see its unique values. This is also a cleaning check.',
        'Convert the range to a <b>Table</b> (Ctrl+T). Formulas then read like <code>=[@Likes]/[@Reach]</code> and ranges grow by themselves.',
        'Freeze the header row: View, Freeze Top Row.']) +
        '<p>Filtered rows are hidden, not deleted. <code>=SUBTOTAL(109, F2:F49)</code> sums only the visible rows, while SUM sums everything.</p>' },
      { t: 'callout', kind: 'warn', title: 'Sorting trap', html: '<p>If you sort a formula column that uses a relative reference to another row, the formulas can break. Make formulas refer to the same row only, or paste values before sorting.</p>' }
    ] },
    { title: 'Categorising: turning numbers into groups', blocks: [
      { t: 'html', html: '<p>A category lets you count and compare. Build it with <b>IF</b>.</p>' + LMS.tbl(['Goal', 'Formula', 'Result'], [
        ['Flag a hit post', '<code>=IF(F2>=5000,"Hit","Normal")</code>', 'Hit or Normal'],
        ['Three bands', '<code>=IF(F2>=5000,"High",IF(F2>=2000,"Medium","Low"))</code>', 'High, Medium, Low'],
        ['Two conditions together', '<code>=IF(AND(C2="Reel",F2>=5000),"Star Reel","Other")</code>', 'Star Reel or Other'],
        ['Either condition', '<code>=IF(OR(C2="Reel",C2="Short"),"Video","Static")</code>', 'Video or Static'],
        ['Weekday from a date', '<code>=TEXT(B2,"dddd")</code>', 'Monday'],
        ['Month from a date', '<code>=TEXT(B2,"mmm")</code>', 'Dec'],
        ['Look up a group from a table', '<code>=VLOOKUP(C2,$K$2:$L$6,2,FALSE)</code>', 'Team name for a format']]) +
        '<p>Tip for the exam: keep the band limits in cells and refer to them (<code>$N$1</code>) so that you can change a limit in one place.</p>' },
      { t: 'html', html: '<h4>Count and add by category</h4>' + LMS.tbl(['Need', 'Formula'], [
        ['How many Reels?', '<code>=COUNTIF(C:C,"Reel")</code>'],
        ['Total reach of Reels', '<code>=SUMIF(C:C,"Reel",F:F)</code>'],
        ['Average reach of Reels', '<code>=AVERAGEIF(C:C,"Reel",F:F)</code>'],
        ['Reels with reach above 5000', '<code>=COUNTIFS(C:C,"Reel",F:F,">5000")</code>'],
        ['Reach of Instagram Reels', '<code>=SUMIFS(F:F,B:B,"Instagram",C:C,"Reel")</code>'],
        ['Share of Reels in all posts', '<code>=COUNTIF(C:C,"Reel")/COUNTA(C:C)</code> (format as %)']]) }
    ] },
    { title: 'Derived variables: the real analyst work', blocks: [
      { t: 'html', html: '<p>A <b>derived variable</b> is a new column calculated from existing ones. Raw likes are not comparable between a page of 8,000 and a page of 800,000. A rate is.</p>' + LMS.tbl(['Derived variable', 'Formula', 'Why it helps'], [
        ['Engagement rate by reach', '(likes + comments + shares + saves) / reach x 100', 'Compare posts of different size'],
        ['Engagement rate by followers', 'interactions / followers x 100', 'Compare accounts'],
        ['Click through rate (CTR)', 'clicks / impressions x 100', 'Quality of an ad or thumbnail'],
        ['Cost per click (CPC)', 'spend / clicks', 'Cost efficiency'],
        ['Cost per thousand (CPM)', 'spend / impressions x 1000', 'Price of attention'],
        ['Completion rate', 'viewers who finished / viewers who started x 100', 'Did the story hold people'],
        ['Share of voice', 'brand mentions / all mentions in the category x 100', 'Position against rivals'],
        ['Post age (days)', 'today - post date', 'Fair comparison between old and new posts']]) },
      { t: 'calc', title: 'Build the derived variable', help: 'Enter one post. See how the raw numbers turn into rates you can compare.', fields: [
        { id: 'reach', label: 'Reach', value: 5200 }, { id: 'likes', label: 'Likes', value: 410 }, { id: 'comments', label: 'Comments', value: 31 }, { id: 'shares', label: 'Shares', value: 48 }, { id: 'saves', label: 'Saves', value: 62 }, { id: 'followers', label: 'Followers of the page', value: 8000 }],
        outputs: [{ label: 'Interactions', fn: function (v) { return v.likes + v.comments + v.shares + v.saves; } },
          { label: 'Engagement rate by reach', fn: function (v) { return v.reach ? (v.likes + v.comments + v.shares + v.saves) / v.reach : 0; }, fmt: 'pct' },
          { label: 'Engagement rate by followers', fn: function (v) { return v.followers ? (v.likes + v.comments + v.shares + v.saves) / v.followers : 0; }, fmt: 'pct' },
          { label: 'Reach as multiple of followers', fn: function (v) { return v.followers ? v.reach / v.followers : 0; }, note: 'Above 1 means the post travelled beyond followers' }],
        takeaway: 'Reach 5,200 on 8,000 followers with 551 interactions gives about 10.6% engagement by reach. Always state which denominator you used.' },
      { t: 'callout', kind: 'tip', title: 'Say your denominator', html: '<p>"Engagement rate 10%" means nothing unless you say 10% of what. Reach, impressions and followers give three different numbers for the same post. Pick one, write it in the column header and use it everywhere.</p>' }
    ] },
    { title: 'Scales: normalisation and standardisation', blocks: [
      { t: 'html', html: '<p>Reach is in thousands, engagement rate is a percentage, shares are in tens. To combine them in a score, put them on the same scale.</p>' + LMS.tbl(['Method', 'Formula', 'Result', 'Use when'], [
        ['<b>Min-max normalisation</b>', '(x - min) / (max - min)', '0 to 1', 'You want a 0 to 100 score or a fair ranking'],
        ['<b>Z-score (standardisation)</b>', '(x - mean) / standard deviation', 'Mean 0, units of standard deviations', 'You want to see how unusual a value is'],
        ['<b>Index to base 100</b>', 'value / first value x 100', '100 at start', 'Compare growth of series that start at different sizes']]) +
        '<p>Excel: <code>=(F2-MIN(F:F))/(MAX(F:F)-MIN(F:F))</code> and <code>=STANDARDIZE(F2,AVERAGE(F:F),STDEV.S(F:F))</code>.</p>' },
      { t: 'calc', title: 'Normalise a value', help: 'Pick a post reach and the minimum and maximum of the whole dataset.', fields: [{ id: 'x', label: 'Value', value: 3800 }, { id: 'mn', label: 'Minimum in data', value: 1900 }, { id: 'mx', label: 'Maximum in data', value: 6100 }, { id: 'mean', label: 'Mean', value: 3900 }, { id: 'sd', label: 'Standard deviation', value: 1500 }],
        outputs: [{ label: 'Min-max score (0 to 1)', fn: function (v) { return v.mx > v.mn ? (v.x - v.mn) / (v.mx - v.mn) : 0; } },
          { label: 'Score out of 100', fn: function (v) { return v.mx > v.mn ? (v.x - v.mn) / (v.mx - v.mn) * 100 : 0; } },
          { label: 'Z-score', fn: function (v) { return v.sd ? (v.x - v.mean) / v.sd : 0; }, note: 'Between -1 and +1 is ordinary. Beyond 2 is unusual.' }],
        takeaway: '3,800 sits at about 45 out of 100 on the min-max scale and just under average on the z-score.' },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'Why is engagement rate a better comparison than likes?', a: '<p>Likes depend on audience size. A rate divides interactions by reach or followers, so a small page and a large page can be compared fairly.</p>' },
        { q: 'Write one formula that counts Instagram Reels with reach above 5,000.', a: '<p><code>=COUNTIFS(B:B,"Instagram",C:C,"Reel",F:F,">5000")</code></p>' },
        { q: 'When do you use a z-score instead of min-max?', a: '<p>When you want to know how far a value is from typical, measured in standard deviations, and to spot unusual values. Min-max is better for building a simple 0 to 100 score.</p>' }
      ] },
      { t: 'quiz', id: 'm2p3-quiz', title: 'Lesson 3 quiz', questions: [
        { q: 'Why select the whole table before sorting?', options: ['To make it faster', 'So rows stay together', 'To remove duplicates', 'To change formats'], answer: 1, why: 'Sorting one column alone separates values from their rows.' },
        { q: 'Which formula adds reach only for Reels?', options: ['=COUNTIF(C:C,"Reel")', '=SUMIF(C:C,"Reel",F:F)', '=SUM(F:F)', '=IF(C2="Reel",1,0)'], answer: 1, why: 'SUMIF adds the values that meet the condition.' },
        { type: 'num', q: 'A post has 1,200 reach, 60 likes, 10 comments, 20 shares and 10 saves. Engagement rate by reach in percent?', answer: 8.33, tol: 0.05, unit: '%', why: '100 interactions / 1,200 = 8.33%.' },
        { type: 'num', q: 'Min 1,900, max 6,100, value 4,000. Min-max score out of 100?', answer: 50, tol: 0.1, why: '(4000 - 1900) / (6100 - 1900) = 0.5.' },
        { q: 'A z-score of 2.8 means the value is:', options: ['Below average', 'Close to average', 'About 2.8 standard deviations above average', 'An error'], answer: 2, why: 'Z-scores count standard deviations from the mean.' }
      ] }
    ] }
  ]
});
