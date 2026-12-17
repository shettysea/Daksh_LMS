LMS.lesson('m4', {
  id: 'p5', minutes: 45,
  title: 'Sentiment analysis and campaign evaluation',
  intro: 'What do people feel, and did the campaign work? Learn how sentiment is scored, where machines get it wrong, and how to judge a campaign against its goals.',
  sections: [
    { title: 'How sentiment analysis works', blocks: [
      { t: 'html', html: '<p>Sentiment analysis labels text as positive, negative or neutral. Three families of method exist.</p>' + LMS.tbl(['Method', 'How', 'Strength', 'Weakness'], [['<b>Lexicon (word list)</b>', 'Count positive and negative words, handle "not"', 'Simple, transparent, free', 'Misses sarcasm, slang, local languages'], ['<b>Machine learning classifier</b>', 'Learned from labelled examples', 'Better in the domain it was trained on', 'Needs labelled data. Fails elsewhere'], ['<b>Large language model</b>', 'Prompted to judge tone and give reasons', 'Handles context and mixed languages well', 'Can be inconsistent. Check a sample by hand']]) +
        '<p>Try the simple word-list method below. Edit the comments, add your own, and note where it fails: sarcasm, mixed positive and negative words, Hinglish, and emojis.</p>' },
      { t: 'sentimentLab', title: 'Sentiment lab', comments: 'Love this series, the finale was amazing 🔥\nWorst ending ever, total waste of time\nNot good at all, boring and slow\nThe music was great but the plot was bad\nYeah right, "great acting" lol 🙄\nbakwas ending, faltu\nok watched it\nAbsolutely brilliant, will recommend to everyone\nDidn\'t love it, not worth the subscription\nMast show yaar, zabardast acting' },
      { t: 'callout', kind: 'warn', title: 'Where machines fail', html: '<ul><li><b>Sarcasm:</b> "Great, another delay" is negative with a positive word.</li><li><b>Mixed feelings:</b> "Loved the music, hated the plot" is both.</li><li><b>Language:</b> Hinglish, Marathi in Roman letters, slang change quickly.</li><li><b>Domain words:</b> "killer" is positive for a thriller review and negative in a crime report.</li><li><b>Neutral news:</b> "Prices fell sharply" is neutral reporting, negative for a seller.</li></ul><p>Always read a random sample of 50 posts and measure how often the tool agrees with you before reporting percentages.</p>' }
    ] },
    { title: 'Reading sentiment numbers', blocks: [
      { t: 'calc', title: 'Net sentiment', fields: [{ id: 'p', label: 'Positive mentions', value: 1800 }, { id: 'n', label: 'Negative mentions', value: 700 }, { id: 'u', label: 'Neutral mentions', value: 1500 }],
        outputs: [{ label: 'Total', fn: function (v) { return v.p + v.n + v.u; } }, { label: 'Positive share', fn: function (v) { var t = v.p + v.n + v.u; return t ? v.p / t : 0; }, fmt: 'pct' }, { label: 'Negative share', fn: function (v) { var t = v.p + v.n + v.u; return t ? v.n / t : 0; }, fmt: 'pct' }, { label: 'Net sentiment score (pos% minus neg%)', fn: function (v) { var t = v.p + v.n + v.u; return t ? (v.p - v.n) / t * 100 : 0; } }],
        takeaway: 'A net sentiment of +27.5 reads as a mostly warm reception. Compare it against a baseline: your last campaign and your rivals.' },
      { t: 'html', html: '<h4>Rules for reporting sentiment</h4>' + LMS.ul(['Report the <b>volume and the share</b>, never the share alone (90% positive of 20 posts is nothing).', 'Break it down by <b>theme</b>: "Plot is 70% negative, music is 90% positive" is more useful than one number.', 'Compare against a <b>benchmark</b>, not in isolation.', 'Show <b>examples</b>: three real quotes per theme (with the account hidden if private).', 'Note the <b>method and its error rate</b>.', 'Watch for <b>bot-driven</b> waves of identical text.']) }
    ] },
    { title: 'Campaign evaluation', blocks: [
      { t: 'html', html: '<p>Evaluate against the goal you set before the campaign began. If there was no goal, there is nothing to judge.</p>' + LMS.tbl(['Goal', 'Primary metrics', 'Secondary metrics'], [['Awareness', 'Reach, impressions, video views, share of voice, branded search', 'CPM, frequency'], ['Engagement', 'Engagement rate, shares, saves, comments, completion', 'Sentiment, UGC count'], ['Consideration', 'Clicks, CTR, landing page visits, time on site', 'CPC, bounce rate'], ['Conversion', 'Sign-ups, ticket sales, subscriptions, app installs', 'CPA, conversion rate, ROAS'], ['Advocacy', 'Referrals, positive mentions, repeat viewers', 'NPS, retention']]) },
      { t: 'html', html: '<h4>Evaluation framework: five checks</h4>' + LMS.ol(['<b>Goal and target:</b> what number would have counted as success?', '<b>Result vs target:</b> actual versus goal, in percent.', '<b>Benchmark:</b> versus last campaign, versus your normal week, versus competitors.', '<b>Efficiency:</b> cost per result. Spend alone means nothing.', '<b>Learning:</b> which creative, audience, time or platform worked, and what will you change?']) },
      { t: 'calc', title: 'Campaign scorecard', help: 'A film promotion with a goal of 5,000 ticket-link clicks.', fields: [{ id: 'goal', label: 'Goal: link clicks', value: 5000 }, { id: 'clicks', label: 'Actual clicks', value: 6200 }, { id: 'spend', label: 'Spend (Rs)', value: 90000 }, { id: 'last', label: 'Last campaign clicks', value: 4300 }, { id: 'lspend', label: 'Last campaign spend (Rs)', value: 70000 }],
        outputs: [{ label: 'Result vs goal', fn: function (v) { return v.goal ? v.clicks / v.goal : 0; }, fmt: 'pct' }, { label: 'Cost per click (Rs)', fn: function (v) { return v.clicks ? v.spend / v.clicks : 0; }, fmt: 'inr' }, { label: 'Last campaign cost per click (Rs)', fn: function (v) { return v.lspend && v.last ? v.lspend / v.last : 0; }, fmt: 'inr' }, { label: 'Clicks growth vs last', fn: function (v) { return v.last ? (v.clicks - v.last) / v.last : 0; }, fmt: 'pct' }],
        takeaway: 'Clicks beat the goal (124%) and grew 44% on the last campaign, and the cost per click fell from Rs 16.3 to Rs 14.5. More results for less cost per result.' },
      { t: 'callout', kind: 'tip', title: 'Attribution in one paragraph', html: '<p>Many things push a viewer to act. The last click gets the credit by default, which undervalues awareness posts. Use UTM tags, ask "how did you hear about us" in forms, and compare periods with and without the campaign. Be honest in the report that attribution is an estimate.</p>' }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'classify', id: 'm4p5-goal', title: 'Match the metric to the goal', prompt: 'Which goal does this metric best judge?', categories: ['Awareness', 'Engagement', 'Conversion'], items: [
        { text: 'Reach and video views', answer: 0, why: 'How many saw it.' },
        { text: 'Shares and saves per reach', answer: 1, why: 'Response to content.' },
        { text: 'Tickets bought from the link', answer: 2, why: 'The goal action.' },
        { text: 'Share of voice', answer: 0, why: 'Visibility in the category.' },
        { text: 'Comments and replies rate', answer: 1, why: 'Conversation.' },
        { text: 'Cost per sign-up', answer: 2, why: 'Efficiency of conversions.' }
      ] },
      { t: 'quiz', id: 'm4p5-quiz', title: 'Lesson 5 quiz', questions: [
        { type: 'num', q: '60 positive, 20 negative, 20 neutral out of 100. Net sentiment?', answer: 40, tol: 0.01, why: '60% - 20% = 40.' },
        { q: 'Sarcasm is a problem for:', options: ['Word-list methods', 'Counting likes', 'Pivots', 'Dashboards'], answer: 0, why: 'Positive words used negatively fool them.' },
        { q: 'Before judging a campaign you need:', options: ['A big budget', 'A goal set in advance', 'More followers', 'A new logo'], answer: 1, why: 'Without a goal there is no success measure.' },
        { type: 'num', q: 'Goal 5,000 clicks, actual 4,000. Result vs goal in percent?', answer: 80, tol: 0.01, unit: '%', why: '4000 / 5000.' },
        { q: 'Reporting "90% positive" is weak because:', options: ['90 is too high', 'You may have only a handful of posts', 'Positive is bad', 'Neutral is better'], answer: 1, why: 'Always give the volume.' }
      ] }
    ] }
  ]
});
