LMS.lesson('ar3', {
  id: 'p5', minutes: 30,
  title: 'Respond to peer review',
  intro: "After you submit, reviewers send comments. Respond professionally to every comment, even when you disagree. Learn to draft replies with an LLM, find your evidence in NotebookLM, and prepare for the likely comments before you submit.",
  sections: [
    { title: 'Step 13: answer the reviewers', blocks: [
      { t: 'html', html: "<p>A good response letter answers every comment, point by point, in the same order the reviewer used.</p>" + LMS.tbl(['Part', 'What to write'], [
        ['<b>Comment</b>', 'Copy the reviewer\'s comment exactly.'],
        ['<b>Response</b>', 'Thank them briefly, then agree and explain the change, or disagree politely with evidence.'],
        ['<b>Change made</b>', 'Say where in the revised paper the change is (section, page or line).']]) },
      { t: 'notepad', id: 'ar3p5-reply', rows: 6, title: 'LLM prompt: draft the response', text: "A peer reviewer has given this comment on my paper:\n[paste the reviewer comment here].\nWrite a professional, respectful response to this reviewer.\nInclude a justification for my original choice.\nThen suggest how I can strengthen this section in my paper." },
      { t: 'notepad', id: 'ar3p5-evid', rows: 5, title: 'NotebookLM prompt: find your evidence', text: "A reviewer has questioned my finding that [state your finding].\nWhich papers in this notebook provide evidence that supports\nthis finding?\nList them with direct citations I can use in my response\nto the reviewer." },
      { t: 'callout', kind: 'warn', title: 'Keep review material private', html: "<p>Reviewer comments on your own paper are yours to work with, but check your institution's rules before pasting the whole manuscript into a public tool. If you are a reviewer, never paste someone else's manuscript into one.</p>" }
    ] },
    { title: 'Prepare before you submit', blocks: [
      { t: 'notepad', id: 'ar3p5-pre', rows: 5, title: 'LLM prompt: anticipate the reviewers', text: "What are the three reviewer comments I am most likely to receive\non this paper based on its methodology and claims?\nFor each anticipated comment, draft a one-paragraph response\nI could send to the reviewer." },
      { t: 'html', html: "<p>If you can fix a likely comment now, fix it in the paper instead of saving the answer for later. The best response letter is the one you never have to write.</p>" },
      { t: 'classify', id: 'ar3p5-tone', title: 'Which reply is professional?', prompt: 'Is this reply to a reviewer professional?', categories: ['Professional', 'Needs rewriting'], items: [
        { text: '"The reviewer has clearly not read Section 3."', answer: 1, why: 'Blames the reviewer. Point to the section politely instead.' },
        { text: '"Thank you. We have added the sample selection criteria to Section 3.2, lines 140 to 152."', answer: 0, why: 'Thanks, change and location.' },
        { text: '"We respectfully disagree, because three larger studies (A, 2021; B, 2022; C, 2023) used the same scale. We have added this justification in Section 3.3."', answer: 0, why: 'Disagrees with evidence and still improves the paper.' },
        { text: '"This is out of scope."', answer: 1, why: 'Too short. Explain why, and offer a limitation sentence if useful.' }
      ] }
    ] },
    { title: 'Your turn', blocks: [
      { t: 'checklist', id: 'ar3p5-act', title: 'Do this on one of your papers', items: [
        'Run the journal prompt and the strategy follow-up from Lesson 4.',
        'Shortlist two journals and verify them on their own sites and in the official lists.',
        'Run the anticipation prompt and note the three comments to prepare for.',
        'Fix in the paper whatever you can fix now.'] },
      { t: 'quiz', id: 'ar3p5-quiz', title: 'Lesson 5 quiz', questions: [
        { q: 'A response letter should answer:', options: ['Only the comments you agree with', 'Every comment, point by point', 'Only the editor', 'The two longest comments'], answer: 1, why: 'Unanswered comments delay or sink a paper.' },
        { q: 'You disagree with a reviewer. The best reply:', options: ['Ignores the comment', 'Disagrees politely with evidence', 'Asks for a new reviewer', 'Says the comment is wrong'], answer: 1, why: 'Evidence and courtesy persuade editors.' },
        { q: 'Which tool finds the papers that back up your finding?', options: ['NotebookLM', 'An LLM from memory', 'The journal site', 'Google Translate'], answer: 0, why: 'It cites passages from your own sources.' }
      ] }
    ] }
  ]
});
