LMS.lesson('ar2', {
  id: 'p7', minutes: 45,
  title: 'Collect and analyse your data',
  intro: "Design how you will collect your data, choose the right analysis for each question, and write a results paragraph that reports without interpreting. The LLM helps you plan and explain. You check every citation it suggests and every number it calculates.",
  sections: [
    { title: 'Step 9: data collection', blocks: [
      { t: 'html', html: "<p>Depending on your design, data collection could be a questionnaire, an interview guide, an experiment protocol, a simulation model, a coding sheet for documents, or a download of secondary data.</p>" },
      { t: 'notepad', id: 'ar2p7-measure', rows: 7, title: 'LLM prompt 1: validated ways to measure', text: "I am designing a study to measure [your variable] in\n[your population or setting].\nSuggest 3 validated measurement approaches\n(scales, instruments, tests, protocols or models) used in similar studies.\nFor each approach provide: the method name, what is needed to use it,\nwhat the output data looks like, and a citation to a study that used it." },
      { t: 'callout', kind: 'warn', title: 'A common source of invented references', html: "<p>Check every citation the LLM gives for this prompt. Also check that a scale you adopt has been validated for your population and language. A scale validated in the US may need adapting and re-testing before you use it in Marathi or Tamil.</p>" },
      { t: 'notepad', id: 'ar2p7-sheet', rows: 5, title: 'LLM prompt 2: design the data collection sheet', text: "Create a data collection template for my study on [topic].\nInclude columns for: case or respondent ID, group or condition,\ninput or background variables, measured outcome variables,\nderived values, and observations.\nDesign it so that each row represents one case." },
      { t: 'notepad', id: 'ar2p7-nlm', rows: 4, title: 'NotebookLM prompt: what others used', text: "What data collection tools, instruments, questionnaires or setups\ndid the researchers use in the uploaded papers?\nList each tool, which study used it,\nand what it was used to measure." }
    ] },
    { title: 'Step 10: choose the analysis', blocks: [
      { t: 'html', html: "<p>Match the analysis to the question, not to the software you like.</p>" + LMS.tbl(['Your question', 'Common analysis'], [
        ['Is there a difference between two groups on a number?', 't-test (or Mann-Whitney if the data is skewed)'],
        ['Is there a difference across three or more groups?', 'ANOVA (or Kruskal-Wallis)'],
        ['Are two categories related? (gender and app use)', 'Chi-square test'],
        ['How strongly do two numbers move together?', 'Correlation'],
        ['Which factors predict an outcome, and by how much?', 'Regression'],
        ['What themes appear in interviews or open answers?', 'Thematic analysis'],
        ['How has something changed over time?', 'Time series or trend analysis']]) },
      { t: 'classify', id: 'ar2p7-test', title: 'Match the analysis', prompt: 'Which analysis fits?', categories: ['t-test', 'Chi-square', 'Regression', 'Thematic analysis'], items: [
        { text: 'Do flipped and lecture groups differ in mean marks?', answer: 0, why: 'Two groups, one numeric outcome.' },
        { text: 'Is UPI use (yes or no) related to the merchant\'s shop type?', answer: 1, why: 'Two categorical variables.' },
        { text: 'How do age, income and education predict monthly savings?', answer: 2, why: 'Several predictors, one numeric outcome.' },
        { text: 'What reasons do 20 teachers give for resisting the new syllabus?', answer: 3, why: 'Text data, looking for themes.' }
      ] },
      { t: 'notepad', id: 'ar2p7-choose', rows: 6, title: 'LLM prompt: choose the method', text: "I have collected data from my study on [topic] with these variables:\n[list your variables, their type (number or category) and units].\nI want to know: [state your questions for the analysis].\nWhich statistical or analytical methods should I use for each\nquestion? Justify your answer." },
      { t: 'notepad', id: 'ar2p7-run', rows: 8, title: 'LLM prompt: run and explain the analysis', help: 'For tools that accept a file, upload your CSV. Remove names and personal details first.', text: "Here is my dataset from my study on [topic].\nShow the average [outcome] for each [group or condition]\nas a bar chart.\nShow the relationship between [input variable] and [outcome]\nas a scatter plot with a trend line.\nIdentify which variable has the strongest effect on\n[outcome] using regression analysis.\nShow the values and interpret each result in plain English." },
      { t: 'callout', kind: 'warn', title: 'Check the numbers in a second tool', html: "<p>Re-run the key results in Excel, SPSS, R, Python or your usual tool before you report them. Never upload identifiable participant data to a public AI tool.</p>" },
      { t: 'notepad', id: 'ar2p7-results', rows: 5, title: 'LLM prompt: the results paragraph', text: "Here is my analysis output: [paste your key numbers and results].\nWrite a 3-sentence result paragraph I can use in my\nResults section.\nUse formal academic language.\nDo not interpret the finding, only report what was found." }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'checklist', id: 'ar2p7-act', title: 'Your turn', items: [
        'Create the data collection sheet for your own study.',
        'List each analysis question and the method you will use.',
        'Note the second tool you will use to check the numbers.'] },
      { t: 'quiz', id: 'ar2p7-quiz', title: 'Module 2 quiz', questions: [
        { q: 'You want to compare mean marks across four colleges. Use:', options: ['t-test', 'ANOVA', 'Chi-square', 'Thematic analysis'], answer: 1, why: 'Three or more groups, one numeric outcome.' },
        { q: 'A results paragraph should:', options: ['Explain why the result happened', 'Report what was found without interpreting it', 'Compare with other papers', 'Suggest future work'], answer: 1, why: 'Interpretation belongs in the Discussion.' },
        { q: 'An LLM gives a regression coefficient for your data. Before reporting it you:', options: ['Round it', 'Re-run it in a second tool', 'Ask the LLM if it is sure', 'Report it with a caveat'], answer: 1, why: 'Verify numbers independently.' },
        { q: 'In PICO, the outcome is:', options: ['Who is studied', 'What is measured', 'What it is compared with', 'What is done'], answer: 1, why: 'A quick recap from Lesson 3.' },
        { q: 'Which gap type is "a method from marketing not yet used in education"?', options: ['Not yet studied', 'Contradiction', 'Method from another field', 'No gap'], answer: 2, why: 'A recap from Lesson 2.' }
      ] }
    ] }
  ]
});
