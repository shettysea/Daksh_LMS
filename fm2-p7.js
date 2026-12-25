LMS.lesson('fm2', {
  id: 'p7', minutes: 40,
  title: 'Campaign effectiveness: lift, holdouts and uplift',
  intro: "A campaign that sold a lot is not the same as a campaign that worked. Some of those customers would have bought anyway. Learn to measure the sales a campaign actually caused, and to target the people it can actually move.",
  sections: [
    { title: 'Pick the KPI that matches the goal', blocks: [
      { t: 'html', html: LMS.tbl(['Campaign goal', 'Primary KPI', 'Supporting KPIs'], [
        ['Awareness (new launch)', 'Reach, ad recall lift, branded search volume', 'Frequency, CPM, video completion rate'],
        ['Consideration', 'Site visits, engagement rate, leads', 'CTR, CPC, time on site'],
        ['Conversion (sale)', 'Conversions, CPA, ROAS', 'Conversion rate, AOV'],
        ['Retention (win-back)', 'Reactivation rate, repeat purchase rate', 'Churn rate, CLV of reactivated customers']]) +
        "<p>Agree the KPI before launch. Choosing it afterwards invites picking whichever number looks good.</p>" }
    ] },
    { title: 'Pre-post versus holdout', blocks: [
      { t: 'html', html: "<p><b>Pre-post comparison</b> looks at sales before and after the campaign. It is easy, but anything else that changed at the same time, such as a festival, a price cut or a competitor's stock-out, gets credited to the campaign.</p><p>A <b>holdout (control) group</b> is a random slice of the target audience that does not receive the campaign. Everything else is the same, so the gap between the two groups is the <b>incremental</b> effect.</p><div class='formula'>Incremental rate = test conversion rate - holdout conversion rate<br>Incremental conversions = incremental rate x test group size<br>Relative lift = incremental rate / holdout rate</div>" },
      { t: 'calc', title: 'Incrementality calculator', help: 'Defaults: a bank sends a credit card upgrade offer by SMS and email.', fields: [
        { id: 'nt', label: 'Customers who got the campaign', value: 50000 }, { id: 'ct', label: 'Conversions in that group', value: 1500 },
        { id: 'nh', label: 'Customers held out', value: 10000 }, { id: 'ch', label: 'Conversions in holdout', value: 200 },
        { id: 'cost', label: 'Campaign cost (₹)', value: 100000 }, { id: 'val', label: 'Value per conversion (₹)', value: 1000 }],
        outputs: [
          { label: 'Test conversion rate', fn: function (v) { return v.ct / v.nt; }, fmt: 'pct' },
          { label: 'Holdout conversion rate', fn: function (v) { return v.ch / v.nh; }, fmt: 'pct' },
          { label: 'Relative lift', fn: function (v) { return (v.ct / v.nt - v.ch / v.nh) / (v.ch / v.nh); }, fmt: 'pct' },
          { label: 'Incremental conversions', fn: function (v) { return (v.ct / v.nt - v.ch / v.nh) * v.nt; } },
          { label: 'Cost per incremental conversion', fn: function (v) { return v.cost / ((v.ct / v.nt - v.ch / v.nh) * v.nt); }, fmt: 'inr' },
          { label: 'Incremental ROAS', fn: function (v) { return (v.ct / v.nt - v.ch / v.nh) * v.nt * v.val / v.cost; } }],
        takeaway: 'The campaign group converted at 3% and the holdout at 2%. Only 500 of the 1,500 conversions were caused by the campaign. The rest would have happened anyway. Cost per incremental conversion is ₹200 and incremental ROAS is 5.' },
      { t: 'callout', kind: 'tip', title: 'Holdouts at scale', html: "<p>Big platforms run this as a lift study: Meta's conversion lift and Google's lift measurement hold back a random group from seeing the ads. CRM teams do the same by keeping 5% to 10% of each send list as a holdout.</p>" }
    ] },
    { title: 'Uplift modelling', blocks: [
      { t: 'html', html: "<p>A churn or response model predicts who will buy. An <b>uplift model</b> predicts who will buy <b>because of</b> the campaign. It compares predicted response with and without the treatment for each customer, and sorts the base into four groups:</p>" + LMS.tbl(['Group', 'If contacted', 'If not contacted', 'Action'], [
        ['<b>Persuadables</b>', 'Buy', 'Do not buy', 'Target: this is where the campaign earns'],
        ['<b>Sure things</b>', 'Buy', 'Buy', 'Do not spend: they buy anyway'],
        ['<b>Lost causes</b>', 'Do not buy', 'Do not buy', 'Do not spend'],
        ['<b>Sleeping dogs</b>', 'Do not buy, or leave', 'Buy or stay', 'Never contact: the campaign hurts']]) },
      { t: 'classify', id: 'fm2p7-uplift', title: 'Name the uplift group', prompt: 'This customer is a:', categories: ['Persuadable', 'Sure thing', 'Lost cause', 'Sleeping dog'], items: [
        { text: 'Renews the gym plan every year on the same date, offer or no offer.', answer: 1, why: 'Buys anyway, so a discount is wasted.' },
        { text: 'Forgot about the subscription; a reminder call prompts them to cancel it.', answer: 3, why: 'Contact made things worse.' },
        { text: 'Was undecided about upgrading and does upgrade after a 20% offer.', answer: 0, why: 'The campaign changed the outcome.' },
        { text: 'Has moved to another city and will not buy whatever you send.', answer: 2, why: 'No campaign changes this.' }
      ] }
    ] },
    { title: 'Attribution across channels', blocks: [
      { t: 'html', html: "<p>Holdouts measure one campaign. When many channels run at once, teams combine three tools: <b>multi-touch attribution</b> splits credit between touches in a journey (last-click, first-click, linear, time-decay, data-driven, covered in Module 1, Lesson 9), <b>marketing mix models</b> estimate each channel's effect from weekly sales (Module 1, Lesson 8), and <b>lift tests</b> check both against a controlled experiment.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: 80,000 customers got an offer and 4,000 bought; 20,000 held out and 600 bought. Find incremental conversions and relative lift.', a: "<p>Test 5%, holdout 3%. Incremental rate 2 points, so 0.02 x 80,000 = 1,600 incremental conversions. Relative lift = 2 / 3 = 66.67%.</p>" },
        { q: 'Why is a pre-post comparison weaker than a holdout?', a: "<p>Pre-post credits the campaign with everything else that changed over time. A holdout runs at the same time, so only the campaign differs.</p>" },
        { q: 'Explain uplift modelling and its four customer groups (5 marks).', a: "<p>Define uplift as the change in purchase probability caused by treatment, then the four groups with the action for each.</p>" }
      ] },
      { t: 'quiz', id: 'fm2p7-quiz', title: 'Lesson 7 quiz', questions: [
        { type: 'num', q: 'Test group converts at 4%, holdout at 3%. Relative lift in percent (2 decimals)?', answer: 33.33, tol: 0.01, why: '1 / 3.' },
        { type: 'num', q: 'Incremental rate is 1 point on a test group of 30,000. Incremental conversions?', answer: 300, why: '0.01 x 30,000.' },
        { q: 'Which group should a retention campaign never contact?', options: ['Persuadables', 'Sure things', 'Lost causes', 'Sleeping dogs'], answer: 3, why: 'Contact makes them leave.' },
        { q: 'A holdout group is:', options: ['The best customers', 'A random group that does not get the campaign', 'Customers who complained', 'The test group'], answer: 1, why: 'It shows what would have happened without the campaign.' },
        { q: 'The main KPI of an awareness campaign is closest to:', options: ['CPA', 'Reach and ad recall', 'Repeat purchase rate', 'Cart abandonment'], answer: 1, why: 'Awareness is about being seen and remembered.' }
      ] }
    ] }
  ]
});
