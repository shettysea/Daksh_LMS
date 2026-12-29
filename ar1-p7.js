LMS.lesson('ar1', {
  id: 'p7', minutes: 40,
  title: 'Audio Overview as a research tool, and module review',
  intro: "Most people play an Audio Overview like a podcast while they travel and absorb whatever it chooses to discuss. It becomes a research tool when you predict first and then listen to check. The gap between what you expected and what the hosts said shows you which papers matter most.",
  sections: [
    { title: 'Predict, listen, gap-check', blocks: [
      { t: 'stepper', title: 'The routine', exampleLabel: 'Do: ', steps: [
        { title: 'Predict', text: "Before you generate any audio, ask the main chat for the three most important debates in your sources.", example: "Run the preparation prompt below and write the three debates down where you can see them." },
        { title: 'Generate', text: "Open the <b>Studio</b> panel (older versions call it the Notebook Guide), choose <b>Audio Overview</b> and generate it. It takes a few minutes.", example: "Leave the default length for the first try." },
        { title: 'Listen and mark', text: "Play the audio. Mark each debate as <b>mentioned</b>, <b>partly mentioned</b> or <b>not mentioned</b>.", example: "Use the tracker further down this page." },
        { title: 'Gap-check', text: "For a debate the audio skipped, ask whether it is missing from the literature or the overview simply did not cover it, and which papers address it.", example: "Run the follow-up prompt below." }
      ] },
      { t: 'notepad', id: 'ar1p7-prep', rows: 5, title: 'Prompt: before you generate the audio', text: "I am going to generate an Audio Overview of this notebook.\nWhat are the three most important debates, disagreements, or\nunresolved tensions in this literature?\nI want to check whether the Audio Overview actually covers them." },
      { t: 'notepad', id: 'ar1p7-follow', rows: 5, title: 'Prompt: after you listen', help: 'Paste the debate the audio missed in place of the brackets.', text: "The Audio Overview did not mention [paste the debate it missed].\nIs this missing from the literature itself or did the overview\nsimply not have time to cover it?\nWhich papers in the notebook address this specifically?" }
    ] },
    { title: 'A worked example', blocks: [
      { t: 'html', html: "<p>Suppose your notebook holds papers on microfinance and household welfare. The preparation prompt names three debates:</p>" + LMS.ol([
        "Does microcredit raise household income, or mainly help families smooth spending?",
        "Group liability versus individual liability: which gives better repayment without hurting borrowers?",
        "Should women's empowerment be measured by income, or by decision-making power in the household?"]) +
        "<p>The Audio Overview covers the first and third, but not the second. The follow-up prompt names the two papers that address group versus individual liability. Those two are the ones most relevant to a gap, because the overview, like many readers, passed over them.</p>" },
      { t: 'callout', kind: 'tip', title: 'Why the gap is a signal', html: "<p>A debate the audio left out is not an accident to ignore. The papers behind it are often among the most important ones for your research, because they hold the part of the conversation that is easiest to miss.</p>" }
    ] },
    { title: 'Hands-on activity 6: predict, listen and gap-check', blocks: [
      { t: 'notepad', id: 'ar1p7-track', title: 'My debate tracker', text: 'Debate 1:\n  Audio: mentioned / partly / not mentioned\nDebate 2:\n  Audio: mentioned / partly / not mentioned\nDebate 3:\n  Audio: mentioned / partly / not mentioned\nPapers that address the missed debate:' },
      { t: 'checklist', id: 'ar1p7-act', title: 'Steps', items: [
        'Run the preparation prompt and write down three debates.',
        'Generate the Audio Overview.',
        'Play it and track which debates appear and which are missing.',
        'Run the follow-up prompt for one debate that was not covered.',
        'Name the specific papers that address the uncovered debate.'] }
    ] },
    { title: 'Module review', blocks: [
      { t: 'html', html: "<p>These six habits are not tips. They are a different way of thinking about what the tool is for. NotebookLM is not a summariser. It is a thinking partner that has read your sources closely. Ask it analytical questions, make it compare, make it argue and make it find what is missing.</p>" + LMS.tbl(['Habit', 'The move'], [
        ['1. Analytical questions', 'Ask what is contested and who disagrees on what'],
        ['2. Source structure', 'Find the outlier, the linked pair and the progression'],
        ['3. Citation click', 'Read the passage. Check for added certainty and dropped conditions'],
        ['4. Structure', 'Get a thematic skeleton, then ask what the weakest section is missing'],
        ['5. Argument', 'Build both sides and keep the missing-evidence sentence'],
        ['6. Audio Overview', 'Predict, listen, then gap-check']]) },
      { t: 'quiz', id: 'ar1p7-quiz', title: 'Module 1 quiz', questions: [
        { q: 'What should you do before generating an Audio Overview?', options: ['Nothing, just listen', 'Ask the chat for the three main debates', 'Delete weak sources', 'Write the abstract'], answer: 1, why: 'Predicting first gives you something to check the audio against.' },
        { q: 'A debate the Audio Overview skipped is:', options: ['Unimportant', 'A signal to find the papers behind it', 'Proof the literature has a gap', 'An error in NotebookLM'], answer: 1, why: 'It may be missing from the overview, not from the literature. The follow-up tells you which.' },
        { q: 'Which habit checks that a summary matches its source?', options: ['Analytical questions', 'Source structure', 'Citation click', 'Audio Overview'], answer: 2, why: 'Click, read, compare.' },
        { q: 'Which prompt turns a review skeleton into a search plan?', options: ['The outlier prompt', 'The weakest-section follow-up', 'The progression prompt', 'The Audio Overview prompt'], answer: 1, why: 'It names the evidence you still need.' },
        { q: 'NotebookLM is best thought of as:', options: ['A search engine', 'A summariser', 'A thinking partner that has read your sources', 'A reference manager'], answer: 2, why: 'Its value comes from comparing and questioning your sources.' }
      ] }
    ] }
  ]
});
