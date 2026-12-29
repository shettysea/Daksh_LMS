LMS.lesson('ar1', {
  id: 'p4', minutes: 35,
  title: 'The citation click: verify before you trust',
  intro: "NotebookLM puts a numbered citation after every claim, and many people trust the number. A citation proves the claim traces to a passage. It does not prove the passage says what the summary says. Learn the three-step check that catches the difference.",
  sections: [
    { title: 'What a citation does and does not prove', blocks: [
      { t: 'html', html: "<p>NotebookLM can compress a careful finding into a stronger one, and the footnote still looks reassuring. Clicking the citation is how you catch it.</p>" },
      { t: 'stepper', title: 'The three-step verification', steps: [
        { title: 'Ask for something specific', text: "Ask a question that needs a specific number, result or claim from one of your sources.", example: "\"What effect did the reading programme have on test scores?\"" },
        { title: 'Click the citation', text: "Click the citation number. The original passage opens in the source panel.", example: "Read the full sentence and the one before and after it." },
        { title: 'Compare word for word', text: "Read the exact words and ask three questions: <b>Does the source say this exactly?</b> <b>Did the summary add certainty or strength the source does not claim?</b> <b>Did it drop a condition, a limit or a qualifier?</b>", example: "If any answer is yes, rewrite the claim to match the source." }
      ] }
    ] },
    { title: 'What the click catches', blocks: [
      { t: 'tabs', title: 'Three examples from different fields', tabs: [
        { label: 'Education', html: "<p><b>NotebookLM says:</b> \"The study shows the reading programme raised test scores by 18%.\"</p><p><b>The source says:</b> \"In a pilot with 120 Grade 6 pupils in two private schools, the programme group scored 18% higher on the end-of-term test than the comparison group. Scores were not measured after the summer break.\"</p><p><b>What was lost:</b> a small pilot, private schools only, one test, and no evidence the gain lasted. Cited as \"raised test scores by 18%\", the claim is overstated.</p>" },
        { label: 'Health', html: "<p><b>NotebookLM says:</b> \"Screen use before bed reduces sleep by an hour.\"</p><p><b>The source says:</b> \"Adolescents who reported more than two hours of screen use after 9 pm also reported, on average, 52 minutes less sleep. The design does not allow causal conclusions.\"</p><p><b>What was lost:</b> self-reported data, an association not a cause, and 52 minutes rounded up to an hour.</p>" },
        { label: 'Engineering', html: "<p><b>NotebookLM says:</b> \"The algorithm achieves 98.5% efficiency in solar systems.\"</p><p><b>The source says:</b> \"Under standard test conditions (1000 W/m², 25 °C), the proposed algorithm achieved a peak tracking efficiency of 98.5% in simulation.\"</p><p><b>What was lost:</b> the test conditions, the word peak, and the fact that it is simulation, not field data.</p>" }
      ] },
      { t: 'html', html: "<p>In each case a reviewer could challenge the short version. The click turns \"NotebookLM said so\" into \"I checked, and the paper says this under these conditions.\"</p>" },
      { t: 'classify', id: 'ar1p4-audit', title: 'Audit the summary', prompt: 'Compare the summary with the source. What happened?', categories: ['Exact', 'Stronger than the source', 'Missing a qualifier'], items: [
        { text: 'Source: "Sales rose 12% in the six stores that ran the trial." Summary: "Sales rose 12% in the trial stores."', answer: 0, why: 'Same claim, same scope.' },
        { text: 'Source: "Results suggest a possible link." Summary: "The study proves a link."', answer: 1, why: '"Suggest a possible" became "proves". Certainty was added.' },
        { text: 'Source: "Among women aged 25 to 40, uptake doubled." Summary: "Uptake doubled."', answer: 2, why: 'The population condition was dropped.' },
        { text: 'Source: "In two of five villages, income rose." Summary: "Income rose in the villages studied."', answer: 1, why: 'Two of five became all of them.' },
        { text: 'Source: "In laboratory tests at 20 °C, the sensor error was under 3%." Summary: "The sensor error was under 3%."', answer: 2, why: 'The lab setting and temperature were dropped.' }
      ] }
    ] },
    { title: 'Hands-on activity 3: audit one answer', blocks: [
      { t: 'checklist', id: 'ar1p4-act', title: 'Do this in your notebook', items: [
        'Ask NotebookLM for one specific numerical or factual claim from your sources.',
        'Click the citation and read the original passage.',
        'Mark the answer as exact, stronger than the source, or missing a qualifier.',
        'If it is not exact, write the corrected sentence you could safely put in a paper.'] },
      { t: 'notepad', id: 'ar1p4-fix', title: 'My corrected sentence', text: 'NotebookLM said:\nThe source says:\nVerdict (exact / stronger / missing a qualifier):\nSentence I can safely use:' },
      { t: 'callout', kind: 'warn', title: 'Make it a habit', html: "<p>Click the citation before any claim from NotebookLM goes into a manuscript, a grant proposal, a thesis or a report.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'quiz', id: 'ar1p4-quiz', title: 'Lesson 4 quiz', questions: [
        { q: 'A citation number after a NotebookLM claim proves that:', options: ['The claim is true', 'The claim traces to a passage in your source', 'The paper is peer reviewed', 'The summary is exact'], answer: 1, why: 'It points to a passage. You still have to read it.' },
        { q: 'Which is NOT one of the three questions in the comparison step?', options: ['Does the source say this exactly?', 'Did the summary add certainty?', 'Did it drop a condition or qualifier?', 'Is the journal highly ranked?'], answer: 3, why: 'Journal ranking is a different check.' },
        { q: '"Results suggest" becoming "the study proves" is an example of:', options: ['An exact summary', 'Added certainty', 'A dropped qualifier', 'A wrong citation'], answer: 1, why: 'The strength of the claim was raised.' },
        { q: 'When should you click a citation?', options: ['Only for numbers', 'Only when the claim surprises you', 'Before any claim goes into your writing', 'Never, the citation is enough'], answer: 2, why: 'Make it a habit for every claim you use.' }
      ] }
    ] }
  ]
});
