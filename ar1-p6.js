LMS.lesson('ar1', {
  id: 'p6', minutes: 30,
  title: 'Build your argument and its counter-argument',
  intro: "A literature review is not a list of what others found. It is an argument for why your study is needed. Learn how to make NotebookLM build the strongest case on each side from your sources, and how the point where they disagree becomes your research question.",
  sections: [
    { title: 'Argue both sides from the evidence', blocks: [
      { t: 'html', html: "<p>Suppose your notebook holds papers that compare the flipped classroom with traditional lectures for first-year undergraduates. Ask:</p><pre class='out-pre'>Based on the uploaded papers, build the strongest possible argument\nthat the flipped classroom outperforms traditional lectures for\nfirst-year undergraduates.\nCite the specific evidence for each point.\nThen identify the strongest counter-argument from the same papers\nand state what evidence would be needed to resolve the disagreement.</pre><p>The answer gives you both sides, tied to citations, plus the exact point on which the literature disagrees. For example, the gains may appear only where students actually did the pre-class work, and few studies measured that. <b>That point is often where a good research question lives.</b></p>" },
      { t: 'tabs', title: 'The same move in other fields', tabs: [
        { label: 'Marketing', html: "<p><b>Pair:</b> influencer marketing versus search advertising for a new D2C brand.</p><p><b>Likely sticking point:</b> studies measure different outcomes (awareness versus sales), so they are not comparing like with like.</p>" },
        { label: 'Public health', html: "<p><b>Pair:</b> community health worker visits versus SMS reminders for vaccination uptake.</p><p><b>Likely sticking point:</b> cost per child vaccinated is rarely reported, so the cheaper option is unclear.</p>" },
        { label: 'Social science', html: "<p><b>Pair:</b> group lending versus individual lending in microfinance.</p><p><b>Likely sticking point:</b> repayment rates are compared, but borrower welfare is measured in only a few studies.</p>" },
        { label: 'Engineering', html: "<p><b>Pair:</b> fuzzy logic versus PID control for DC-DC converters.</p><p><b>Likely sticking point:</b> most comparisons are simulations under one load condition.</p>" }
      ] },
      { t: 'callout', kind: 'tip', title: 'Why this matters', html: "<p>If you can state the strongest case against your own position and show where the evidence is thin, your review reads as balanced and your gap statement reads as earned, not assumed.</p>" }
    ] },
    { title: 'Hands-on activity 5: argue both sides', blocks: [
      { t: 'checklist', id: 'ar1p6-act', title: 'Do this in your notebook', items: [
        'Choose a real disagreement in your own area: two methods, two policies, two theories or two technologies.',
        'Adapt the prompt below to your pair.',
        'Read the counter-argument and the missing-evidence statement. Underline the sentence that could become a research question.',
        'Click two of the citations and confirm the evidence is as strong as NotebookLM claims, using the habit from Lesson 4.'] },
      { t: 'notepad', id: 'ar1p6-prompt', rows: 7, title: 'Template: argue both sides', help: 'Replace the brackets, then copy it into NotebookLM.', text: "Based on the uploaded papers, build the strongest possible argument\nthat [option A] is better than [option B] for [context or outcome].\nCite the specific evidence for each point.\nThen identify the strongest counter-argument from the same papers\nand state what evidence would be needed to resolve the disagreement." },
      { t: 'notepad', id: 'ar1p6-rq', title: 'The sentence that could become my research question', placeholder: 'Copy the missing-evidence sentence here, then rewrite it as a question.' }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'Why ask for the counter-argument when you already believe one side?', a: "<p>Reviewers will raise it anyway. Knowing the strongest objection lets you answer it in your review and shows exactly where new evidence is needed.</p>" },
        { q: 'Where does a research question come from in this exercise?', a: "<p>From the missing-evidence statement: the point the existing papers cannot settle.</p>" }
      ] },
      { t: 'quiz', id: 'ar1p6-quiz', title: 'Lesson 6 quiz', questions: [
        { q: 'A literature review is best described as:', options: ['A list of findings', 'An argument for why your study is needed', 'A summary of each author', 'A reference list'], answer: 1, why: 'It leads the reader to your gap.' },
        { q: 'The argue-both-sides prompt ends by asking for:', options: ['A conclusion', 'The evidence needed to resolve the disagreement', 'More papers to download', 'A title'], answer: 1, why: 'That missing evidence is the seed of your question.' },
        { q: 'After running the prompt, what should you do with two of its citations?', options: ['Delete them', 'Click them and check the evidence', 'Cite them directly', 'Ask an LLM about them'], answer: 1, why: 'Verify before you rely on it.' }
      ] }
    ] }
  ]
});
