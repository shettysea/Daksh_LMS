LMS.lesson('fm2', {
  id: 'p5', minutes: 35,
  title: 'Customer journey and conversion analysis',
  intro: "Real customers do not walk a straight funnel. They bounce between ads, search, reviews and apps. Learn to map that journey, track it in GA4, and raise the conversion rate with a disciplined CRO process.",
  sections: [
    { title: 'Mapping the journey', blocks: [
      { t: 'html', html: "<p>A <b>touchpoint</b> is any moment the customer meets the brand: an ad, a search result, a review, the website, the app, a WhatsApp message, a store visit, a delivery. A <b>customer journey map</b> lays these out by stage and adds what the customer does, thinks and feels at each step, plus the pain points.</p>" + LMS.tbl(['Stage', 'Touchpoints', 'Customer thought', 'Pain point to fix'], [
        ['Discover', 'Instagram reel, friend referral', 'That looks interesting', 'Ad does not show price'],
        ['Research', 'Google search, YouTube review, comparison site', 'Is it better than the other one?', 'Specs hard to compare on mobile'],
        ['Buy', 'Website, app, checkout', 'Is the final price fair? Will delivery be quick?', 'Delivery date shown only at the last step'],
        ['Use and return', 'Delivery, onboarding email, support chat', 'How do I set it up?', 'No setup guide in the box']]) },
      { t: 'html', html: "<p><b>Tracking it in GA4:</b> Google Analytics 4 records events (page_view, view_item, add_to_cart, purchase). Its Explore section has a <b>funnel exploration</b> to see drop-off between chosen steps and a <b>path exploration</b> to see the actual sequence of pages or events users take, forwards from an entry point or backwards from a goal such as purchase.</p>" }
    ] },
    { title: 'Micro and macro conversions', blocks: [
      { t: 'html', html: "<p>A <b>macro conversion</b> is the main goal of the site, such as a purchase, a loan application or a paid sign-up. A <b>micro conversion</b> is a smaller step that signals progress, such as a newsletter sign-up, a video watched or a product added to a wishlist. Micro conversions matter because they happen far more often, so they show problems early.</p>" },
      { t: 'classify', id: 'fm2p5-conv', title: 'Micro or macro?', prompt: 'For an online furniture store, this is a:', categories: ['Micro conversion', 'Macro conversion'], items: [
        { text: 'Order placed and paid', answer: 1, why: 'The main business goal.' },
        { text: 'Room planner tool used', answer: 0, why: 'A sign of interest, not the goal.' },
        { text: 'Sofa saved to wishlist', answer: 0, why: 'A step toward purchase.' },
        { text: 'Newsletter sign-up', answer: 0, why: 'Builds a relationship, no sale yet.' },
        { text: 'Paid design consultation booked', answer: 1, why: 'A paid service is a main goal.' }
      ] }
    ] },
    { title: 'The core conversion metrics', blocks: [
      { t: 'html', html: LMS.tbl(['Metric', 'Formula', 'What it tells you'], [
        ['<b>Conversion rate</b>', 'Conversions / sessions (or users) x 100', 'How well the site turns visits into goals'],
        ['<b>Bounce rate</b>', 'In GA4: sessions that were not engaged / all sessions', 'How many leave without engaging'],
        ['<b>Engagement rate</b>', 'Engaged sessions / all sessions (= 1 - bounce rate in GA4)', 'Share of meaningful visits'],
        ['<b>Exit rate</b>', 'Exits from a page / views of that page', 'Which page people leave from'],
        ['<b>Average session duration</b>', 'Total session time / sessions', 'Depth of interest, read with care']]) +
        "<p>GA4 counts a session as engaged if it lasts more than 10 seconds, has a conversion event, or has at least two page or screen views. Bounce is different from exit: every bounce is an exit, but an exit can come after ten pages.</p>" },
      { t: 'calc', title: 'Conversion dashboard', help: 'Defaults: one month on an insurance comparison site.', fields: [
        { id: 's', label: 'Sessions', value: 20000 }, { id: 'e', label: 'Engaged sessions', value: 11000 }, { id: 'c', label: 'Conversions (policies bought)', value: 500 },
        { id: 'pv', label: 'Views of the quote page', value: 5000 }, { id: 'x', label: 'Exits from the quote page', value: 1500 }],
        outputs: [
          { label: 'Conversion rate', fn: function (v) { return v.c / v.s; }, fmt: 'pct' },
          { label: 'Engagement rate', fn: function (v) { return v.e / v.s; }, fmt: 'pct' },
          { label: 'Bounce rate', fn: function (v) { return 1 - v.e / v.s; }, fmt: 'pct' },
          { label: 'Conversion rate of engaged sessions', fn: function (v) { return v.c / v.e; }, fmt: 'pct' },
          { label: 'Exit rate of quote page', fn: function (v) { return v.x / v.pv; }, fmt: 'pct' }],
        takeaway: 'Conversion is 2.5% overall but 4.55% among engaged sessions. With a 45% bounce rate and 30% of quote-page viewers leaving from it, the landing experience and the quote page are the places to test first.' }
    ] },
    { title: 'Conversion rate optimisation (CRO)', blocks: [
      { t: 'stepper', title: 'The CRO loop', help: 'CRO is a loop, not a one-off redesign.', steps: [
        { title: 'Research', text: 'Find where and why users drop: funnel and path reports, heatmaps, session recordings, surveys.', example: 'Recordings show users scrolling up and down the quote page looking for the claim settlement ratio.' },
        { title: 'Hypothesis', text: 'Write it as: if we change X for segment Y, metric Z will improve because of reason R.', example: 'If we show the claim settlement ratio next to each quote, mobile quote-to-purchase will rise because trust is the blocker.' },
        { title: 'Prioritise', text: 'Score ideas on impact, confidence and ease (ICE) and run the best first.', example: 'Impact 8, confidence 7, ease 9 beats a full page redesign scoring 9, 5, 2.' },
        { title: 'Test', text: 'Run an A/B test with a fixed sample size and duration (Lesson 6).', example: 'Two weeks, 50/50 split, mobile users only.' },
        { title: 'Learn and roll out', text: 'Ship the winner, record the result, and feed the learning into the next hypothesis.', example: 'Trust signals worked, so test them on the checkout page next.' }
      ] }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: 40,000 sessions, 26,000 engaged, 1,200 conversions. Find conversion rate, engagement rate and bounce rate.', a: "<p>Conversion 3%, engagement 65%, bounce 35%.</p>" },
        { q: 'Differentiate bounce rate and exit rate.', a: "<p>Bounce rate measures sessions that did not engage at all. Exit rate measures the share of a page's views that were the last in a session, whatever happened before.</p>" },
        { q: 'Explain the customer journey map and how GA4 helps track it (5 marks).', a: "<p>Stages, touchpoints, thoughts and pain points; then GA4 events, funnel exploration and path exploration.</p>" }
      ] },
      { t: 'quiz', id: 'fm2p5-quiz', title: 'Lesson 5 quiz', questions: [
        { type: 'num', q: '8,000 sessions and 200 purchases. Conversion rate in percent?', answer: 2.5, why: '200 / 8,000.' },
        { type: 'num', q: 'Engagement rate is 62%. GA4 bounce rate in percent?', answer: 38, why: '1 - 0.62.' },
        { q: 'A newsletter sign-up on an e-commerce site is a:', options: ['Macro conversion', 'Micro conversion', 'Bounce', 'Exit'], answer: 1, why: 'A step toward the main goal.' },
        { q: 'Which GA4 report shows the sequence of pages users actually take?', options: ['Path exploration', 'Realtime', 'Demographics', 'Tech overview'], answer: 0, why: 'It traces paths forward or backward from a point.' },
        { q: 'In ICE prioritisation, I, C and E stand for:', options: ['Income, cost, effort', 'Impact, confidence, ease', 'Idea, change, effect', 'Insight, conversion, engagement'], answer: 1, why: 'Score each idea on all three.' }
      ] }
    ] }
  ]
});
