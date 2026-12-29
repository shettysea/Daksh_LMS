LMS.lesson('ar2', {
  id: 'p3', minutes: 40,
  title: 'Frame the research question with PICO',
  intro: "A good research question is specific, answerable and aimed at your gap. PICO is a simple frame that forces all three. It started in medicine, and it works for any study that compares something.",
  sections: [
    { title: 'Step 4: the PICO frame', blocks: [
      { t: 'html', html: LMS.tbl(['Letter', 'Stands for', 'Ask yourself'], [
        ['<b>P</b>', 'Population', 'Who or what is studied, and where?'],
        ['<b>I</b>', 'Intervention or exposure', 'What happens to them, or what are they exposed to?'],
        ['<b>C</b>', 'Comparison', 'Compared with what?'],
        ['<b>O</b>', 'Outcome', 'What will you measure?']]) +
        "<p>If one letter is blank, the question is not ready. A missing comparison is the most common gap.</p>" },
      { t: 'tabs', title: 'Worked examples from different fields', tabs: [
        { label: 'Education', html: LMS.ul(['<b>P:</b> first-year students in an introductory statistics course at Indian colleges', '<b>I:</b> a flipped classroom (videos before class, problem solving in class)', '<b>C:</b> traditional lectures for the same syllabus', '<b>O:</b> end-semester marks and attendance']) + "<p><b>Question:</b> Does a flipped classroom improve end-semester marks and attendance of first-year statistics students compared with traditional lectures?</p>" },
        { label: 'Health', html: LMS.ul(['<b>P:</b> children aged 0 to 2 in rural districts', '<b>I:</b> monthly home visits by community health workers', '<b>C:</b> SMS reminders only', '<b>O:</b> completion of the full vaccination schedule by age 2']) + "<p><b>Question:</b> Do monthly community health worker visits increase full vaccination by age 2 compared with SMS reminders in rural districts?</p>" },
        { label: 'Business', html: LMS.ul(['<b>P:</b> software engineers in mid-sized IT services firms', '<b>I:</b> hybrid work, three office days a week', '<b>C:</b> five office days a week', '<b>O:</b> tickets resolved per month and 12-month attrition']) + "<p><b>Question:</b> How does a three-day hybrid schedule affect productivity and attrition of engineers in mid-sized IT firms compared with full-time office work?</p>" },
        { label: 'Social science', html: LMS.ul(['<b>P:</b> women in self-help groups in two districts', '<b>I:</b> access to group microcredit', '<b>C:</b> women in the same villages without group membership', '<b>O:</b> say in household spending decisions']) + "<p><b>Question:</b> Does group microcredit membership increase women's say in household spending compared with non-members in the same villages?</p>" },
        { label: 'Engineering', html: LMS.ul(['<b>P:</b> three-phase distribution transformers in Indian industrial substations', '<b>I:</b> high harmonic distortion from non-linear loads such as VFDs and UPS systems', '<b>C:</b> a standard sinusoidal supply versus a distorted supply', '<b>O:</b> change in core losses, copper losses and overall efficiency']) + "<p><b>Question:</b> How does total harmonic distortion above 5 per cent affect the efficiency and thermal performance of three-phase distribution transformers in Indian industrial substations?</p>" }
      ] },
      { t: 'classify', id: 'ar2p3-pico', title: 'Label the PICO part', prompt: 'Study: do WhatsApp nudges raise savings among gig workers compared with no message, measured by monthly deposits? Which part is this?', categories: ['Population', 'Intervention', 'Comparison', 'Outcome'], items: [
        { text: 'Gig workers', answer: 0, why: 'The people studied.' },
        { text: 'WhatsApp nudges', answer: 1, why: 'What is done to them.' },
        { text: 'No message', answer: 2, why: 'What the nudge is compared against.' },
        { text: 'Monthly deposits', answer: 3, why: 'What is measured.' }
      ] }
    ] },
    { title: 'Draft and validate your question', blocks: [
      { t: 'notepad', id: 'ar2p3-llm', rows: 6, title: 'LLM prompt: frame it three ways', text: "I want to study [your topic].\nHelp me frame this as a formal research question using the PICO format.\nGive me 3 alternative versions:\none quantitative, one qualitative, and one mixed methods.\nMake the examples relevant to the Indian context of [your field]." },
      { t: 'html', html: LMS.tbl(['Version', 'Asks', 'Example (hybrid work)'], [
        ['Quantitative', 'How much, how many, is there a difference?', 'Does hybrid work change tickets resolved per month?'],
        ['Qualitative', 'How and why, from people\'s experience?', 'How do engineers describe the effect of hybrid work on collaboration?'],
        ['Mixed methods', 'Both, so one explains the other', 'Does hybrid work change output, and how do engineers explain the change?']]) },
      { t: 'notepad', id: 'ar2p3-nlm', rows: 5, title: 'NotebookLM prompt: has this been done?', text: "Has any paper in this notebook already studied this exact\nresearch question: [paste your question here]?\nIf yes, what did they find?\nIf no, confirm this appears to be an unstudied area." },
      { t: 'callout', kind: 'warn', title: 'A "no" is not proof', html: "<p>NotebookLM can only say your uploaded papers have not studied it. Search Google Scholar with your PICO terms before you claim nobody has.</p>" },
      { t: 'notepad', id: 'ar2p3-mine', title: 'My PICO', text: 'P:\nI:\nC:\nO:\nMy research question:' }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'quiz', id: 'ar2p3-quiz', title: 'Lesson 3 quiz', questions: [
        { q: 'In PICO, C stands for:', options: ['Context', 'Comparison', 'Cost', 'Conclusion'], answer: 1, why: 'Compared with what?' },
        { q: '"How do teachers experience the new assessment rules?" is best called:', options: ['Quantitative', 'Qualitative', 'Mixed methods', 'Not a question'], answer: 1, why: 'It asks how, from experience.' },
        { q: 'NotebookLM says no uploaded paper studied your question. You should:', options: ['Claim nobody has studied it', 'Also search Google Scholar', 'Change your topic', 'Stop'], answer: 1, why: 'It only knows the papers you uploaded.' },
        { q: 'Which PICO part is most often left out?', options: ['Population', 'Intervention', 'Comparison', 'Outcome'], answer: 2, why: 'Without a comparison, you cannot say if anything changed.' }
      ] }
    ] }
  ]
});
