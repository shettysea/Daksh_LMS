LMS.lesson('fm1', {
  id: 'p8', minutes: 35,
  title: 'Marketing mix models: where did the sales come from?',
  intro: "The 4Ps frame every marketing decision. Media Mix Modelling then measures what each channel really contributed, accounts for carryover and saturation, and tells you where the next rupee should go.",
  sections: [
    { title: 'The 4Ps and their analytics', blocks: [
      { t: 'html', html: LMS.tbl(['P', 'Decisions', 'Analytics link'], [
        ['<b>Product</b>', 'Features, quality, range, branding', 'Conjoint, reviews, NPS'], ['<b>Price</b>', 'List price, discounts, tiers', 'Elasticity, WTP, dynamic pricing'],
        ['<b>Place</b>', 'Distribution, channels, availability', 'Store and channel performance'], ['<b>Promotion</b>', 'Advertising, offers, PR, digital', 'Campaign analytics, MMM']]) },
      { t: 'html', html: "<p><b>Media Mix Modelling (MMM)</b> uses regression on historical data to estimate how much each marketing channel contributes to sales, while controlling for price, seasonality, competition and distribution. It needs only aggregated weekly or monthly data, so it works without user-level tracking.</p><div class='formula'>Sales(t) = b0 + b1 x Adstock(TV) + b2 x Adstock(Digital) + b3 x Print + g x Controls + error</div>" }
    ] },
    { title: 'Adstock and diminishing returns', blocks: [
      { t: 'html', html: "<p><b>Adstock (carryover).</b> Advertising keeps working after the spend. Each period carries a decayed share of the previous period's effect.</p><div class='formula'>Adstock(t) = X(t) + lambda x Adstock(t-1),   0 <= lambda < 1</div><p>TV usually has a higher lambda than search ads, because awareness lingers while a search click is immediate.</p>" },
      { t: 'calc', title: 'Adstock decay', help: 'Spend 100 in week 1 and nothing after. Change lambda to see how long the effect lasts.', fields: [{ id: 'x', label: 'Week 1 spend', value: 100 }, { id: 'l', label: 'Lambda (0 to 0.95)', value: 0.5 }],
        outputs: [{ label: 'Week 1', fn: function (v) { return v.x; } }, { label: 'Week 2', fn: function (v) { return v.x * v.l; } }, { label: 'Week 3', fn: function (v) { return v.x * v.l * v.l; } }, { label: 'Week 4', fn: function (v) { return v.x * Math.pow(v.l, 3); } },
          { label: 'Total effect (all weeks)', fn: function (v) { return v.x / (1 - v.l); }, note: 'spend / (1 - lambda)' }],
        takeaway: 'With lambda 0.5: 100, 50, 25, 12.5. Total effect is 200, double the spend. Raise lambda to 0.8 and the total becomes 500.' },
      { t: 'html', html: "<p><b>Diminishing returns (saturation).</b> Each extra rupee in one channel adds less than the one before. It is modelled with a concave curve such as response = a x (1 - e^(-b x spend)), or a Hill function. This is why the best plan spreads budget across channels instead of putting everything in the best one.</p>" },
      { t: 'calc', title: 'Saturation curve', help: 'Response = a x (1 - e^(-b x spend)). Watch the gain from doubling spend.', fields: [{ id: 'a', label: 'a (max response)', value: 1000 }, { id: 'b', label: 'b (speed, e.g. 0.02)', value: 0.02 }, { id: 's', label: 'Spend (₹ lakh)', value: 50 }],
        outputs: [{ label: 'Response at spend', fn: function (v) { return v.a * (1 - Math.exp(-v.b * v.s)); } }, { label: 'Response at double spend', fn: function (v) { return v.a * (1 - Math.exp(-v.b * 2 * v.s)); } },
          { label: 'Gain from doubling', fn: function (v) { return v.a * (Math.exp(-v.b * v.s) - Math.exp(-v.b * 2 * v.s)); } }],
        takeaway: 'Doubling spend from 50 to 100 lifts response from 632 to 865, a gain of 233, far less than the first 632. That is saturation.' }
    ] },
    { title: 'ROI and budget reallocation', blocks: [
      { t: 'html', html: "<div class='formula'>ROI(channel) = (Incremental revenue or margin from channel - Spend) / Spend</div><p>The model gives each channel's contribution. Compare <b>marginal ROI</b> (the return on the next rupee), not just average ROI. Shift budget from low marginal ROI channels to high ones until they equalise. This is the prescriptive step.</p>" },
      { t: 'calc', title: 'Channel ROI', fields: [{ id: 'r', label: 'Incremental revenue (₹ lakh)', value: 90 }, { id: 's', label: 'Spend (₹ lakh)', value: 60 }],
        outputs: [{ label: 'ROI', fn: function (v) { return (v.r - v.s) / v.s; }, fmt: 'pct' }], takeaway: '(90 - 60) / 60 = 50% return on spend.' },
      { t: 'callout', kind: 'tip', title: 'Use case: HDFC Bank campaign budget', html: "<p>Weekly lead and card-issuance data against spend on TV, digital, print and branch promotion. MMM shows TV drives awareness with long carryover, search drives conversions with short carryover and print saturates early. Budget is reallocated accordingly before the next quarter.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Explain adstock and diminishing returns in Media Mix Modelling.', a: "<p>Adstock captures carryover: this week's effect includes a decayed share of last week's. Diminishing returns means each extra rupee in a channel adds less, modelled by a concave response curve.</p>" },
        { q: 'Justify why marketers use MMM. Explain its components (8 to 10 marks).', a: "<p>It measures channel contribution from aggregate data without user tracking and controls for price, seasonality and competition. Components: regression, adstock, saturation curves, controls, ROI by channel and budget optimisation using marginal ROI.</p>" },
        { q: 'Why compare marginal ROI and not just average ROI?', a: "<p>Average ROI tells you what the past spend earned. Marginal ROI tells you what the next rupee will earn, which is the budget decision.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p8-quiz', title: 'Lesson 8 quiz', questions: [
        { type: 'num', q: 'Lambda = 0.5, spend 100 in week 1 only. Adstock in week 3?', answer: 25, why: '100 x 0.5 x 0.5.' },
        { type: 'num', q: 'Revenue ₹90 lakh from ₹60 lakh spend. ROI as a percentage?', answer: 50, unit: '%', why: '(90 - 60) / 60.' },
        { q: 'Which channel usually has the highest lambda?', options: ['Search ads', 'TV', 'Coupon SMS', 'Email'], answer: 1, why: 'Awareness from TV lingers.' },
        { q: 'MMM mainly needs:', options: ['User-level cookies', 'Aggregated weekly or monthly data', 'Survey only', 'Social handles'], answer: 1, why: 'It works at aggregate level.' },
        { q: 'The optimal budget is reached when:', options: ['All money goes to the best channel', 'Marginal ROI is equal across channels', 'TV is dropped', 'Spend is equal'], answer: 1, why: 'No move can improve total return.' }
      ] }
    ] }
  ]
});
