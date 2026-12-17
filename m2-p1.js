LMS.lesson('m2', {
  id: 'p1', minutes: 35,
  title: 'Why raw data lies: the six kinds of error',
  intro: 'Nobody hands you clean data. Platform exports, survey forms and hand-typed sheets are full of traps. In this lesson you learn to name every kind of error so that you can find it before it ruins your analysis.',
  sections: [
    { title: 'Garbage in, garbage out', blocks: [
      { t: 'html', html: '<p>An analyst spends most of the time on cleaning, not on charts. That is not wasted time. A dirty dataset gives a wrong answer that looks right, and a wrong answer in front of a client or an editor can cost a job.</p>' +
        LMS.tbl(['What went wrong in the data', 'What the report said', 'Real damage'], [
          ['Two spellings, "Instagram" and "instagram", counted separately', 'Instagram has 40 posts and instagram has 25', 'The team thinks Instagram is a smaller channel than it is'],
          ['One post duplicated when the export was run twice', 'Total reach 1.2 million', 'The campaign looks 20% better than it was and the client pays for results that never happened'],
          ['Reach typed as 3.1K in a cell', 'Average reach 2,700', 'Excel ignores text, so the real average was higher and the best post was never noticed']]) +
        '<p>The rule is simple: <b>never analyse data you have not checked</b>. Cleaning is the checking.</p>' },
      { t: 'callout', kind: 'tip', title: 'The first-look routine (2 minutes)', html: '<p>Before any cleaning, look at the data. Count the rows and columns. Scroll to the bottom. Sort each column once from small to large. Filter each text column and read the list of unique values. Most errors show up in this two minute look.</p>' }
    ] },
    { title: 'The six kinds of error', blocks: [
      { t: 'html', html: LMS.tbl(['Error', 'What it looks like', 'Media example', 'Why it hurts'], [
        ['<b>1. Missing values</b>', 'Empty cells, "NA", "-", 0 used for unknown', 'Comments blank for a Reel because the platform did not report it', 'Averages shrink or grow, formulas return errors'],
        ['<b>2. Duplicates</b>', 'The same record twice', 'A post exported on two days', 'Totals and counts are inflated'],
        ['<b>3. Inconsistent labels</b>', 'Same thing, different spelling or case', 'Reel, reels, REEL, Instagram Reel', 'One group splits into several'],
        ['<b>4. Wrong data type</b>', 'Numbers stored as text, dates stored as text', '3.1K, "₹ 2,500", 5 Nov', 'Sort, sum and filter fail'],
        ['<b>5. Outliers and impossible values</b>', 'Values far from the rest or that cannot be true', 'Reach 4,200,000 when the page has 8,000 followers; a negative likes count; a post dated 2062', 'One value drags the average and the chart'],
        ['<b>6. Structure problems</b>', 'Merged cells, several values in one cell, headers repeated in the middle', 'A cell holding "Reel, Carousel", subtotal rows inside the data', 'Filters, pivot tables and formulas break']]) },
      { t: 'classify', id: 'm2p1-errors', title: 'Name the error', prompt: 'Which kind of error is this?', categories: ['Missing', 'Duplicate', 'Inconsistent label', 'Wrong type', 'Outlier or impossible', 'Structure'], items: [
        { text: 'The Platform column contains "YouTube", "Youtube" and "YT".', answer: 2, why: 'One platform, three spellings.' },
        { text: 'Row 14 and row 31 are identical in every column.', answer: 1, why: 'An exact repeat, so totals are inflated.' },
        { text: 'The Shares cell for post 9 is blank.', answer: 0, why: 'A missing value. You must decide what it means.' },
        { text: 'Reach is stored as "4.2K" with the letter K.', answer: 3, why: 'Text, so formulas cannot use it.' },
        { text: 'A post has likes = -35.', answer: 4, why: 'Likes cannot be negative.' },
        { text: 'The Format cell says "Reel, Carousel".', answer: 5, why: 'Two values in one cell breaks filtering and counting.' },
        { text: 'A page with 8,000 followers shows a post reach of 4,000,000.', answer: 4, why: 'Implausible. Check the source before using it.' },
        { text: 'Dates appear as 2026-11-03 and 5 Nov.', answer: 3, why: 'Mixed date formats mean some are text.' }
      ] }
    ] },
    { title: 'Missing values: what does blank mean?', blocks: [
      { t: 'html', html: '<p>A blank is not a zero. Ask what the blank means before you touch it.</p>' + LMS.tbl(['A blank could mean', 'Example', 'Right move'], [
        ['The true value is zero', 'No comments on a post', 'Fill with 0'],
        ['The value exists but was not recorded', 'Platform did not export watch time for old posts', 'Leave empty, mark it as missing, exclude from averages'],
        ['The question does not apply', 'Video length for a static image', 'Leave empty or write "NA", never 0'],
        ['Data entry error', 'Someone skipped a field', 'Fix from source if possible']]) +
        '<p>A zero pulls an average down. A blank is ignored by AVERAGE. That one difference can change a story.</p>' },
      { t: 'calc', title: 'Blank or zero? See the average move', help: 'Five posts. The fifth has no recorded comment count. Compare treating it as blank with treating it as zero.', fields: [
        { id: 'a', label: 'Comments post 1', value: 40 }, { id: 'b', label: 'Comments post 2', value: 35 }, { id: 'c', label: 'Comments post 3', value: 45 }, { id: 'd', label: 'Comments post 4', value: 30 }],
        outputs: [{ label: 'Average if post 5 is blank (4 values)', fn: function (v) { return (v.a + v.b + v.c + v.d) / 4; } },
          { label: 'Average if post 5 is typed as 0', fn: function (v) { return (v.a + v.b + v.c + v.d) / 5; } },
          { label: 'Understated by', fn: function (v) { var x = (v.a + v.b + v.c + v.d); return x / 4 - x / 5; } }],
        takeaway: 'A false zero made the average 7.5 lower. Never type 0 unless the value truly is zero.' }
    ] },
    { title: 'Outliers: error or genuine star?', blocks: [
      { t: 'html', html: '<p>An outlier is a value far from the others. There are only two possibilities, and they need opposite handling.</p>' + LMS.tbl(['', 'Error outlier', 'Genuine outlier'], [
        ['Cause', 'Typing slip, export bug, extra zero', 'A viral post, a celebrity share, a breaking story'],
        ['Example', 'Reach 420000 instead of 4200', 'A Reel that really got 420,000 reach'],
        ['Handling', 'Correct it or remove it and log the change', 'Keep it. Report it separately and use the median']]) +
        '<p>How to decide: check the source (open the post on the platform), compare with neighbouring values and ask whether it makes sense for the account size. Never delete an outlier only because it is inconvenient.</p>' },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'A post shows 4,200,000 reach on a page with 8,000 followers. What do you do?', a: '<p>Do not delete it yet. Open the post on the platform and check. If the platform shows 4,200, it is a typing error (extra digits). Correct it and write it in the cleaning log. If the platform really shows 4.2 million, it is a genuine viral post: keep it and use the median when you report typical reach.</p>' },
        { q: 'Why is a blank different from 0 for an average?', a: '<p>AVERAGE ignores blank cells, so a blank leaves the average based on the posts that have data. A 0 is counted as a real value and pulls the average down.</p>' },
        { q: 'Why must you never edit the raw export?', a: '<p>You need an untouched original to return to and to prove what you changed. Work on a copy and keep the original sheet as it came.</p>' }
      ] },
      { t: 'quiz', id: 'm2p1-quiz', title: 'Lesson 1 quiz', questions: [
        { q: 'Which is a wrong data type problem?', options: ['A blank cell', 'Reach typed as "3.1K"', 'Two identical rows', 'Likes of -35'], answer: 1, why: 'Text that looks like a number cannot be calculated.' },
        { q: 'A blank cell in a column of comment counts for a post that truly had no comments should be:', options: ['Left blank', 'Filled with 0', 'Deleted with the row', 'Filled with the average'], answer: 1, why: 'The true value is zero, so say so.' },
        { q: 'Which error inflates totals?', options: ['Duplicates', 'Wrong labels', 'Merged cells', 'Date formats'], answer: 0, why: 'Repeated rows are counted twice.' },
        { q: 'An outlier that is a genuine viral post should be:', options: ['Deleted', 'Kept and reported with the median', 'Changed to the average', 'Hidden'], answer: 1, why: 'It is real data. Use the median for the typical value.' },
        { type: 'num', q: 'Four posts have 40, 35, 45 and 30 comments. A fifth is blank. What is the average that AVERAGE gives?', answer: 37.5, why: '(40 + 35 + 45 + 30) / 4 = 37.5. The blank is ignored.' }
      ] }
    ] }
  ]
});
