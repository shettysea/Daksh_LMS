LMS.lesson('fm1', {
  id: 'p7', minutes: 35,
  title: 'Pricing strategies and price elasticity',
  intro: "What should we charge? Compare the four pricing strategies, then learn price elasticity, the one number that tells you whether a price rise will make or lose money.",
  sections: [
    { title: 'Four pricing strategies', blocks: [
      { t: 'html', html: LMS.tbl(['Strategy', 'Logic', 'Strength', 'Risk'], [
        ['<b>Cost-based (cost-plus)</b>', 'Price = unit cost + markup', 'Simple, guarantees margin per unit', 'Ignores customer value and competitors'],
        ['<b>Value-based</b>', 'Price set on willingness to pay (WTP)', 'Captures the value created, high margin', 'Needs research (surveys, conjoint)'],
        ['<b>Competitive</b>', 'Benchmark against rivals and match, undercut or premium', 'Market-aware', 'Price wars, ignores own costs'],
        ['<b>Dynamic</b>', 'Price changes in real time by demand, time and user segment', 'Maximises revenue, clears inventory', 'Fairness backlash, needs data and systems']]) +
        "<p><b>WTP</b> is the maximum a customer will pay. <b>Consumer surplus</b> = WTP minus price paid. Value-based pricing tries to move price closer to each segment's WTP.</p><div class='formula'>Cost-plus price = Unit cost x (1 + markup %)</div>" },
      { t: 'calc', title: 'Cost-plus pricer', fields: [{ id: 'c', label: 'Unit cost (₹)', value: 400 }, { id: 'm', label: 'Markup (%)', value: 25 }],
        outputs: [{ label: 'Selling price', fmt: 'inr', fn: function (v) { return v.c * (1 + v.m / 100); } }, { label: 'Profit per unit', fmt: 'inr', fn: function (v) { return v.c * v.m / 100; } }],
        takeaway: '₹400 cost with a 25% markup gives ₹500.' }
    ] },
    { title: 'Price elasticity of demand', blocks: [
      { t: 'html', html: "<div class='formula'>Ed = % change in quantity demanded / % change in price</div>" + LMS.tbl(['Absolute Ed', 'Type', 'Meaning', 'Pricing move'], [
        ['Greater than 1', '<b>Elastic</b>', 'Quantity falls proportionally more than price rises', 'Cutting price raises revenue'],
        ['Equal to 1', '<b>Unit elastic</b>', 'Revenue unchanged', 'Hold'],
        ['Less than 1', '<b>Inelastic</b>', 'Quantity falls proportionally less', 'Raising price raises revenue']]) +
        "<p>Elasticity is negative for normal goods, so it is usually quoted as an absolute value. In practice you estimate it with a log-log regression, ln(Q) = a + b x ln(P) + controls. The coefficient b is the elasticity directly (Practical 4).</p>" },
      { t: 'calc', title: 'Elasticity and revenue lab', help: 'Enter the price change and the quantity fall as positive percentages. Defaults: price up 10%, quantity down 20%.', fields: [{ id: 'dp', label: 'Price rise (%)', value: 10 }, { id: 'dq', label: 'Quantity fall (%)', value: 20 }],
        outputs: [{ label: 'Absolute elasticity', fn: function (v) { return v.dq / v.dp; } },
          { label: 'Type', fn: function (v) { var e = v.dq / v.dp; return e > 1 ? 'Elastic' : e < 1 ? 'Inelastic' : 'Unit elastic'; } },
          { label: 'New revenue index (old = 100)', fn: function (v) { return 100 * (1 + v.dp / 100) * (1 - v.dq / 100); } },
          { label: 'Verdict', fn: function (v) { var r = (1 + v.dp / 100) * (1 - v.dq / 100); return r < 1 ? 'Price rise lost revenue' : r > 1 ? 'Price rise gained revenue' : 'No change'; } }],
        takeaway: 'Ed = 2, so demand is elastic. Revenue index = 1.10 x 0.80 = 88, a 12% fall. A price rise was the wrong call. Try quantity fall 5% to see an inelastic case.' },
      { t: 'tabs', title: 'Use cases', tabs: [
        { label: 'Ola and Uber surge', html: "<p>The price multiplier rises when requests exceed available drivers, which cuts marginal demand and pulls in supply. Efficient, but draws regulatory and fairness criticism.</p>" },
        { label: 'OTT subscription tiers', html: "<p>Mobile-only, standard and premium plans with different prices and features segment customers by willingness to pay. This is price discrimination.</p>" }
      ] }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: price rises from ₹80 to ₹88 and weekly sales fall from 1,000 to 850. Compute elasticity and the revenue change.', a: "<p>Price +10%, quantity -15%, elasticity -1.5 (elastic). Revenue goes from ₹80,000 to ₹74,800, a 6.5% fall.</p>" },
        { q: 'Discuss the pricing strategies with examples and explain price elasticity of demand (8 to 10 marks).', a: "<p>Cover cost-plus, value-based, competitive and dynamic with one example each (cost-plus, OTT tiers, rival matching, Ola surge). Then define elasticity, the three types and what each means for a price change.</p>" },
        { q: 'Why is value-based pricing harder than cost-plus?', a: "<p>It needs evidence of willingness to pay, through surveys or conjoint. Cost is on your books, WTP is in customers' heads.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p7-quiz', title: 'Lesson 7 quiz', questions: [
        { type: 'num', q: 'Unit cost ₹400 and markup 25%. Selling price in rupees?', answer: 500, why: '400 x 1.25.' },
        { type: 'num', q: 'Price up 10%, quantity down 20%. Absolute elasticity?', answer: 2, why: '20 / 10 = 2.' },
        { q: 'Absolute elasticity of 0.5 means demand is:', options: ['Elastic', 'Inelastic', 'Unit elastic', 'Perfectly elastic'], answer: 1, why: 'Below 1 is inelastic, so a price rise raises revenue.' },
        { q: 'Surge pricing is an example of:', options: ['Cost-based', 'Value-based only', 'Dynamic pricing', 'Fixed pricing'], answer: 2, why: 'Prices move in real time with demand.' },
        { q: 'The log-log regression coefficient on price gives:', options: ['Revenue', 'Elasticity', 'Markup', 'WTP'], answer: 1, why: 'In ln(Q) on ln(P), the slope is the elasticity.' }
      ] }
    ] }
  ]
});
