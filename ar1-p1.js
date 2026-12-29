LMS.lesson('ar1', {
  id: 'p1', minutes: 35,
  title: 'Two kinds of AI tool, and the rules for using them in research',
  intro: "This program uses two kinds of AI tool, and they behave very differently. Learn which one answers from your sources and which one answers from memory, the rules for using either in research, and how to collect the sources you will work with for the rest of the program.",
  sections: [
    { title: 'Two tools, two jobs', blocks: [
      { t: 'html', html: "<p>Whatever your field, you will use two kinds of tool in this program:</p>" + LMS.tbl(['', 'NotebookLM', 'LLMs (Claude, ChatGPT, Gemini)'], [
        ['<b>Answers from</b>', 'Only the sources you upload', 'Patterns learned in training, plus anything you paste in'],
        ['<b>Citations</b>', 'Numbered citations that open the exact passage in your source', 'None by default. References it offers may be wrong or invented'],
        ['<b>Best for</b>', 'Literature work: comparing papers, finding gaps, pulling evidence', 'Drafting, framing questions, structuring arguments, choosing methods, interpreting results'],
        ['<b>Main risk</b>', 'Summarising a passage more strongly than the source says it', 'Stating wrong facts, numbers or references with full confidence'],
        ['<b>Your check</b>', 'Click the citation and read the passage (Lesson 4)', 'Verify every specific claim, number and reference yourself']]) +
        "<p>Neither tool replaces your reading or your judgement. Used together, they shorten the slow parts of research and leave the thinking to you.</p>" },
      { t: 'classify', id: 'ar1p1-tool', title: 'Which tool fits the job?', prompt: 'Which tool would you start with?', categories: ['NotebookLM', 'An LLM'], items: [
        { text: 'Find which of your 15 uploaded papers contradict each other.', answer: 0, why: 'This needs answers grounded in your own sources, with citations.' },
        { text: 'Turn three rough bullet points into a formal paragraph.', answer: 1, why: 'Drafting language is what LLMs do well. You supply the facts.' },
        { text: 'List the research methods used across the papers in your notebook.', answer: 0, why: 'The answer must come from those papers, not from general knowledge.' },
        { text: 'Suggest three ways to frame your topic as a research question.', answer: 1, why: 'Framing and brainstorming draw on general knowledge.' },
        { text: 'Quote what your sources say about a finding a reviewer questioned.', answer: 0, why: 'You need exact passages you can cite.' }
      ] }
    ] },
    { title: 'Using AI in research responsibly', blocks: [
      { t: 'html', html: LMS.ul([
        "<b>Check the policy first.</b> Read the AI policy of the journal, conference, university or funder before you submit. Most publishers expect you to disclose AI assistance, and none accept an AI tool as an author.",
        "<b>You own every claim.</b> You remain responsible for every sentence, number and reference in your work, whoever or whatever drafted it.",
        "<b>Protect what is not yours to share.</b> Do not paste unpublished data, a manuscript under review, participant data or confidential student work into a public tool unless your institution permits it.",
        "<b>Read before you cite.</b> Never include a citation you have not opened and read yourself."]) },
      { t: 'callout', kind: 'warn', title: 'The invented reference problem', html: "<p>An LLM can produce a reference with real-sounding authors, a plausible journal and a page range, for a paper that does not exist. It is not lying on purpose: it predicts what a reference usually looks like. Search for every reference it gives you in Google Scholar or your library before you use it.</p>" }
    ] },
    { title: 'Collect your sources', blocks: [
      { t: 'html', html: "<p>Open NotebookLM at <b>notebooklm.google.com</b> and sign in with a Google account. Then gather 5 to 15 sources on <b>one</b> topic, so the comparison habits in this module have something to compare.</p><h4>Option A: download papers (recommended)</h4>" + LMS.tbl(['Source', 'Good for', 'How to get the PDF'], [
        ['<b>Google Scholar</b> (scholar.google.com)', 'Every field', 'Search the topic and use the PDF link on the right of a result'],
        ['<b>ResearchGate</b> (researchgate.net)', 'Every field', 'Many authors upload their own papers'],
        ['<b>DOAJ</b> (doaj.org)', 'Every field', 'A directory of open access journals'],
        ['<b>PubMed Central</b>', 'Medicine, health, life sciences', 'Free full texts'],
        ['<b>SSRN</b> and <b>ERIC</b>', 'Economics, law, management (SSRN); education (ERIC)', 'Working papers and many free full texts'],
        ['<b>arXiv</b>', 'Physics, maths, computer science, statistics', 'Free preprints'],
        ['<b>IEEE Xplore</b>', 'Engineering and computing', 'Filter results by Open Access'],
        ['<b>Shodhganga</b>', 'Indian PhD theses in every subject', 'Full theses, useful for literature chapters']]) +
        "<h4>Option B: upload what you already have</h4>" + LMS.ul(["Your own published papers or a thesis chapter.", "A textbook chapter you teach, saved as PDF.", "A project report from a scholar you guide, with their permission.", "Notes and references from a course or a funded project."]) },
      { t: 'tabs', title: 'No topic yet? Pick a starter topic', tabs: [
        { label: 'Health', html: LMS.ul(['Screen time and sleep in adolescents', 'Community health workers and maternal care', 'Telemedicine adoption in rural areas']) },
        { label: 'Education', html: LMS.ul(['Flipped classrooms in undergraduate courses', 'Mother tongue instruction in early grades', 'AI tutors and student learning']) },
        { label: 'Business', html: LMS.ul(['Remote work and employee productivity', 'Influencer marketing and purchase intention', 'UPI adoption among small merchants']) },
        { label: 'Social science', html: LMS.ul(['Microfinance and household income', 'Social media use and political participation', 'Urban migration and informal work']) },
        { label: 'Humanities', html: LMS.ul(['Partition memory in oral histories', 'Translation of regional literature into English', 'Digital archives and heritage access']) },
        { label: 'Engineering and science', html: LMS.ul(['Renewable energy integration in microgrids', 'Machine learning for crop disease detection', 'Low-cost air quality sensors']) }
      ] },
      { t: 'checklist', id: 'ar1p1-setup', title: 'Set up your notebook', items: [
        'Open NotebookLM and create a new notebook named after your topic.',
        'Upload 5 to 15 sources on one topic. More papers give the comparison habits more to work with.',
        'Check that each upload shows its title in the source list. A scanned PDF with no text layer may not read well.',
        'Write your topic in one line at the top of your research log.'] }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'Why is NotebookLM less likely than a general LLM to invent facts?', a: "<p>It answers only from the sources you upload and cites the passage behind each claim. A general LLM answers from patterns in its training and has nothing to point back to.</p>" },
        { q: 'An LLM gives you five references for your literature review. What do you do?', a: "<p>Search for each one yourself. Use only those you can find, open and read. Some may not exist, and some may exist but not say what the LLM claims.</p>" },
        { q: 'Can you paste a manuscript you are reviewing for a journal into a public AI tool?', a: "<p>No. It is confidential. Most journals forbid it in their reviewer guidelines. The same goes for unpublished data and participant data unless your institution permits it.</p>" }
      ] },
      { t: 'quiz', id: 'ar1p1-quiz', title: 'Lesson 1 quiz', questions: [
        { q: 'NotebookLM answers questions from:', options: ['The whole internet', 'Only the sources you upload', 'Its training data only', 'Google Scholar'], answer: 1, why: 'It is grounded in your sources, which is why its citations matter.' },
        { q: 'Which task suits an LLM better than NotebookLM?', options: ['Finding contradictions between your papers', 'Listing the methods in your papers', 'Rewriting rough notes as a formal paragraph', 'Quoting a passage for a reviewer'], answer: 2, why: 'Drafting language is the LLM strength. Source work belongs to NotebookLM.' },
        { q: 'Can an AI tool be listed as an author on a paper?', options: ['Yes, if it wrote most of it', 'Yes, with the editor\'s permission', 'No, publishers do not accept AI tools as authors', 'Only in open access journals'], answer: 2, why: 'Disclose the help in the way the journal asks. Authorship stays with people.' },
        { q: 'Which is the safest habit with references an LLM suggests?', options: ['Use them if they look complete', 'Use them if the journal sounds real', 'Open and read each one before citing it', 'Cite them with a note that AI found them'], answer: 2, why: 'Never cite what you have not opened and read.' }
      ] }
    ] }
  ]
});
