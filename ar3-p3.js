LMS.lesson('ar3', {
  id: 'p3', minutes: 35,
  title: 'Draft the Discussion, Conclusion and Abstract',
  intro: "The Discussion is where your findings meet the literature. Use NotebookLM to find the papers that support or contradict you, then an LLM to draft the section. Finish with a short Conclusion and, last of all, a structured Abstract.",
  sections: [
    { title: 'Writing the Discussion', blocks: [
      { t: 'notepad', id: 'ar3p3-nlm', rows: 3, title: 'NotebookLM prompt: supporting and opposing literature', text: "My key finding is [state your finding].\nWhich papers in this notebook support or contradict this finding?\nQuote the relevant lines with citations." },
      { t: 'notepad', id: 'ar3p3-disc', rows: 10, title: 'LLM prompt: Discussion', text: "My key findings are: [paste your findings].\nHere are summaries of related papers that found similar or\ndifferent results: [paste NotebookLM output].\nWrite a Discussion section that interprets each finding,\ncompares it with existing literature,\nexplains any contradictions,\nstates 3 limitations of my study,\nand suggests 3 directions for future research.\n500 words. Formal academic tone for a journal in [your field]." },
      { t: 'callout', kind: 'warn', title: 'Click the quotes', html: "<p>Before a quoted line from NotebookLM goes into your Discussion, click its citation and confirm the wording and the conditions (Module 1, Lesson 4).</p>" }
    ] },
    { title: 'Writing the Conclusion', blocks: [
      { t: 'notepad', id: 'ar3p3-concl', rows: 7, title: 'LLM prompt: Conclusion', text: "Based on my research on [your topic], write a Conclusion section\nof 150 words that summarises the 3 key findings,\nanswers the original research question directly,\nstates the practical implication for [practitioners, policy makers,\nteachers, firms or engineers in your field],\nand ends with a forward-looking statement about future work." }
    ] },
    { title: 'Writing the Abstract (last)', blocks: [
      { t: 'notepad', id: 'ar3p3-abs', rows: 7, title: 'LLM prompt: structured abstract', text: "Write a structured abstract for my research paper with these\nfive sections: Background, Objective, Methods, Results,\nand Conclusion.\nTotal word limit: 250 words.\nKey details of my study are:\n[paste a short summary of your study here]." },
      { t: 'html', html: "<p>Write the abstract last, once the findings and conclusion are settled. An abstract written first describes the paper you planned, not the one you wrote. Check your journal's word limit and whether it wants a structured or a single-paragraph abstract.</p>" },
      { t: 'stepper', title: 'Order of drafting that saves rewrites', steps: [
        { title: 'Methods and Results', text: 'Start with what you did and found. These are the most fixed.' },
        { title: 'Discussion', text: 'Interpret the results against the literature.' },
        { title: 'Introduction', text: 'Now you know exactly which gap your results fill.' },
        { title: 'Conclusion', text: 'Answer the question in a few lines.' },
        { title: 'Abstract and title', text: 'Summarise the finished paper.' }
      ] }
    ] },
    { title: 'Your turn', blocks: [
      { t: 'checklist', id: 'ar3p3-act', title: 'Do this', items: [
        'Choose one section of a paper you are writing or planning.',
        'Draft it with the matching prompt from Lessons 1 to 3.',
        'Run the critic, quality-check or anticipation prompt that goes with it.',
        'Edit the result by hand until every number and citation in it is one you have checked.'] },
      { t: 'quiz', id: 'ar3p3-quiz', title: 'Lesson 3 quiz', questions: [
        { q: 'Why write the abstract last?', options: ['It is the shortest', 'The findings and conclusion must be settled first', 'Journals require it', 'LLMs write it better at the end'], answer: 1, why: 'It summarises the finished paper.' },
        { q: 'How many limitations does the Discussion prompt ask for?', type: 'num', answer: 3, why: 'Three limitations and three future directions.' },
        { q: 'Which tool finds papers that support or contradict your finding?', options: ['NotebookLM', 'An LLM from memory', 'A word processor', 'A reference manager'], answer: 0, why: 'It quotes from your own sources with citations.' },
        { q: 'The Conclusion should:', options: ['Introduce new data', 'Answer the research question directly', 'Repeat the method', 'List all references'], answer: 1, why: 'It closes the loop the Introduction opened.' }
      ] }
    ] }
  ]
});
