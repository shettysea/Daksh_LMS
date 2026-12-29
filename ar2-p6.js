LMS.lesson('ar2', {
  id: 'p6', minutes: 40,
  title: 'Build the literature matrix and write the review',
  intro: "This is where NotebookLM becomes your strongest research assistant. Upload your full set of papers, build a literature matrix and thematic notes, then let an LLM turn the notes into a review organised by theme. You check every claim on the way.",
  sections: [
    { title: 'Step 8: the literature matrix', blocks: [
      { t: 'html', html: "<p>Upload 20 to 50 papers on your topic to one notebook (check your plan's limit on sources per notebook). A literature matrix is one row per paper and one column per thing you need to compare.</p>" },
      { t: 'notepad', id: 'ar2p6-matrix', rows: 7, title: 'NotebookLM prompt 1: literature matrix', help: 'Add or remove columns to suit your field. A humanities matrix might add Theoretical lens and Primary sources used.', text: "Create a structured comparison table of all uploaded papers\nwith these columns:\nAuthor and Year, Country or Setting, Research Design\n(experimental, survey, qualitative, case study, secondary data,\nsimulation or other), Sample or Data, Key Findings,\nLimitations, and Relevance to my topic." },
      { t: 'html', html: "<h4>What a few rows look like</h4>" + LMS.tbl(['Author and year', 'Setting', 'Design', 'Sample', 'Key finding', 'Limitation'], [
        ['Study A (2021)', 'Urban college, India', 'Quasi-experiment', '2 sections, 140 students', 'Flipped group scored higher', 'One teacher taught both'],
        ['Study B (2022)', 'Three universities, UK', 'Randomised trial', '600 students', 'No difference in marks, higher satisfaction', 'Short, one semester'],
        ['Study C (2023)', 'Rural college, India', 'Mixed methods', '90 students, 12 interviews', 'Gains only when videos were watched', 'Self-reported viewing']]) +
        "<p>The illustrative rows above already show a theme: results depend on whether students do the pre-class work. That is what the matrix is for.</p>" },
      { t: 'notepad', id: 'ar2p6-themes', rows: 4, title: 'NotebookLM prompt 2: thematic grouping', text: "Group all uploaded papers into themes.\nFor each theme write a 2 to 3 sentence summary of what the\nliterature collectively says.\nCite at least 2 papers per theme using author-year format." }
    ] },
    { title: 'Write the review with an LLM', blocks: [
      { t: 'notepad', id: 'ar2p6-write', rows: 8, title: 'LLM prompt: draft the literature review', help: 'Paste your NotebookLM thematic notes under the last line.', text: "Here are my thematic notes from the uploaded papers on [your topic].\nWrite a formal literature review section of approximately 600 words.\nOrganise by theme, not by author.\nUse third person academic voice throughout.\nEnd with a paragraph that clearly identifies the research gap\nmy study will address.\n[Paste your NotebookLM thematic notes below this line]\n" },
      { t: 'callout', kind: 'warn', title: 'Check the draft against the notes', html: "<p>The LLM may smooth a finding into something stronger, or add a citation that was not in your notes. Read the draft side by side with your notes. Every author-year in the draft must come from your notebook, and every claim must match the passage you checked.</p>" }
    ] },
    { title: 'Your turn', blocks: [
      { t: 'checklist', id: 'ar2p6-act', title: 'Do this', items: [
        'Build a literature matrix from your notebook and export or copy it to a spreadsheet.',
        'Ask for the thematic grouping.',
        'Draft one paragraph of your review with the LLM prompt.',
        'Check each citation in that paragraph against the source passage.'] },
      { t: 'quiz', id: 'ar2p6-quiz', title: 'Lesson 6 quiz', questions: [
        { q: 'In a literature matrix, one row is usually:', options: ['One theme', 'One paper', 'One author', 'One year'], answer: 1, why: 'Each paper gets a row, each comparison point a column.' },
        { q: 'The thematic grouping prompt asks for at least how many papers per theme?', type: 'num', answer: 2, why: 'A theme resting on one paper is not a theme yet.' },
        { q: 'The draft review from the LLM cites a paper that is not in your notebook. You:', options: ['Keep it', 'Remove it or find and read it first', 'Ask the LLM if it is real', 'Move it to a footnote'], answer: 1, why: 'Only cite what you have opened and read.' },
        { q: 'The review should end with:', options: ['A summary of every paper', 'The research gap your study addresses', 'Your results', 'A list of journals'], answer: 1, why: 'The review argues for your study.' }
      ] }
    ] }
  ]
});
