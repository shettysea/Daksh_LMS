LMS.lesson('ar2', {
  id: 'p1', minutes: 35,
  title: 'Map your research territory',
  intro: "Before you form a research question, find out which problems exist in your field and what has already been studied. An LLM gives you a broad map quickly. NotebookLM tells you what your own papers actually establish. Use both, and trust neither alone.",
  sections: [
    { title: 'The road ahead', blocks: [
      { t: 'html', html: "<p>Module 2 takes one topic from a broad interest to a study design. Pick a real topic from your own research or teaching. By the end of this module you will have:</p>" + LMS.ul(["A research question grounded in real literature.", "Objectives, hypotheses and a methodology choice.", "A sampling plan.", "A literature matrix and the raw material for a literature review.", "A data collection sheet and an analysis plan."]) },
      { t: 'tabs', title: 'No topic yet? Use an anchor topic', tabs: [
        { label: 'Health', html: "<p>The effect of community health worker home visits on childhood vaccination completion in rural districts.</p>" },
        { label: 'Education', html: "<p>The effect of a flipped classroom on first-year students' performance and attendance in an introductory statistics course.</p>" },
        { label: 'Business', html: "<p>How hybrid work arrangements affect productivity and attrition in mid-sized IT services firms.</p>" },
        { label: 'Social science', html: "<p>Whether microfinance group membership changes women's say in household spending decisions.</p>" },
        { label: 'Humanities', html: "<p>How English translations of regional-language novels have changed the representation of caste since 2000.</p>" },
        { label: 'Engineering', html: "<p>The impact of power quality disturbances on the efficiency and lifespan of induction motors in industrial settings.</p>" }
      ] }
    ] },
    { title: 'Step 1: choose a broad domain (LLM)', blocks: [
      { t: 'notepad', id: 'ar2p1-landscape', rows: 7, title: 'Prompt: landscape of open problems', help: 'Fill in your role and field, then copy it into Claude, ChatGPT or Gemini.', text: "I am a [faculty member / PhD scholar / postgraduate student / analyst]\nin [your field] in India.\nList 10 current research problems in [your field] that\nare under-explored or have not been fully solved.\nFor each problem, suggest one adjacent field that could collaborate\nto solve it." },
      { t: 'html', html: "<p>Read the ten problems and circle the one that connects most directly to your own work, or to a scholar you guide. The adjacent field matters: many of the best gaps sit where two fields meet, such as public health and behavioural economics, or education and data science.</p>" }
    ] },
    { title: 'Step 2: a preliminary scan (both tools)', blocks: [
      { t: 'html', html: "<p>You are mapping the territory here, not reading deeply. Upload 3 to 5 papers on your chosen problem to a new notebook.</p>" },
      { t: 'notepad', id: 'ar2p1-nlm', rows: 4, title: 'NotebookLM prompt: what the field has established', text: "Give me a broad overview of what this research field has established\nso far based on the uploaded papers.\nWhat are the major themes that have been studied?" },
      { t: 'notepad', id: 'ar2p1-llm', rows: 6, title: 'LLM prompt: structured overview', text: "Give me a structured overview of research done in the last 5 years\non [your specific topic].\nCategorise findings by theme.\nFocus on work done in India or in developing country contexts\nwhere relevant." },
      { t: 'callout', kind: 'warn', title: 'Use both, verify the LLM', html: "<p>The LLM gives you a broad starting map that may contain errors and may name papers that do not exist. NotebookLM gives grounded answers, but only from the few papers you uploaded. Compare the two maps, and find any paper the LLM names yourself before you trust it.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'notepad', id: 'ar2p1-log', title: 'My research log: territory', text: 'Field:\nThe problem I circled:\nAdjacent field that could help:\nMajor themes from my papers (NotebookLM):\nThemes the LLM added that I must verify:' },
      { t: 'quiz', id: 'ar2p1-quiz', title: 'Lesson 1 quiz', questions: [
        { q: 'At Step 2 you are:', options: ['Reading every paper in depth', 'Mapping the territory', 'Writing the review', 'Collecting data'], answer: 1, why: 'Depth comes later, once you have a question.' },
        { q: 'Why ask the LLM for an adjacent field?', options: ['To find a co-author', 'Gaps often sit where two fields meet', 'To lengthen the paper', 'Journals require it'], answer: 1, why: 'A method or idea from a neighbouring field is a common source of a gap.' },
        { q: 'An LLM overview names a 2023 paper you cannot find anywhere. You:', options: ['Cite it anyway', 'Leave it out', 'Ask the LLM again until it gives a link', 'Cite it as personal communication'], answer: 1, why: 'If you cannot find and read it, it does not go in.' }
      ] }
    ] }
  ]
});
