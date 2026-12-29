LMS.lesson('ar3', {
  id: 'p1', minutes: 40,
  title: 'Draft the Introduction and the Literature Review',
  intro: "Most research papers follow the IMRaD structure. An LLM can draft each section from your notes. The part that makes it good is what comes next: the critic and quality-check prompts, and your own editing until every claim is one you have checked.",
  sections: [
    { title: 'The IMRaD structure', blocks: [
      { t: 'html', html: LMS.tbl(['Section', 'Answers', 'Usual length'], [
        ['<b>Introduction</b> (with the literature review, or followed by it)', 'Why does this matter, what is known, what is missing, what will you do?', '10 to 20%'],
        ['<b>Methods</b>', 'What exactly did you do, so someone could repeat it?', '15 to 25%'],
        ['<b>Results</b>', 'What did you find? Only the findings', '20 to 30%'],
        ['<b>Discussion</b> (and Conclusion)', 'What does it mean, how does it fit, what are the limits?', '20 to 30%']]) +
        "<p>Humanities papers often use an argument-led structure instead of IMRaD. The prompts in this module still work: change the section names to match your field's conventions and your target journal's guide for authors.</p>" },
      { t: 'callout', kind: 'warn', title: 'The rule for every section', html: "<p>Always edit and verify the output before you use it. The LLM writes fluent text. Only you know whether it is true.</p>" }
    ] },
    { title: 'Writing the Introduction', blocks: [
      { t: 'notepad', id: 'ar3p1-intro', rows: 10, title: 'LLM prompt: Introduction', text: "Write an Introduction section for a research paper on this topic:\n[paste your paper title].\nInclude: the global context of the problem in 2 paragraphs,\nnarrowing to the Indian context of [your field] in 1 paragraph,\na statement of the research gap in 1 paragraph,\nand the research objectives as the closing paragraph.\nWord limit: 500 words.\nUse [APA / IEEE / Harvard / Chicago] citation placeholders where needed.\nFormal academic tone." },
      { t: 'notepad', id: 'ar3p1-critic', rows: 3, title: 'The critic prompt (use after every section)', text: "Read what you just wrote.\nWhat is the weakest sentence in this section and why?\nRewrite that sentence to be stronger and more specific." },
      { t: 'callout', kind: 'tip', title: 'Fill the placeholders yourself', html: "<p>The draft will contain placeholders like [1] or (Author, Year). Fill each one with a paper you have read that says exactly that. If you cannot find one, cut or soften the claim.</p>" }
    ] },
    { title: 'Writing the Literature Review', blocks: [
      { t: 'stepper', title: 'NotebookLM first, then the LLM, then the check', steps: [
        { title: 'Notes from NotebookLM', text: "Get thematic notes grounded in your sources, with a citation on every claim.", example: "Use the first prompt below in your notebook." },
        { title: 'Polish with the LLM', text: "Paste the notes into the LLM and ask for a formal review that keeps the themes.", example: "Use the second prompt below." },
        { title: 'Quality check', text: "Ask the LLM where the review makes claims without enough support, the way a reviewer would.", example: "Use the third prompt, then go back to NotebookLM for the missing evidence." }
      ] },
      { t: 'notepad', id: 'ar3p1-lrnotes', rows: 7, title: 'NotebookLM prompt: thematic notes', text: "Summarise the key findings from all uploaded papers organised\nunder these themes: problem background and motivation,\nexisting approaches and their limitations,\nrecent advances in the past 3 to 5 years,\nand open research questions.\nCite every claim with the source paper." },
      { t: 'notepad', id: 'ar3p1-lrpolish', rows: 7, title: 'LLM prompt: polish into a review', text: "Here are my thematic notes from NotebookLM.\nConvert them into a formal academic literature review section.\nMaintain the thematic structure.\nDo not use first person.\n600 to 800 words.\n[Paste your NotebookLM notes below this line]\n" },
      { t: 'notepad', id: 'ar3p1-lrcheck', rows: 3, title: 'LLM prompt: quality check', text: "In this literature review, which claim am I making\nwithout sufficient citation support?\nWhere would a reviewer at a journal in [your field] ask me to add more evidence?" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'quiz', id: 'ar3p1-quiz', title: 'Lesson 1 quiz', questions: [
        { q: 'IMRaD stands for:', options: ['Introduction, Methods, Results and Discussion', 'Ideas, Models, Research and Data', 'Introduction, Materials, Review and Data', 'Issue, Method, Result, Debate'], answer: 0, why: 'The standard structure of empirical papers.' },
        { q: 'When should you run the critic prompt?', options: ['Only on the abstract', 'After every section', 'Only if a reviewer complains', 'Never'], answer: 1, why: 'It finds the weakest sentence each time.' },
        { q: 'For the literature review, which tool comes first?', options: ['The LLM', 'NotebookLM', 'A plagiarism checker', 'Google Translate'], answer: 1, why: 'Grounded notes first, polish second.' },
        { q: 'You cannot find a paper to fill a citation placeholder. You:', options: ['Leave the placeholder', 'Ask the LLM for one', 'Cut or soften the claim', 'Cite a textbook'], answer: 2, why: 'An unsupported claim should not stay.' }
      ] }
    ] }
  ]
});
