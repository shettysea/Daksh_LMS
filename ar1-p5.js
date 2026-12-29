LMS.lesson('ar1', {
  id: 'p5', minutes: 30,
  title: 'Structure your literature review',
  intro: "The hardest part of a literature review is deciding how to organise what you have read. Learn the difference between a list of authors and a review organised by theme, and how NotebookLM can propose that structure from your own sources and tell you where your reading is thin.",
  sections: [
    { title: 'Author by author versus theme by theme', blocks: [
      { t: 'html', html: LMS.tbl(['Organised by', 'Reads like', 'Example sentence'], [
        ['<b>Author</b> (beginner)', 'A list of summaries', '"Sharma (2021) studied... Then Rao (2022) studied... Then Lee (2023) found..."'],
        ['<b>Theme, argument or debate</b> (strong)', 'An argument that leads to your study', '"Three studies link the effect to cost, but two of them rely on self-reports (Sharma, 2021; Lee, 2023), while the only field experiment finds no effect (Rao, 2022)."']]) +
        "<p>NotebookLM can propose a thematic structure from your sources, so you start from a skeleton instead of a blank page.</p>" }
    ] },
    { title: 'The structure generator and the gap follow-up', blocks: [
      { t: 'notepad', id: 'ar1p5-struct', rows: 8, title: 'Prompt: literature review structure', help: 'Replace the bracket with your topic, then copy it into NotebookLM.', text: "I am writing a literature review on [your topic].\nBased only on the uploaded papers, suggest a structure with 4 to 5\nthematic sections.\nFor each section give a heading, one sentence on what the section\nargues, and the papers that belong in it.\nIdentify which section is best supported by evidence and which\nis weakest." },
      { t: 'notepad', id: 'ar1p5-follow', rows: 4, title: 'Follow-up: what is missing', help: 'Run this right after the structure prompt. It is the question every serious reviewer would ask.', text: "For the weakest-supported section, what specific evidence\nis missing, and what kind of paper would I need to find\nto fill that gap?" },
      { t: 'callout', kind: 'tip', title: 'Why the follow-up matters', html: "<p>The second prompt turns a summary into a search plan. It tells you where your reading is thin before you start writing, which is when fixing it is cheapest. Example: a review on UPI adoption by small merchants may have strong sections on convenience and trust, but a weak one on rural merchants, because only one paper sampled outside cities. Now you know what to search for.</p>" }
    ] },
    { title: 'Hands-on activity 4: build your skeleton', blocks: [
      { t: 'checklist', id: 'ar1p5-act', title: 'Do this in your notebook', items: [
        'Run the structure prompt with your topic.',
        'Compare the proposed sections with the structure you would have chosen. Keep what is better and change what does not fit your argument.',
        'Run the follow-up prompt and write down the one type of paper you now need to find.'] },
      { t: 'notepad', id: 'ar1p5-skel', title: 'My review skeleton', text: 'Section 1:\nSection 2:\nSection 3:\nSection 4:\nWeakest section:\nPaper I need to find:' }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'quiz', id: 'ar1p5-quiz', title: 'Lesson 5 quiz', questions: [
        { q: 'A strong literature review is organised by:', options: ['Author', 'Year only', 'Theme, argument or debate', 'Journal'], answer: 2, why: 'Organising by theme builds an argument. Organising by author builds a list.' },
        { q: 'The follow-up prompt turns the structure into:', options: ['A conclusion', 'A search plan for missing evidence', 'An abstract', 'A reference list'], answer: 1, why: 'It names the kind of paper you still need.' },
        { q: 'When is a thin section cheapest to fix?', options: ['After peer review', 'Before you start writing', 'After the abstract', 'During proofreading'], answer: 1, why: 'Finding the gap early saves a rewrite later.' }
      ] }
    ] }
  ]
});
