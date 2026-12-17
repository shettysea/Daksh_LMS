LMS.lesson('m2', {
  id: 'p2', minutes: 45,
  title: 'Cleaning step by step in Excel and Google Sheets',
  intro: 'Now you clean. Learn a safe workflow, the exact functions and menu paths for removing duplicates, fixing text, dates and numbers, and handling missing values, then test yourself on a messy dataset.',
  sections: [
    { title: 'The safe cleaning workflow', blocks: [
      { t: 'stepper', title: 'Seven steps, always in this order', steps: [
        { title: 'Copy the raw data', text: 'Save the original as Raw and never touch it. Work on a copy named Clean.', example: 'Right click the tab, Duplicate or Move or Copy. Name the copy "Clean".' },
        { title: 'Look first', text: 'Row and column counts, sort each column, filter text columns to see unique values.', example: '48 rows, 9 columns. Platform has 5 unique values but should have 2.' },
        { title: 'Fix structure', text: 'Unmerge cells, one header row, one value per cell, delete subtotal rows.', example: 'Split "Reel, Carousel" into two rows or two columns.' },
        { title: 'Fix types', text: 'Convert text to numbers and dates.', example: '3.1K becomes 3100. 5 Nov becomes 2026-11-05.' },
        { title: 'Fix labels', text: 'One spelling for every category.', example: 'instagram, Insta, INSTAGRAM all become Instagram.' },
        { title: 'Handle missing values and duplicates', text: 'Decide blank, zero or fill. Remove exact duplicate rows.', example: 'Blank comments on a Short become 0. Row 4 repeated, delete one.' },
        { title: 'Write the cleaning log', text: 'Record every change with the reason. Without the log nobody can trust your numbers.', example: 'Removed 1 duplicate (row 17). Converted 6 reach values from K to numbers.' }
      ] },
      { t: 'callout', kind: 'warn', title: 'Why order matters', html: '<p>Remove duplicates last, after labels are standardised. Otherwise "Reel" and "reel" make two rows look different and the duplicate survives.</p>' }
    ] },
    { title: 'Text functions', blocks: [
      { t: 'html', html: '<p>Most label problems are fixed with a few text functions. Write the fix in a helper column, check it, then copy and paste as values over the original.</p>' + LMS.tbl(['Problem', 'Function', 'Example', 'Result'], [
        ['Extra spaces at the start, end or between words', '<code>=TRIM(A2)</code>', '"  Reel "', 'Reel'],
        ['Hidden characters from copy and paste', '<code>=CLEAN(A2)</code>', 'Reel (with a line-break character)', 'Reel'],
        ['Mixed capital letters', '<code>=PROPER(A2)</code>, <code>=UPPER(A2)</code>, <code>=LOWER(A2)</code>', 'instagram REEL', 'Instagram Reel'],
        ['Variants of the same label', '<code>=SUBSTITUTE(A2,"Insta","Instagram")</code>', 'Insta', 'Instagram'],
        ['Both fixes together', '<code>=PROPER(TRIM(CLEAN(A2)))</code>', '"  iNsTagRAM "', 'Instagram'],
        ['Take the first words or letters', '<code>=LEFT(A2,3)</code>, <code>=MID(A2,5,4)</code>, <code>=RIGHT(A2,4)</code>', 'IG-2026', 'IG-, 2026'],
        ['Join values together', '<code>=A2&" - "&B2</code>', 'Reel and Campus', 'Reel - Campus']]) },
      { t: 'html', html: '<p><b>Find and Replace</b> (Ctrl+H) fixes a whole column in one go. Replace "Insta" with "Instagram", choose "Match entire cell contents" so that "Instagram" is not turned into "Instagramgram".</p><p><b>Text to Columns</b> splits one cell into several. In Excel: Data, Text to Columns, Delimited, choose Comma. In Google Sheets: Data, Split text to columns.</p>' }
    ] },
    { title: 'Numbers and dates', blocks: [
      { t: 'html', html: '<p><b>Numbers stored as text.</b> Signs: the number is left aligned, there is a green triangle in Excel, SUM ignores it. Fixes:</p>' + LMS.ul([
        'Select the cells, then Data, Text to Columns, Finish. Excel re-reads them as numbers.',
        'Multiply by 1 in a helper column: <code>=A2*1</code> or <code>=VALUE(A2)</code>.',
        'Remove the characters that stop the conversion: <code>=SUBSTITUTE(SUBSTITUTE(A2,"₹",""),",","")*1</code>.',
        'Shorthand such as 3.1K or 2.4M: <code>=IF(RIGHT(A2,1)="K",VALUE(LEFT(A2,LEN(A2)-1))*1000,IF(RIGHT(A2,1)="M",VALUE(LEFT(A2,LEN(A2)-1))*1000000,VALUE(A2)))</code>.']) +
        '<p><b>Dates.</b> A real date is a number that is shown as a date. Text dates do not sort or group. Fixes:</p>' + LMS.ul([
        'Use <code>=DATEVALUE(A2)</code> for text such as "5 Nov 2026", then format the result as a date.',
        'Build a date from parts: <code>=DATE(2026,11,5)</code>.',
        'Set one format for the whole column: Format Cells, Date, choose YYYY-MM-DD.',
        'Beware of day and month order. 03/11/2026 is 3 November in India and 11 March in the US. Check with a date you know.']) },
      { t: 'calc', title: 'Convert shorthand to a number', help: 'Type the number part and pick the multiplier, as the formula would.', fields: [{ id: 'n', label: 'Number part (e.g. 3.1)', value: 3.1 }, { id: 'm', label: 'Multiplier: 1000 for K, 1000000 for M', value: 1000 }],
        outputs: [{ label: 'Real number', fn: function (v) { return v.n * v.m; } }], takeaway: '3.1K is 3,100 and 2.4M is 2,400,000. Always apply the multiplier before you analyse.' }
    ] },
    { title: 'Duplicates and missing values', blocks: [
      { t: 'html', html: '<p><b>Find duplicates before deleting.</b> Highlight them first so you can see what will go.</p>' + LMS.ul([
        '<b>Excel:</b> Home, Conditional Formatting, Highlight Cells Rules, Duplicate Values. Then Data, Remove Duplicates.',
        '<b>Google Sheets:</b> Data, Data cleanup, Remove duplicates. To highlight, use a custom conditional format rule: <code>=COUNTIF($A:$A,$A1)>1</code>.',
        '<b>A key column.</b> Duplicates should be judged by the ID (post_id), not by the whole row, because two different posts can have identical numbers.',
        '<b>Count them:</b> <code>=COUNTIF(A:A,A2)</code> returns 2 or more for a repeated ID.']) +
        '<p><b>Missing values: your options.</b></p>' + LMS.tbl(['Option', 'When to use it', 'Risk'], [
          ['<b>Fill with 0</b>', 'The true value is zero', 'Wrong if the data was just not recorded'],
          ['<b>Leave blank or mark NA</b>', 'Unknown or not applicable', 'Some formulas need a handling step'],
          ['<b>Fill with the median of the group</b>', 'A few values are missing and you need a complete column', 'Hides uncertainty. Say so in the log'],
          ['<b>Delete the row</b>', 'Many key fields are missing', 'You lose information and may bias the result'],
          ['<b>Fix from the source</b>', 'Always the best option if you can reach the source', 'Takes time']]) +
        '<p>Add a flag column (Yes or No) when you fill or estimate a value, so the reader knows which numbers are not original.</p>' },
      { t: 'html', html: '<h4>Useful checks while cleaning</h4>' + LMS.ul(['<code>=COUNTBLANK(F2:F49)</code> counts blank cells.', '<code>=COUNTA(F2:F49)</code> counts filled cells.', '<code>=ISNUMBER(F2)</code> returns TRUE for a real number, FALSE for text.', '<code>=ROWS(A2:A49)</code> confirms the row count before and after cleaning.']) }
    ] },
    { title: 'Dataset doctor: practise cleaning', blocks: [
      { t: 'datasetDoctor', title: 'Fix the sample', help: 'Click Check dataset, then fix every problem in the box by hand (spelling, dates, numbers, the duplicate, the blank) and check again. Load the clean sample to compare.',
        messy: 'post_id,date,platform,format,reach,likes,comments\n1,2026-12-01,Instagram,Reel,5200,410,31\n2,2 Dec,instagram,reels,3.8K,290,\n3,2026-12-03,YouTube,Short,6100,520,44\n4,2026-12-04,Instagram,Carousel,2200,160,9\n4,2026-12-04,Instagram,Carousel,2200,160,9\n5,2026-12-06,Youtube,Video,2.9K,205,38',
        clean: 'post_id,date,platform,format,reach,likes,comments\n1,2026-12-01,Instagram,Reel,5200,410,31\n2,2026-12-02,Instagram,Reel,3800,290,0\n3,2026-12-03,YouTube,Short,6100,520,44\n4,2026-12-04,Instagram,Carousel,2200,160,9\n5,2026-12-06,YouTube,Video,2900,205,38' },
      { t: 'html', html: '<h4>Cleaning log template</h4>' + LMS.tbl(['#', 'Column or row', 'Problem found', 'Action', 'Rows affected', 'Reason'], [
        ['1', 'platform', 'Inconsistent spelling (instagram, Youtube)', 'Standardised to Instagram, YouTube', '2', 'Same platform counted separately'],
        ['2', 'reach', 'Text with K (3.8K, 2.9K)', 'Converted to 3800, 2900', '2', 'Formulas ignored text'],
        ['3', 'row 5', 'Exact duplicate of row 4', 'Deleted one copy', '1', 'Inflated totals'],
        ['4', 'comments row 2', 'Blank', 'Set to 0 after checking the post', '1', 'Post had no comments']]) },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'List the order of steps in cleaning and say why duplicates come late.', a: '<p>Copy raw, look, fix structure, fix types, fix labels, handle missing values and duplicates, write the log. Duplicates come after labels are standardised, otherwise "Reel" and "reel" make identical rows look different.</p>' },
        { q: 'Write one formula that removes extra spaces, hidden characters and fixes capitalisation.', a: '<p><code>=PROPER(TRIM(CLEAN(A2)))</code></p>' },
        { q: 'Why keep a cleaning log?', a: '<p>So that every change can be checked, repeated or reversed, and so that a reader can trust the result. It is also part of your log book marks.</p>' }
      ] },
      { t: 'quiz', id: 'm2p2-quiz', title: 'Lesson 2 quiz', questions: [
        { q: 'Which formula removes extra spaces?', options: ['=CLEAN(A2)', '=TRIM(A2)', '=PROPER(A2)', '=LEN(A2)'], answer: 1, why: 'TRIM removes leading, trailing and repeated spaces.' },
        { q: 'What should you do before changing the data?', options: ['Delete duplicates', 'Make a copy and keep the raw sheet', 'Sort every column', 'Fill all blanks with 0'], answer: 1, why: 'Never edit the only copy of the raw data.' },
        { type: 'num', q: 'Convert 2.4M to a number of views.', answer: 2400000, tol: 1, why: '2.4 x 1,000,000.' },
        { q: 'Which function tells you whether a cell is a real number?', options: ['=VALUE()', '=ISNUMBER()', '=COUNTA()', '=TRIM()'], answer: 1, why: 'ISNUMBER returns TRUE for numbers and FALSE for text.' },
        { q: 'A missing watch time for a static image post should be:', options: ['0', 'Left blank or NA', 'The average', 'Deleted'], answer: 1, why: 'The question does not apply, so zero would be false.' }
      ] }
    ] }
  ]
});
