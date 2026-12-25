LMS.lesson('fm1', {
  id: 'p12', minutes: 35,
  title: 'Advertising analytics: metrics and attribution',
  intro: "Every ad platform reports a wall of numbers. Learn which ones matter, how they link together from an impression to a sale, and how attribution models decide which ad gets the credit.",
  sections: [
    { title: 'The core ad metrics', blocks: [
      { t: 'html', html: "<p>Digital ads are bought and judged on a chain of metrics. Each one answers a different question.</p>" + LMS.tbl(['Metric', 'Formula', 'Question it answers'], [
        ['<b>Impressions</b>', 'Number of times the ad was shown', 'How often was it displayed?'],
        ['<b>Reach</b>', 'Number of unique people who saw it', 'How many different people saw it?'],
        ['<b>Frequency</b>', 'Impressions / reach', 'How many times did each person see it, on average?'],
        ['<b>CTR</b>', 'Clicks / impressions x 100', 'Did the ad make people click?'],
        ['<b>CPC</b>', 'Spend / clicks', 'What did each click cost?'],
        ['<b>CPM</b>', 'Spend / impressions x 1,000', 'What did 1,000 displays cost?'],
        ['<b>CPA</b>', 'Spend / conversions (acquisitions)', 'What did each sale or sign-up cost?'],
        ['<b>ROAS</b>', 'Revenue from ads / ad spend', 'How many rupees came back per rupee spent?']]) +
        "<p>Read them as a chain: impressions lead to clicks (CTR), clicks lead to conversions (conversion rate), and conversions bring revenue (ROAS). A weak link tells you where to act: a low CTR points at the creative or targeting, a low conversion rate points at the landing page or offer.</p>" },
      { t: 'callout', kind: 'tip', title: 'Reach and frequency together', html: "<p>1,00,000 impressions could be 50,000 people seeing the ad twice, or 10,000 people seeing it ten times. The second wastes money and annoys people. Brands set a <b>frequency cap</b> (for example 3 a week) to avoid ad fatigue.</p>" }
    ] },
    { title: 'Work it out', blocks: [
      { t: 'calc', title: 'Campaign dashboard', help: 'Defaults: a Meta Ads campaign for a skincare brand.', fields: [
        { id: 's', label: 'Spend (₹)', value: 50000 }, { id: 'i', label: 'Impressions', value: 400000 }, { id: 'r', label: 'Reach (unique people)', value: 160000 },
        { id: 'c', label: 'Clicks', value: 6000 }, { id: 'v', label: 'Conversions (orders)', value: 240 }, { id: 'rev', label: 'Revenue from orders (₹)', value: 180000 }],
        outputs: [
          { label: 'Frequency', fn: function (v) { return v.i / v.r; } },
          { label: 'CTR', fn: function (v) { return v.c / v.i; }, fmt: 'pct' },
          { label: 'CPC', fn: function (v) { return v.s / v.c; }, fmt: 'inr' },
          { label: 'CPM', fn: function (v) { return v.s / v.i * 1000; }, fmt: 'inr' },
          { label: 'Conversion rate (clicks to orders)', fn: function (v) { return v.v / v.c; }, fmt: 'pct' },
          { label: 'CPA', fn: function (v) { return v.s / v.v; }, fmt: 'inr' },
          { label: 'ROAS', fn: function (v) { return v.rev / v.s; }, note: 'rupees back per rupee spent' }],
        takeaway: 'Frequency 2.5, CTR 1.5%, CPC ₹8.33, CPM ₹125, conversion 4%, CPA ₹208.33, ROAS 3.6. Each ₹1 of ads brought back ₹3.60 of revenue.' },
      { t: 'callout', kind: 'warn', title: 'ROAS is revenue, not profit', html: "<p>A ROAS of 3.6 with a 25% gross margin means each ₹1 of ads earned ₹0.90 of margin, a loss. <b>Break-even ROAS = 1 / margin</b>, so at a 25% margin you need ROAS above 4 just to cover the ad cost.</p>" }
    ] },
    { title: 'Attribution: who gets the credit?', blocks: [
      { t: 'html', html: "<p>A customer often sees several ads before buying, for example an Instagram ad, then a Google search ad, then an email. An <b>attribution model</b> is the rule that splits the credit for the sale between these touchpoints.</p>" + LMS.tbl(['Model', 'How credit is split', 'Good for', 'Weakness'], [
        ['<b>Last-click</b>', '100% to the final touch before purchase', 'Simple, shows what closes sales', 'Ignores the ads that created interest'],
        ['<b>First-click</b>', '100% to the first touch', 'Judging awareness campaigns', 'Ignores what closed the sale'],
        ['<b>Linear</b>', 'Equal share to every touch', 'Fair view of the whole journey', 'Treats a glance and a decisive click the same'],
        ['<b>Time-decay</b>', 'More credit to touches closer to the sale', 'Short buying cycles, promotions', 'Undervalues early awareness'],
        ['<b>Data-driven</b>', 'Machine learning compares paths that converted with paths that did not', 'Large accounts with enough conversions', 'Needs volume, works like a black box']]) },
      { t: 'calc', title: 'Split ₹1,200 of order value across 3 touches', help: 'Journey: Instagram ad, then Google search ad, then email. Time-decay here uses weights 1, 2 and 4.', fields: [{ id: 'o', label: 'Order value (₹)', value: 1200 }],
        outputs: [
          { label: 'Last-click: email gets', fn: function (v) { return v.o; }, fmt: 'inr' },
          { label: 'First-click: Instagram gets', fn: function (v) { return v.o; }, fmt: 'inr' },
          { label: 'Linear: each touch gets', fn: function (v) { return v.o / 3; }, fmt: 'inr' },
          { label: 'Time-decay: Instagram', fn: function (v) { return v.o * 1 / 7; }, fmt: 'inr' },
          { label: 'Time-decay: Google search', fn: function (v) { return v.o * 2 / 7; }, fmt: 'inr' },
          { label: 'Time-decay: email', fn: function (v) { return v.o * 4 / 7; }, fmt: 'inr' }],
        takeaway: 'The same sale makes email look like a hero under last-click and Instagram look like a hero under first-click. The model you pick changes where next month\'s budget goes.' },
      { t: 'classify', id: 'fm1p12-attr', title: 'Which model fits?', prompt: 'Pick the attribution model:', categories: ['Last-click', 'First-click', 'Linear', 'Time-decay', 'Data-driven'], items: [
        { text: 'A brand wants to know which channel first introduces new customers.', answer: 1, why: 'First-click credits the opening touch.' },
        { text: 'A 48-hour flash sale where the final reminders matter most.', answer: 3, why: 'Time-decay weights touches near the sale.' },
        { text: 'An account with thousands of conversions a month wants the platform to learn the split.', answer: 4, why: 'Data-driven needs volume and learns from paths.' },
        { text: 'A small shop wants the simplest report of what closed each sale.', answer: 0, why: 'Last-click is the simplest closing view.' },
        { text: 'A team wants every touch in the journey to count equally.', answer: 2, why: 'Linear splits credit evenly.' }
      ] }
    ] },
    { title: 'Use case: Google Ads and Meta Ads', blocks: [
      { t: 'html', html: LMS.ul([
        "<b>Google Ads (search):</b> people are already looking, so CTR and conversion rates are higher and CPC is the key cost. Watch the search terms report to cut words that bring clicks but no sales.",
        "<b>Meta Ads (Instagram, Facebook):</b> people are scrolling, not searching, so the creative does the work. Watch CPM, CTR and frequency, and refresh creatives when frequency climbs and CTR drops.",
        "<b>Both:</b> compare channels on CPA and ROAS, not on clicks. A cheap click that never converts is the most expensive click of all."]) }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: ₹30,000 spent, 2,00,000 impressions, 3,000 clicks, 90 orders worth ₹1,08,000. Find CTR, CPC, CPM, CPA and ROAS.', a: "<p>CTR = 3,000 / 2,00,000 = 1.5%. CPC = ₹10. CPM = ₹150. CPA = 30,000 / 90 = ₹333.33. ROAS = 1,08,000 / 30,000 = 3.6.</p>" },
        { q: 'Distinguish reach, impressions and frequency.', a: "<p>Impressions count displays, reach counts unique people, and frequency is impressions divided by reach.</p>" },
        { q: 'Why can last-click attribution mislead a marketing team?', a: "<p>It gives all credit to the final touch, so awareness channels such as video or social look useless and get cut, which later shrinks the pool of buyers.</p>" },
        { q: 'What is break-even ROAS for a product with a 40% margin?', a: "<p>1 / 0.40 = 2.5. Below a ROAS of 2.5 the ads lose money.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p12-quiz', title: 'Lesson 9 quiz', questions: [
        { type: 'num', q: '5,00,000 impressions reached 2,00,000 people. What is the frequency?', answer: 2.5, tol: 0.01, why: '5,00,000 / 2,00,000.' },
        { type: 'num', q: '₹20,000 bought 4,00,000 impressions. What is the CPM in rupees?', answer: 50, why: '20,000 / 4,00,000 x 1,000.' },
        { type: 'num', q: '₹40,000 of ads brought ₹1,40,000 of revenue. ROAS?', answer: 3.5, tol: 0.01, why: '1,40,000 / 40,000.' },
        { q: 'Which model gives all credit to the touch that started the journey?', options: ['Last-click', 'First-click', 'Linear', 'Time-decay'], answer: 1, why: 'First touch gets 100%.' },
        { q: 'CTR is healthy but very few clicks turn into orders. Where should you look first?', options: ['The ad creative', 'The landing page and offer', 'The CPM', 'The reach'], answer: 1, why: 'The drop happens after the click.' }
      ] }
    ] }
  ]
});
