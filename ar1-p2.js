LMS.lesson('ar1', {
  id: 'p2', minutes: 30,
  title: 'Ask analytical questions, not search queries',
  intro: "The most common mistake is typing a topic into NotebookLM the way you type it into Google. Learn why a vague question gets a vague answer, and how one rewrite makes the tool compare your sources and show where they disagree.",
  sections: [
    { title: 'Why a topic name gets a generic answer', blocks: [
      { t: 'html', html: "<p>Type a topic name and you get a general summary: safe, generic and not much use for research. The reason is mechanical. The tool completes the pattern of your question. A vague question produces a vague answer. A specific, analytical question produces a specific, analytical answer.</p><h4>The same topic, two prompts</h4><p>Suppose your notebook holds papers on remote work. The weak prompt most people use:</p><pre class='out-pre'>Tell me about remote work and productivity.</pre><p>The strong analytical prompt:</p><pre class='out-pre'>Across all the uploaded papers, what is the single most contested\nor debated finding about remote work and productivity?\nWhich papers agree and which contradict each other,\nand on what specific point do they differ?</pre><p>The second prompt does not just summarise. It makes NotebookLM compare across all your sources, so the answer carries specific citations, specific disagreements and detail the first prompt never surfaced, such as whether the studies measured output, hours or self-reported productivity.</p>" },
      { t: 'html', html: "<h4>Every field has its debates</h4><p>NotebookLM can map a debate across your sources in seconds, but only if you ask it to.</p>" + LMS.tbl(['Field', 'A typical debate'], [
        ['Health', 'Does screen time harm adolescent sleep, or do poor sleepers use screens more?'],
        ['Education', 'Flipped classroom versus lecture for first-year students'],
        ['Economics', 'Does a minimum wage rise reduce employment in small firms?'],
        ['Marketing', 'Influencer reach versus influencer credibility as the driver of purchase'],
        ['History and literature', 'Competing readings of the same event or text'],
        ['Engineering', 'Centralised versus distributed control, or one material against another']]) }
    ] },
    { title: 'Spot the weak prompt', blocks: [
      { t: 'classify', id: 'ar1p2-weak', title: 'Weak or analytical?', prompt: 'Is this prompt weak or analytical?', categories: ['Weak (topic only)', 'Analytical'], items: [
        { text: '"Explain microfinance."', answer: 0, why: 'A topic name. Expect a textbook summary.' },
        { text: '"Which two papers reach opposite conclusions about microfinance and household income, and why?"', answer: 1, why: 'It forces a comparison and asks for the reason.' },
        { text: '"Tell me about the flipped classroom."', answer: 0, why: 'No comparison, no tension, no focus.' },
        { text: '"Which finding about the flipped classroom is supported by only one paper, and how strong is that paper\'s evidence?"', answer: 1, why: 'It asks for a judgement across sources.' },
        { text: '"Summarise the uploaded papers."', answer: 0, why: 'Summaries are the default. You get one without asking well.' }
      ] }
    ] },
    { title: 'Hands-on activity 1: rewrite your prompt', blocks: [
      { t: 'checklist', id: 'ar1p2-act', title: 'Do this in your notebook', items: [
        'Open your notebook with your uploaded sources.',
        'Type the most generic version of your topic as a prompt. Run it and read the answer.',
        'Rewrite the prompt using the template below, with your topic in place of the brackets.',
        'Run the rewritten prompt and compare the two answers.',
        'Write down what appeared in the second answer that was missing from the first.'] },
      { t: 'notepad', id: 'ar1p2-prompt', rows: 6, title: 'Template: the analytical prompt', help: 'Replace the words in square brackets, then copy it into NotebookLM. Your edits are saved in this browser.', text: "Across all uploaded papers, what is the most debated or contested\nfinding about [your topic]?\nWhich papers take different positions and on what specific point?" },
      { t: 'notepad', id: 'ar1p2-log', title: 'My research log: what the second answer added', placeholder: 'New detail, new disagreement, papers I had not connected...' }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'Why does "Tell me about X" give a generic answer?', a: "<p>The tool completes the pattern of the question. A topic name looks like a request for an overview, so you get an overview.</p>" },
        { q: 'Name two words that push NotebookLM to compare sources.', a: "<p>For example: \"across all the papers\", \"contradict\", \"disagree\", \"which papers\", \"on what specific point\".</p>" }
      ] },
      { t: 'quiz', id: 'ar1p2-quiz', title: 'Lesson 2 quiz', questions: [
        { q: 'What makes a prompt analytical?', options: ['It is long', 'It asks the tool to compare sources and judge them', 'It uses technical words', 'It asks for a summary'], answer: 1, why: 'Comparison and judgement across sources is what surfaces useful detail.' },
        { q: 'The strong prompt in this lesson asks for:', options: ['A definition', 'The most contested finding and who disagrees on what', 'A list of authors', 'A summary of each paper'], answer: 1, why: 'It targets disagreement, which is where research questions live.' },
        { q: 'A vague question to NotebookLM tends to produce:', options: ['An error', 'A vague, general answer', 'No citations', 'A list of new papers'], answer: 1, why: 'Vague in, vague out.' }
      ] }
    ] }
  ]
});
