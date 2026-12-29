LMS.lesson('ar3', {
  id: 'p2', minutes: 35,
  title: 'Draft the Methodology and the Results',
  intro: "The Methodology must let another researcher repeat your study. The Results must report what you found and nothing more. Learn the prompts for both, the anticipation prompt that finds a reviewer's likely objection, and how to keep interpretation out of your results.",
  sections: [
    { title: 'Writing the Methodology', blocks: [
      { t: 'notepad', id: 'ar3p2-meth', rows: 9, title: 'LLM prompt: Methodology', text: "Write a Methodology section for my study with these details:\nResearch design is [your design],\nSetting and participants or materials are [describe them],\nSampling is [method and size],\nData collection method is [instruments, procedure, dates],\nAnalysis method is [your analysis approach and software].\nWrite in third person passive voice. 400 words.\nFollow the style of [your target journal]." },
      { t: 'notepad', id: 'ar3p2-antic', rows: 3, title: 'The anticipation prompt', text: "What is the most likely criticism a reviewer will have of\nthis methodology?\nHow should I address it in the limitations subsection?" },
      { t: 'callout', kind: 'tip', title: 'What reviewers often catch', html: LMS.ul(['A sample too small or too convenient to support the claims.', 'No comparison group, or groups that differ at the start.', 'An instrument not validated for this population or language.', 'Missing ethics approval or consent details for studies with people.', 'Analysis steps too vague to repeat.']) }
    ] },
    { title: 'Writing the Results', blocks: [
      { t: 'notepad', id: 'ar3p2-res', rows: 7, title: 'LLM prompt: Results', text: "Here are my data analysis findings:\n[paste your key numbers and outputs from the analysis step].\nWrite a Results section presenting these findings in formal\nacademic language.\nReference tables and figures as Table 1 and Figure 1.\nDo not interpret the findings, only report what was found.\n300 words." },
      { t: 'html', html: "<p>Reporting says what the data shows. Interpreting says what it means or why. Keep the second for the Discussion.</p>" },
      { t: 'classify', id: 'ar3p2-report', title: 'Report or interpret?', prompt: 'Does this sentence belong in Results or Discussion?', categories: ['Results (reports)', 'Discussion (interprets)'], items: [
        { text: 'The flipped group scored a mean of 68.4 against 61.2 for the lecture group (p = 0.02).', answer: 0, why: 'Numbers and a test result, no explanation.' },
        { text: 'This suggests that active practice in class helps students retain concepts.', answer: 1, why: 'It explains why.' },
        { text: 'Attendance did not differ between groups (Table 2).', answer: 0, why: 'A plain report.' },
        { text: 'The result agrees with Study B and may reflect stronger teacher training.', answer: 1, why: 'Comparison with literature and a possible cause.' },
        { text: 'Forty-two of 60 respondents (70%) used UPI daily.', answer: 0, why: 'A count and a share.' }
      ] }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'checklist', id: 'ar3p2-act', title: 'Before you move on', items: [
        'Every number in the Results matches your own analysis output.',
        'Every table and figure is referred to in the text.',
        'No sentence in the Results explains why something happened.',
        'The limitations subsection answers the criticism from the anticipation prompt.'] },
      { t: 'quiz', id: 'ar3p2-quiz', title: 'Lesson 2 quiz', questions: [
        { q: 'The main test of a good Methodology section is:', options: ['It is long', 'Another researcher could repeat the study', 'It uses passive voice', 'It cites many papers'], answer: 1, why: 'Replicability is the purpose.' },
        { q: '"This may be because students preferred videos" belongs in:', options: ['Results', 'Discussion', 'Abstract only', 'Methods'], answer: 1, why: 'It interprets.' },
        { q: 'The anticipation prompt asks for:', options: ['The weakest sentence', 'The most likely reviewer criticism of the method', 'Five journals', 'A title'], answer: 1, why: 'So you can answer it in the limitations first.' }
      ] }
    ] }
  ]
});
