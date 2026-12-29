LMS.lesson('ar3', {
  id: 'p6', minutes: 30,
  title: 'Quick reference, the golden rule and the final checklist',
  intro: "Keep this lesson open while you work on your own research. It shows which tool to use at every step, the one rule that keeps AI-assisted research honest, and the checklist to run before you submit anything.",
  sections: [
    { title: 'Which tool at each step', blocks: [
      { t: 'filterTable', title: 'Quick reference', help: 'Type a step or a tool, for example "gap", "abstract" or "NotebookLM".', headers: ['Phase', 'Step', 'Tool and use'], rows: [
        ['1. Identify', 'Domain selection', 'LLM: a landscape of open problems in your field'],
        ['1. Identify', 'Preliminary scan', 'NotebookLM: overview from your papers. LLM: structured overview from training'],
        ['1. Identify', 'Gap identification', 'NotebookLM: upload 10 to 15 papers and run the gap, contradiction and conclusions prompts'],
        ['1. Identify', 'Conclusions extraction', 'NotebookLM: list all conclusions and read them together'],
        ['2. Design', 'Research question', 'LLM: PICO framing. NotebookLM: check whether it has been studied'],
        ['2. Design', 'Objectives and hypotheses', 'LLM: draft in academic language for your field'],
        ['2. Design', 'Methodology', 'LLM: compare approaches. NotebookLM: what similar studies used'],
        ['2. Design', 'Sampling', 'LLM: recommend size and selection, then check with a reference or statistician'],
        ['3. Conduct', 'Literature review', 'NotebookLM: matrix and thematic notes. LLM: write the section'],
        ['3. Conduct', 'Data collection', 'LLM: design the plan and sheet. NotebookLM: instruments others used'],
        ['3. Conduct', 'Data analysis', 'LLM: choose methods, run and explain. Second tool: check the numbers'],
        ['4. Write', 'Introduction', 'LLM: draft, then the critic prompt'],
        ['4. Write', 'Literature review', 'NotebookLM notes first, LLM to write, LLM quality check after'],
        ['4. Write', 'Methodology', 'LLM: draft, then the anticipation prompt'],
        ['4. Write', 'Results', 'LLM: report only, do not interpret'],
        ['4. Write', 'Discussion', 'NotebookLM: supporting literature. LLM: full section'],
        ['4. Write', 'Conclusion and abstract', 'LLM, abstract last'],
        ['5. Publish', 'Journal selection', 'LLM: list and strategy, then verify on the journal site and official lists'],
        ['5. Publish', 'Peer review response', 'LLM: draft the response. NotebookLM: find supporting evidence'],
        ['5. Publish', 'Pre-submission', 'LLM: anticipate reviewer comments']] }
    ] },
    { title: 'The golden rule', blocks: [
      { t: 'html', html: "<p><b>NotebookLM</b> works only from the sources you upload, and every answer is cited back to them. That makes it far less likely than a general LLM to invent facts, but it can still summarise a passage too strongly, so click the citation before you rely on a claim. Use NotebookLM for all literature and source-based work.</p><p><b>LLMs</b> such as Claude, ChatGPT and Gemini work from their training. They are excellent for drafting language, structuring arguments and interpreting results. They can also produce wrong facts, wrong numbers and references that do not exist. Verify every specific claim, number and citation an LLM gives you before it goes into a paper.</p><p>Used together, the two tools can shorten a long research and writing process a great deal, without taking away your critical thinking and your judgement as a researcher.</p>" }
    ] },
    { title: 'Verification checklist before you submit', blocks: [
      { t: 'checklist', id: 'ar3p6-verify', title: 'Tick each one for your paper', items: [
        'Every citation in the manuscript has been opened and read by me.',
        'Every number traces to a source paper, my own data or my own calculation.',
        'Journal details such as indexing, fees and impact factor are confirmed on the journal\'s website and in the official lists.',
        'The AI-use disclosure the journal requires is included.',
        'No confidential, unpublished or participant data went into a public tool without permission.',
        'The final text is in my own voice and I can defend every sentence.'] }
    ] },
    { title: 'Program review', blocks: [
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'In one sentence each, what is NotebookLM for and what is an LLM for?', a: "<p>NotebookLM: working with the sources you uploaded, with citations you can check. LLM: drafting, framing and interpreting, with every specific fact verified by you.</p>" },
        { q: 'Name the three prompts that improve a drafted section.', a: "<p>The critic prompt (weakest sentence), the quality check (claims without support) and the anticipation prompt (likely reviewer criticism).</p>" },
        { q: 'What are the three kinds of research gap?', a: "<p>Something not yet studied, a contradiction between studies, and a method from another field not yet applied.</p>" }
      ] },
      { t: 'quiz', id: 'ar3p6-quiz', title: 'Final quiz', questions: [
        { q: 'Which step comes first in the research process taught here?', options: ['Write the abstract', 'Find the gap', 'Map the territory', 'Choose a journal'], answer: 2, why: 'Territory, then gap, then question.' },
        { q: 'A NotebookLM answer says "the policy doubled enrolment". The source says "in two pilot districts". This is:', options: ['Exact', 'Missing a qualifier', 'An invented reference', 'Interpretation'], answer: 1, why: 'The condition was dropped.' },
        { q: 'Which belongs in the Results section?', options: ['Why the effect happened', 'Comparison with earlier studies', 'The numbers you found', 'Future research'], answer: 2, why: 'Report only.' },
        { q: 'Which list confirms Web of Science indexing?', options: ['DOAJ', 'Master Journal List', 'Google Scholar', 'ResearchGate'], answer: 1, why: 'Clarivate publishes the Master Journal List.' },
        { q: 'Who is responsible for every claim in an AI-assisted paper?', options: ['The AI tool', 'The journal', 'The authors', 'The reviewers'], answer: 2, why: 'Authorship means responsibility.' },
        { q: 'The golden rule says LLM output must be:', options: ['Cited as an author', 'Verified before it goes into a paper', 'Avoided completely', 'Used only for abstracts'], answer: 1, why: 'Use it, then check it.' }
      ] }
    ] }
  ]
});
