LMS.lesson('ar2', {
  id: 'p4', minutes: 40,
  title: 'Objectives, hypotheses and methodology',
  intro: "Your question says what you want to know. Objectives say what you will do, hypotheses say what you expect, and the methodology is the plan that decides what data you collect and how you analyse it. Learn to draft all three with an LLM and check them against what similar studies did.",
  sections: [
    { title: 'Step 5: objectives and hypotheses', blocks: [
      { t: 'html', html: "<p>From your research question, write one primary objective, two secondary objectives, a null hypothesis and an alternative hypothesis.</p>" + LMS.tbl(['Part', 'What it is', 'Example (flipped classroom)'], [
        ['<b>Primary objective</b>', 'The main thing the study will establish', 'To compare end-semester marks of students taught with a flipped classroom and with lectures.'],
        ['<b>Secondary objectives</b>', 'Smaller things you will also examine', 'To compare attendance. To describe how students use the pre-class videos.'],
        ['<b>Null hypothesis (H0)</b>', 'There is no difference or no effect', 'There is no difference in mean end-semester marks between the two groups.'],
        ['<b>Alternative hypothesis (H1)</b>', 'There is a difference or an effect', 'Mean end-semester marks differ between the two groups.']]) +
        "<p>A purely qualitative study usually states research questions or propositions instead of H0 and H1.</p>" },
      { t: 'notepad', id: 'ar2p4-obj', rows: 5, title: 'LLM prompt: objectives and hypotheses', text: "My research question is: [paste your research question here].\nWrite: one primary research objective, two secondary objectives,\na null hypothesis (H0), and an alternative hypothesis (H1).\nUse formal academic language suitable for a journal in [your field]." }
    ] },
    { title: 'Step 6: choose the methodology', blocks: [
      { t: 'html', html: "<p>The methodology is the architectural plan of your research. Common designs across fields:</p>" + LMS.tbl(['Design', 'Use it when', 'Example'], [
        ['<b>Experiment or trial</b>', 'You can assign who gets the intervention', 'Randomly assign sections to flipped or lecture teaching'],
        ['<b>Quasi-experiment</b>', 'Groups already exist and you cannot randomise', 'Compare two colleges, one of which adopted a policy'],
        ['<b>Survey</b>', 'You need attitudes or behaviour from many people', 'Questionnaire to 400 small merchants on UPI use'],
        ['<b>Interviews or focus groups</b>', 'You need reasons and experiences in depth', '20 interviews with ASHA workers'],
        ['<b>Case study</b>', 'One or a few cases studied in depth', 'One district\'s vaccination drive'],
        ['<b>Secondary data or archival</b>', 'The data already exists', 'NFHS, company annual reports, court records, archives'],
        ['<b>Simulation or modelling</b>', 'Real trials are costly or impossible', 'A model of a power network or an epidemic'],
        ['<b>Text or content analysis</b>', 'Your data is documents or media', 'Analyse 300 novels or 5,000 news articles']]) },
      { t: 'classify', id: 'ar2p4-design', title: 'Pick the design', prompt: 'Which design fits best?', categories: ['Experiment', 'Survey', 'Interviews', 'Secondary data'], items: [
        { text: 'You want to know why first-generation students drop out, in their own words.', answer: 2, why: 'Reasons and experience need depth.' },
        { text: 'You can randomly give half of 40 villages a new SMS reminder system.', answer: 0, why: 'You control who gets the intervention.' },
        { text: 'You want attitudes of 500 customers towards a new app.', answer: 1, why: 'Many people, structured questions.' },
        { text: 'You will study 15 years of state budget documents.', answer: 3, why: 'The data already exists.' }
      ] },
      { t: 'notepad', id: 'ar2p4-meth', rows: 7, title: 'LLM prompt: recommend a design', text: "My research question is [paste here].\nI have access to [describe what you have: a lab, software,\na dataset, access to schools, firms, patients or archives, a budget].\nRecommend the most appropriate research design.\nCompare at least two possible approaches for my context\nand justify your recommendation." },
      { t: 'notepad', id: 'ar2p4-nlm', rows: 6, title: 'NotebookLM prompt: what similar studies used', text: "What research methodologies have been used across the uploaded papers?\nCreate a table showing: paper title, research design type\n(experimental, survey, qualitative, case study, secondary data,\nsimulation or other), tools or instruments used,\nsample size or test conditions, and key analysis technique." },
      { t: 'callout', kind: 'tip', title: 'Why check what others used', html: "<p>If every study in your area used surveys and you propose interviews, you need a reason. If nobody used an experiment and you can run one, that is a strength to state. The table tells you which.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'quiz', id: 'ar2p4-quiz', title: 'Lesson 4 quiz', questions: [
        { q: 'H0 usually states that:', options: ['There is an effect', 'There is no difference or effect', 'The study will succeed', 'The sample is large'], answer: 1, why: 'The null is what you test against.' },
        { q: 'You cannot randomise, but two comparable groups already exist. The design is:', options: ['Experiment', 'Quasi-experiment', 'Case study', 'Simulation'], answer: 1, why: 'Existing groups, no random assignment.' },
        { q: 'Analysing 5,000 news articles is best described as:', options: ['Survey', 'Text or content analysis', 'Experiment', 'Focus group'], answer: 1, why: 'The data is documents.' },
        { q: 'How many secondary objectives does this step suggest?', type: 'num', answer: 2, why: 'One primary and two secondary.' }
      ] }
    ] }
  ]
});
