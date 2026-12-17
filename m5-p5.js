LMS.lesson('m5', {
  id: 'p5', minutes: 45,
  title: 'Troubleshooting clinic: errors, fixes and frequently asked doubts',
  intro: 'Every analyst meets the same errors. Find yours here, fix it, and keep a note so that you solve it faster next time.',
  sections: [
    { title: 'Formula errors', blocks: [
      { t: 'filterTable', title: 'Search the error table', placeholder: 'Type an error or a word, such as #DIV/0 or text', headers: ['Problem', 'Likely cause', 'Fix'], rows: [
        ['#DIV/0!', 'Dividing by zero or a blank cell', 'Check the denominator. Use =IF(B2=0,"",A2/B2) or =IFERROR(A2/B2,"")'],
        ['#N/A', 'VLOOKUP or MATCH found no match', 'Check spelling and spaces (TRIM). Use exact match FALSE. Check the lookup range'],
        ['#VALUE!', 'Text in a calculation, or wrong kind of argument', 'Find the text number (left aligned). Convert with VALUE or Text to Columns'],
        ['#REF!', 'A referenced cell or column was deleted', 'Undo, or rewrite the formula with the correct range'],
        ['#NAME?', 'A function or name is misspelt, or text is missing quotes', 'Check the spelling and put text in quotes'],
        ['#NUM!', 'An impossible number (such as square root of a negative)', 'Check inputs and ranges'],
        ['#####', 'Column too narrow for the number or a negative date', 'Widen the column, check the date'],
        ['SUM gives 0 or a small total', 'Numbers stored as text', 'Convert text to numbers. Check alignment and the green triangles'],
        ['Total is too high', 'Duplicates, or a subtotal row inside the range', 'Remove duplicates, exclude subtotal rows'],
        ['AVERAGE too low', 'Zeros typed in place of blanks', 'Replace false zeros with blanks. Use AVERAGEIF(range,"<>0") only if zero truly means missing'],
        ['COUNTIF misses some rows', 'Spelling differences or trailing spaces', 'Clean the labels, then count again'],
        ['Formula shows as text', 'Cell format is Text, or the formula starts with an apostrophe', 'Change format to General, re-enter the formula'],
        ['Formula does not update', 'Calculation set to manual', 'Formulas, Calculation Options, Automatic (or press F9)'],
        ['Copying a formula shifts the wrong way', 'Relative references move', 'Use $ to lock: $B$2 for fixed, B$2 or $B2 for mixed (F4 toggles)'],
        ['VLOOKUP returns wrong value', 'Approximate match used', 'Fourth argument must be FALSE for exact'],
        ['Dates do not sort', 'Text dates', 'Convert with DATEVALUE, set one date format'],
        ['Pivot shows old numbers', 'Not refreshed', 'Right click, Refresh, or Alt+F5'],
        ['New rows missing from pivot', 'Source range fixed', 'Make source a Table (Ctrl+T) so it grows']] }
    ] },
    { title: 'Chart and tool problems', blocks: [
      { t: 'filterTable', title: 'Chart and tool problems', placeholder: 'Search, for example pivot, axis, slicer, map', headers: ['Problem', 'Likely cause', 'Fix'], rows: [
        ['Chart shows blank gaps or wrong labels', 'Blank rows or merged cells in the source', 'Remove blanks, one header row, no merges'],
        ['Two series with very different sizes', 'One dominates the axis', 'Use separate charts or an index to 100. Avoid dual axes'],
        ['Months out of order (Apr, Aug, Dec...)', 'Text months sort alphabetically', 'Use real dates or a month number column to sort'],
        ['Pie is unreadable', 'Too many slices', 'Use a sorted bar, top 5 plus Other'],
        ['Axis does not start at zero for bars', 'Automatic axis', 'Format Axis, Minimum 0'],
        ['Slicer changes only one pivot', 'Not connected to others', 'Slicer, Report Connections, tick all pivots'],
        ['Map shows empty states', 'Names do not match', 'Standardise names (Odisha not Orissa), add the country column'],
        ['Chart fonts too small on slide', 'Default size', 'Set 14 pt or more for labels, test on a phone'],
        ['Dashboard is slow', 'Too many visuals or heavy formulas', 'Reduce visuals, use pivots and measures, avoid whole-column array formulas'],
        ['Tableau Public will not save locally', 'Public version saves to the web profile', 'Never use private data. Use public or sample data'],
        ['Power BI visual says "can\'t display"', 'Field in wrong well or type', 'Check field types in the model, rebuild the visual'],
        ['Pasted AI result has errors', 'Model invented or miscalculated', 'Recalculate in Excel, verify every name and number'],
        ['Google Sheets formula uses a semicolon', 'Regional settings', 'File, Settings, Locale. Use commas or semicolons consistently']] }
    ] },
    { title: 'Frequently asked doubts', blocks: [
      { t: 'reveal', title: 'Tap a question', items: [
        { q: 'How many rows do I need for a meaningful analysis?', a: '<p>For a simple comparison, at least 30 per group is a rough comfort level. With fewer, report examples and call the result "a first look". Always say how many rows the finding rests on.</p>' },
        { q: 'Should I use mean or median?', a: '<p>Look at the spread. If a few values are far above the rest (viral hits, big revenues), report the median as the typical and mention the mean. If values are even, either works. Say which you used.</p>' },
        { q: 'I found an outlier. Can I delete it?', a: '<p>Check the source first. If it is a typing error, correct it and log it. If it is genuine, keep it and report it separately. Never delete a value just because it hurts your story.</p>' },
        { q: 'My numbers do not match the platform dashboard.', a: '<p>Check the date range and time zone, whether the platform counts reach or impressions, and whether your export is filtered by content type. Different definitions are common. Write the definition in your report.</p>' },
        { q: 'Is it fine to use AI to write my report?', a: '<p>Use it for brainstorming, structure and language polish if your college allows, and disclose it. You must do the data work and understand every number. You are examined on your own practical work.</p>' },
        { q: 'My chart looks boring. How do I make it better?', a: '<p>Do not decorate. Sharpen the title, remove clutter, use one accent colour and highlight what matters. Boring and clear beats exciting and confusing.</p>' },
        { q: 'I cannot get real data from a company. What now?', a: '<p>Use public pages (record posts by hand), open datasets (data.gov.in, Kaggle), or run a short survey. A small real dataset is better than a big fake one.</p>' }
      ] },
      { t: 'notepad', id: 'm5p5-bugs', title: 'My bug diary', help: 'Write every problem you meet and how you fixed it. It helps in the exam and at work.', placeholder: 'Problem, cause, fix', text: 'Problem 1:\nCause:\nFix:\n\nProblem 2:\nCause:\nFix:' },
      { t: 'quiz', id: 'm5p5-quiz', title: 'Lesson 5 quiz', questions: [
        { q: 'SUM gives a total much smaller than expected. Most likely:', options: ['Excel is broken', 'Numbers stored as text', 'Too many formulas', 'The sheet is protected'], answer: 1, why: 'SUM ignores text.' },
        { q: '#DIV/0! means:', options: ['Missing function', 'Division by zero or blank', 'Deleted column', 'Wrong date'], answer: 1, why: 'The denominator is zero or blank.' },
        { q: 'A pivot shows old numbers. Fix:', options: ['Refresh the pivot', 'Delete it', 'Sort it', 'Rename it'], answer: 0, why: 'Pivots do not update automatically.' },
        { q: 'In a formula, $B$2 means:', options: ['Relative reference', 'Locked column and row', 'A comment', 'A text cell'], answer: 1, why: 'Dollar signs lock the reference.' },
        { q: 'VLOOKUP exact match needs the last argument to be:', options: ['TRUE', 'FALSE', '1', 'Blank'], answer: 1, why: 'FALSE gives exact match.' }
      ] }
    ] }
  ]
});
