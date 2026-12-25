LMS.lesson('fm2', {
  id: 'p8', minutes: 35,
  title: 'Web page layout effectiveness',
  intro: "Where people click, how far they scroll and where their eyes go decide whether a page sells. Learn to read heatmaps, use F and Z reading patterns, respect the fold, and choose between A/B and multivariate tests.",
  sections: [
    { title: 'Heatmaps', blocks: [
      { t: 'html', html: LMS.tbl(['Heatmap', 'What it shows', 'Question it answers'], [
        ['<b>Click map</b>', 'Where users click or tap, hot colours for many clicks', 'Are people clicking things that are not links? Is the main button ignored?'],
        ['<b>Scroll map</b>', 'What share of users reach each depth of the page', 'Does anyone see the content below the fold?'],
        ['<b>Attention or move map</b>', 'Where the cursor lingers, used as a rough sign of attention', 'Which sections are read and which are skipped?']]) +
        "<p>Heatmaps show <b>what</b> users do, not <b>why</b>. Pair them with session recordings and a short on-page survey, then turn the finding into a hypothesis to A/B test.</p>" },
      { t: 'calc', title: 'Is the call to action seen?', help: 'Defaults: a scroll map of an education course landing page.', fields: [
        { id: 'v', label: 'Visitors to the page', value: 10000 }, { id: 'h', label: 'Visitors reaching half the page', value: 6000 }, { id: 'c', label: 'Visitors reaching the enrol button', value: 2500 }, { id: 'k', label: 'Clicks on the enrol button', value: 300 }],
        outputs: [
          { label: 'Reach half the page', fn: function (v) { return v.h / v.v; }, fmt: 'pct' },
          { label: 'See the enrol button', fn: function (v) { return v.c / v.v; }, fmt: 'pct' },
          { label: 'Click rate of those who see it', fn: function (v) { return v.k / v.c; }, fmt: 'pct' },
          { label: 'Click rate of all visitors', fn: function (v) { return v.k / v.v; }, fmt: 'pct' },
          { label: 'Clicks if everyone saw it at the same rate', fn: function (v) { return v.v * v.k / v.c; } }],
        takeaway: 'Those who see the button click at 12%, but only 25% ever see it, so overall it is 3%. Moving the button higher, or repeating it, could lift clicks toward 1,200 if the click rate held, which a test must confirm.' }
    ] },
    { title: 'Reading patterns and the fold', blocks: [
      { t: 'tabs', title: 'How eyes move', tabs: [
        { label: 'F-pattern', html: "<p>On text-heavy pages such as articles, search results and product lists, eye-tracking studies show readers scan across the top, then across a shorter line lower down, then down the left edge. Put key words at the start of headings and lines, and use clear subheadings and bullets.</p>" },
        { label: 'Z-pattern', html: "<p>On simple pages with little text, such as a landing page or a hero banner, the eye goes top left to top right, diagonally down to bottom left, then across to bottom right. Place the logo top left, navigation or a key promise top right, and the call to action bottom right.</p>" },
        { label: 'Above the fold', html: "<p>The fold is the bottom edge of the first screen, before any scrolling. It differs by device, so check it on a common mobile size, not just your laptop. The first screen must answer: what is this, why should I care, and what do I do next. Users do scroll, but only if the top earns it.</p>" }
      ] },
      { t: 'classify', id: 'fm2p8-pattern', title: 'F, Z or fold?', prompt: 'Which idea explains this design choice?', categories: ['F-pattern', 'Z-pattern', 'Fold analysis'], items: [
        { text: 'A blog post puts the key term at the start of each subheading.', answer: 0, why: 'Readers scan the left edge.' },
        { text: 'A one-screen app download page puts the Install button bottom right.', answer: 1, why: 'The Z ends bottom right.' },
        { text: 'A scroll map shows 70% of mobile users never reach the price, so the price moves up.', answer: 2, why: 'Content below the fold is unseen.' },
        { text: 'A search results page keeps product names left-aligned and bold.', answer: 0, why: 'Scanning runs down the left.' }
      ] }
    ] },
    { title: 'A/B versus multivariate tests', blocks: [
      { t: 'html', html: LMS.tbl(['', 'A/B test', 'Multivariate test (MVT)'], [
        ['What changes', 'One element or one whole version', 'Several elements at once in every combination'],
        ['Answers', 'Is B better than A?', 'Which combination wins, and which element matters most?'],
        ['Traffic needed', 'Lower', 'Much higher: traffic is split across every combination'],
        ['Use when', 'Most sites, most of the time', 'High-traffic pages with several small elements to tune']]) +
        "<div class='formula'>Combinations = levels of element 1 x levels of element 2 x ...</div>" },
      { t: 'calc', title: 'MVT traffic check', help: 'Each combination needs its own sample. Defaults: 3 headlines, 2 images, 2 button colours.', fields: [
        { id: 'a', label: 'Headline versions', value: 3 }, { id: 'b', label: 'Image versions', value: 2 }, { id: 'c', label: 'Button versions', value: 2 }, { id: 'n', label: 'Users needed per combination', value: 5000 }, { id: 't', label: 'Visitors per day', value: 4000 }],
        outputs: [
          { label: 'Combinations', fn: function (v) { return v.a * v.b * v.c; } },
          { label: 'Total users needed', fn: function (v) { return v.a * v.b * v.c * v.n; } },
          { label: 'Days needed', fn: function (v) { return Math.ceil(v.a * v.b * v.c * v.n / v.t); } }],
        takeaway: '12 combinations need 60,000 users, 15 days at 4,000 a day. The same traffic would finish a simple A/B test in under 3 days.' },
      { t: 'callout', kind: 'warn', title: 'Tools in 2026', html: "<p>Google Optimize, often named in older syllabi, was shut down in September 2023. For testing, teams now use tools such as VWO, Optimizely or AB Tasty, or run tests in their own code. For heatmaps and recordings, Hotjar, Crazy Egg and the free Microsoft Clarity are common.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: 4 headlines, 3 images and 2 buttons, 4,000 users per combination. Combinations and total users?', a: "<p>24 combinations and 96,000 users.</p>" },
        { q: 'Explain click, scroll and attention heatmaps with one decision each supports.', a: "<p>Click: fix a non-clickable element people tap. Scroll: move key content above the fold. Attention: cut or shorten sections nobody reads.</p>" },
        { q: 'Compare A/B and multivariate testing (5 marks).', a: "<p>Use the comparison table: what changes, what it answers, traffic needed, when to use each, plus the combinations formula.</p>" }
      ] },
      { t: 'quiz', id: 'fm2p8-quiz', title: 'Lesson 8 quiz', questions: [
        { type: 'num', q: '2 headlines x 3 images x 2 buttons. How many combinations?', answer: 12, why: '2 x 3 x 2.' },
        { q: 'Which heatmap tells you how many users saw the bottom of the page?', options: ['Click map', 'Scroll map', 'Attention map', 'None'], answer: 1, why: 'It shows reach by depth.' },
        { q: 'A Z-pattern layout suits:', options: ['A long article', 'A simple landing page', 'A data table', 'A search results page'], answer: 1, why: 'Low-text pages are scanned in a Z.' },
        { q: 'Which testing tool was shut down in September 2023?', options: ['VWO', 'Hotjar', 'Google Optimize', 'Microsoft Clarity'], answer: 2, why: 'Google ended Optimize in 2023.' },
        { q: 'The main drawback of multivariate testing is:', options: ['It changes one element only', 'It needs much more traffic', 'It cannot measure conversion', 'It ignores layout'], answer: 1, why: 'Traffic is split across every combination.' }
      ] }
    ] }
  ]
});
