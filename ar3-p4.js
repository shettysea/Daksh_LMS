LMS.lesson('ar3', {
  id: 'p4', minutes: 35,
  title: 'Choose the right journal',
  intro: "An LLM can shortlist journals and suggest a strategy in a minute. It can also get impact factors, indexing and turnaround times wrong, or name a journal that is predatory. Learn the two prompts, then the checks you do on the journal's own site before you submit.",
  sections: [
    { title: 'Step 12: shortlist with an LLM', blocks: [
      { t: 'notepad', id: 'ar3p4-list', rows: 9, title: 'LLM prompt: suggest journals', text: "I have written a research paper on [your topic] in [your field].\nIt uses [your methodology] and was conducted in India.\nSuggest 5 suitable journals or conferences for submission.\nFor each provide: name, publisher, impact factor or acceptance rate,\nindexing status (Scopus, Web of Science or others),\nwhether it is open access, any publication fee,\nand average review turnaround time.\nFlag which one would most likely accept work from\nIndian institutions with smaller-scale studies." },
      { t: 'notepad', id: 'ar3p4-strat', rows: 6, title: 'LLM prompt: strategy follow-up', text: "Of these 5 journals, which one has the least competition\nfrom well-funded research groups and which one specifically\npublishes smaller-scale studies like mine?\nWhat would I need to strengthen in my paper to meet\nthe standards of the highest-ranked journal on this list?" }
    ] },
    { title: 'Verify before you submit', blocks: [
      { t: 'callout', kind: 'warn', title: 'The LLM list is a starting point', html: "<p>Impact factors, indexing status, fees and turnaround times change often, and an LLM can get them wrong. Confirm each one on the journal's own website and in the official source lists.</p>" },
      { t: 'html', html: LMS.tbl(['What to check', 'Where'], [
        ['Scopus indexing', 'Scopus Sources list (scopus.com/sources)'],
        ['Web of Science indexing', 'Master Journal List (mjl.clarivate.com)'],
        ['Open access journal is legitimate', 'DOAJ (doaj.org)'],
        ['Scope, fees, word limits, AI policy', 'The journal\'s own Guide for Authors page'],
        ['Is this journal trustworthy?', 'The Think. Check. Submit. checklist (thinkchecksubmit.org)']]) },
      { t: 'checklist', id: 'ar3p4-pred', title: 'Warning signs of a predatory journal', items: [
        'An unsolicited email invites you to submit, often flattering and with spelling errors.',
        'It promises acceptance or peer review in a few days.',
        'The fee is unclear or appears only after acceptance.',
        'It claims an impact factor from an unknown metric, or indexing you cannot confirm in the official lists.',
        'The editorial board lists names you cannot verify, or the scope covers every subject at once.',
        'Its name or website closely copies a well-known journal.'] },
      { t: 'html', html: "<p>Tick any sign you notice on a journal you are considering. One sign is a reason to look harder. Several together usually mean walk away.</p>" }
    ] },
    { title: 'Your turn', blocks: [
      { t: 'notepad', id: 'ar3p4-short', title: 'My shortlist', text: 'Journal 1:\n  Indexing confirmed where:\n  Fee:\n  AI policy says:\nJournal 2:\n  Indexing confirmed where:\n  Fee:\n  AI policy says:' },
      { t: 'quiz', id: 'ar3p4-quiz', title: 'Lesson 4 quiz', questions: [
        { q: 'An LLM says a journal is Scopus indexed. You confirm it by:', options: ['Asking the LLM again', 'Checking the Scopus Sources list', 'Trusting the journal\'s email', 'Checking its social media'], answer: 1, why: 'Use the official list.' },
        { q: 'Which is a warning sign of a predatory journal?', options: ['Clear author guidelines', 'Peer review promised in three days', 'Listing in DOAJ', 'A named editor at a known university'], answer: 1, why: 'Real peer review takes weeks or months.' },
        { q: 'Where do you find a journal\'s AI-use policy?', options: ['In the LLM answer', 'On its Guide for Authors page', 'In Google Scholar', 'In your reference list'], answer: 1, why: 'Policies differ by journal and change over time.' }
      ] }
    ] }
  ]
});
