LMS.lesson('ar2', {
  id: 'p2', minutes: 40,
  title: 'Find the research gap',
  intro: "This is the most important step. A research gap is what your study adds that the field does not yet have. Learn the three kinds of gap, the phrases that reveal them, and the sequence of prompts that pulls them out of 10 to 15 papers.",
  sections: [
    { title: 'Three kinds of gap', blocks: [
      { t: 'html', html: LMS.tbl(['Kind', 'What it looks like', 'Example'], [
        ['<b>Not yet studied</b>', 'A population, place, period or outcome nobody has examined', 'Hybrid work studied in large IT firms, but not in mid-sized ones'],
        ['<b>Contradiction</b>', 'Studies of the same thing reach different results', 'Two studies of a reading programme find a gain, one finds none'],
        ['<b>Method from another field</b>', 'An approach that works elsewhere has not been tried here', 'Text mining, used in marketing, not yet applied to student feedback in your subject']]) +
        "<p>Look for these phrases in the <b>conclusion</b> sections of the papers you read:</p>" + LMS.ul(['"Future research should explore..."', '"This study was limited to..."', '"No study has examined..."', '"Further investigation is needed into..."']) },
      { t: 'classify', id: 'ar2p2-kind', title: 'What kind of gap is this?', prompt: 'Which kind of gap does this sentence point to?', categories: ['Not yet studied', 'Contradiction', 'Method from another field'], items: [
        { text: '"This study was limited to urban schools in Maharashtra."', answer: 0, why: 'Rural schools and other states are unstudied.' },
        { text: '"Our results differ from Kumar (2020), who found no effect."', answer: 1, why: 'Two studies disagree on the same question.' },
        { text: '"Network analysis, common in sociology, has not been applied to supply chains of small textile units."', answer: 2, why: 'A method borrowed from another field.' },
        { text: '"No study has examined the effect on workers over 50."', answer: 0, why: 'A group nobody has examined.' },
        { text: '"Field trials report lower savings than the simulations predicted."', answer: 1, why: 'Different results from different approaches to the same thing.' }
      ] }
    ] },
    { title: 'Step 3: the gap-finding sequence', blocks: [
      { t: 'html', html: "<p>Upload 10 to 15 papers on your topic to NotebookLM, then run the three prompts below in order.</p>" },
      { t: 'notepad', id: 'ar2p2-gap', rows: 5, title: 'NotebookLM prompt 1: gap finder', text: "Based on all the uploaded papers, identify 5 specific research gaps.\nFor each gap state: what has been studied, what is missing,\nwhich disciplines could collaborate to address this gap,\nand what kind of study design would fill it." },
      { t: 'notepad', id: 'ar2p2-contra', rows: 5, title: 'NotebookLM prompt 2: contradiction finder', text: "Do any of these papers contradict each other in their findings?\nIf yes, what are those contradictions and what might explain them?\nFocus on substantive contradictions: different results for the same\nmethod or different conclusions from similar studies." },
      { t: 'notepad', id: 'ar2p2-concl', rows: 4, title: 'NotebookLM prompt 3: all conclusions', text: "List the conclusion of all the research papers separately.\nFor each paper write the title, the year, and the key conclusion\nin two to three sentences." },
      { t: 'callout', kind: 'tip', title: 'The prompt most people never use', html: "<p>Prompt 3 is the one most people skip. Abstracts tell you what a paper studied. Conclusions tell you what the field actually knows and what it still does not know. Reading all of them together gives a different picture of the literature.</p>" },
      { t: 'notepad', id: 'ar2p2-llm', rows: 6, title: 'LLM prompt: from conclusions to questions', help: 'Paste the conclusion paragraphs (or the NotebookLM list from prompt 3) under the last line.', text: "Here are the conclusion sections of 5 research papers on [your topic].\nIdentify common phrases that indicate research gaps and\nsummarise them into 3 actionable research questions I could pursue.\n[Paste the conclusion paragraphs below this line]\n" }
    ] },
    { title: 'Your turn', blocks: [
      { t: 'checklist', id: 'ar2p2-act', title: 'Do this', items: [
        'Run the three NotebookLM prompts in order on your notebook.',
        'Run the LLM prompt on the conclusions.',
        'Click the citations behind the gap you like best and confirm the papers say what NotebookLM claims.',
        'Write down the one gap you would pursue and the sentence from a paper that supports it.'] },
      { t: 'notepad', id: 'ar2p2-mine', title: 'My research gap', text: 'The gap I will pursue:\nKind of gap (not studied / contradiction / method from another field):\nSupporting sentence from a paper (with author and year):' },
      { t: 'quiz', id: 'ar2p2-quiz', title: 'Lesson 2 quiz', questions: [
        { q: 'Which section of a paper is best for spotting gaps?', options: ['Title', 'Abstract', 'Conclusion', 'References'], answer: 2, why: 'Authors state limits and future work in the conclusion.' },
        { q: '"Our results differ from earlier work" signals:', options: ['An unstudied area', 'A contradiction', 'A borrowed method', 'No gap'], answer: 1, why: 'Disagreement between studies is a gap to explain.' },
        { q: 'Why read all conclusions together?', options: ['They are shorter', 'They show what the field knows and does not know', 'Journals require it', 'They contain the methods'], answer: 1, why: 'Together they reveal the state of knowledge.' },
        { q: 'How many papers does the gap finder step suggest uploading?', options: ['1 to 2', '3 to 5', '10 to 15', '100 or more'], answer: 2, why: 'Enough to compare, few enough to read the key ones.' }
      ] }
    ] }
  ]
});
