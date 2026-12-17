LMS.lesson('m3', {
  id: 'p4', minutes: 50,
  title: 'Charts and pivot tables in Excel and Google Sheets',
  intro: 'Hands-on lesson. You will build the five most useful charts, format them like a professional, and use pivot charts for quick analysis.',
  sections: [
    { title: 'Build a chart in four moves', blocks: [
      { t: 'stepper', title: 'From table to chart', steps: [
        { title: 'Shape the data', text: 'One header row, one row per item, no blank rows, no merged cells. For a chart by category you need two columns: the label and the value.', example: 'Format | Reach, six rows.' },
        { title: 'Select and insert', text: 'Click inside the table. Insert, Recommended Charts, or choose the chart type yourself (see lesson 2).', example: 'Insert, Column or Bar, Clustered Bar.' },
        { title: 'Clean it', text: 'Delete the legend if there is one series, delete gridlines, set one colour, add data labels, sort the data.', example: 'Chart Elements (+), untick Gridlines and Legend, tick Data Labels.' },
        { title: 'Write the headline title', text: 'Double click the title and replace it with the finding. Add the source and unit under the chart.', example: 'Shorts and Reels bring 60% of reach. Source: page export, Nov 2026.' }
      ] },
      { t: 'html', html: LMS.tbl(['Task', 'Excel', 'Google Sheets'], [
        ['Insert chart', 'Insert, Charts group', 'Insert, Chart'],
        ['Change chart type', 'Chart Design, Change Chart Type', 'Chart editor, Setup, Chart type'],
        ['Axis starting at zero', 'Format Axis, Minimum 0', 'Customize, Vertical axis, Min 0'],
        ['Data labels', 'Chart Elements, Data Labels', 'Customize, Series, Data labels'],
        ['Sort bars', 'Sort the source table before charting', 'Same'],
        ['Highlight one bar', 'Click the bar twice, Format Data Point, Fill', 'Customize, Series, Format data point'],
        ['Secondary axis', 'Format Data Series, Secondary Axis', 'Series, Axis, Right axis'],
        ['Trendline', 'Chart Elements, Trendline', 'Series, Trendline'],
        ['Copy to PowerPoint or Docs', 'Copy, Paste as picture or linked', 'Download as PNG or copy']]) },
      { t: 'chartLab', title: 'Practice chart lab (use the data of lesson 2 as a model)', help: 'Build a ranked bar, a line and a pie from the same table. Decide which suits the question: "which platform brings most reach?"', csv: 'platform,month,reach\nInstagram,Oct,48000\nInstagram,Nov,56000\nInstagram,Dec,61000\nYouTube,Oct,40000\nYouTube,Nov,52000\nYouTube,Dec,70000\nFacebook,Oct,22000\nFacebook,Nov,20000\nFacebook,Dec,18000', type: 'hbar', x: 'platform', y: 'reach' }
    ] },
    { title: 'Pivot tables and pivot charts', blocks: [
      { t: 'html', html: '<p>Pivot tables let you summarise thousands of rows in seconds. A <b>pivot chart</b> is a chart linked to a pivot table, so a change in the pivot changes the chart. Build the pivot first and make sure it answers the question, then chart it.</p>' + LMS.ul(['Insert, PivotTable, tick "Add to Data Model" is not needed for basic work.', 'Drag a text field to <b>Rows</b>, a number field to <b>Values</b>.', 'Right click, Value Field Settings: Sum, Average or Count.', 'Add a field to <b>Columns</b> for a second split.', 'Add a <b>Slicer</b> (PivotTable Analyze, Insert Slicer) for clickable filters. This is the basis of dashboards.', 'Group a date field by month: right click a date, Group.']) },
      { t: 'pivotLab', title: 'Pivot practice', help: 'Question 1: which topic gets the highest average reach? Rows = topic, Values = reach, Summarise = Average. Question 2: split by platform using Columns.', csv: 'post_id,topic,platform,reach,likes\n1,Politics,Instagram,8200,610\n2,Sports,Instagram,12400,980\n3,Sports,YouTube,15300,1100\n4,Politics,Facebook,6100,240\n5,Business,Instagram,3900,300\n6,Business,YouTube,9800,520\n7,Lifestyle,Facebook,2100,90\n8,Lifestyle,Instagram,7400,520\n9,Politics,YouTube,9800,410\n10,Sports,Instagram,4200,260\n11,Business,Facebook,3000,110\n12,Lifestyle,YouTube,6400,380', row: 'topic', val: 'reach' }
    ] },
    { title: 'Finishing touches', blocks: [
      { t: 'checklist', id: 'm3p4-polish', title: 'Chart polish checklist', items: ['Title states the finding', 'Bars start at zero', 'Sorted by value (unless time)', 'One accent colour, rest grey', 'Data labels on, gridlines off', 'Axis titles and units written', 'Source and date under the chart', 'Font readable on a phone', 'Alt text written for accessibility'] },
      { t: 'callout', kind: 'tip', title: 'Shortcuts that save hours', html: '<p><b>F11</b> in Excel makes a chart on a new sheet from the selected cells. <b>Alt+F1</b> inserts a quick chart. Save a polished chart as a <b>template</b> (right click, Save as Template) so that every report in your organisation looks the same.</p>' },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'You pasted a chart into a deck and the numbers updated wrongly later. Why?', a: '<p>You pasted it linked, so it followed the source file. Paste as a picture for a fixed version, or keep the source file stable.</p>' },
        { q: 'Why do you sort the source table before charting?', a: '<p>The chart follows the order of the rows. A sorted table gives a sorted chart without manual fiddling.</p>' }
      ] },
      { t: 'quiz', id: 'm3p4-quiz', title: 'Lesson 4 quiz', questions: [
        { q: 'What should the chart title be?', options: ['The column name', 'The finding', 'Chart', 'The date'], answer: 1, why: 'The title explains the message.' },
        { q: 'A slicer is used to:', options: ['Delete rows', 'Filter a pivot or dashboard with clicks', 'Sort alphabetically', 'Add formulas'], answer: 1, why: 'Slicers are visual filters.' },
        { q: 'A pivot chart is:', options: ['A picture', 'A chart linked to a pivot table', 'A map', 'A macro'], answer: 1, why: 'It updates with the pivot.' },
        { q: 'Which shortcut inserts a chart on a new sheet in Excel?', options: ['F2', 'F5', 'F11', 'F9'], answer: 2, why: 'F11 creates a chart sheet.' },
        { q: 'Before building a pivot, the data must:', options: ['Be sorted', 'Be clean with one header row and no blanks', 'Have colours', 'Be in a chart'], answer: 1, why: 'Dirty data gives wrong pivots.' }
      ] }
    ] }
  ]
});
