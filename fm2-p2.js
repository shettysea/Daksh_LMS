LMS.lesson('fm2', {
  id: 'p2', minutes: 40,
  title: 'Customer lifetime value and acquisition cost',
  intro: "How much is a customer worth over the whole relationship, and how much can you afford to spend to win one? CLV and CAC answer the two questions every growth team argues about.",
  sections: [
    { title: 'Simple CLV', blocks: [
      { t: 'html', html: "<p><b>Customer lifetime value (CLV)</b> is the total value a customer brings over the relationship. The syllabus form builds it from three habits of the customer:</p><div class='formula'>CLV = Average order value (AOV) x purchase frequency per year x lifespan in years<br>Net CLV = CLV x gross margin - CAC</div>" +
        "<p>Always ask whether a CLV figure is <b>revenue</b> or <b>margin</b>. Revenue CLV flatters the number. Decisions about how much to spend should use margin CLV, because you pay for acquisition out of profit, not sales.</p>" },
      { t: 'calc', title: 'CLV and CAC calculator', help: 'Defaults: a D2C skincare brand selling online.', fields: [
        { id: 'aov', label: 'Average order value (₹)', value: 800 }, { id: 'f', label: 'Orders per year', value: 6 }, { id: 'y', label: 'Lifespan (years)', value: 3 },
        { id: 'm', label: 'Gross margin (%)', value: 30 }, { id: 'cac', label: 'CAC (₹ per new customer)', value: 1500 }],
        outputs: [
          { label: 'Revenue CLV', fn: function (v) { return v.aov * v.f * v.y; }, fmt: 'inr' },
          { label: 'Margin CLV', fn: function (v) { return v.aov * v.f * v.y * v.m / 100; }, fmt: 'inr' },
          { label: 'Net CLV (margin CLV - CAC)', fn: function (v) { return v.aov * v.f * v.y * v.m / 100 - v.cac; }, fmt: 'inr' },
          { label: 'CLV to CAC ratio', fn: function (v) { return v.aov * v.f * v.y * v.m / 100 / v.cac; } },
          { label: 'Payback (months)', fn: function (v) { return v.cac / (v.aov * v.f * v.m / 100 / 12); }, note: 'CAC / monthly margin per customer' },
          { label: 'Verdict', fn: function (v) { var r = v.aov * v.f * v.y * v.m / 100 / v.cac; return r < 1 ? 'Losing money on each customer' : r < 3 ? 'Profitable but thin' : r <= 5 ? 'Healthy' : 'Possibly under-investing in growth'; } }],
        takeaway: 'Revenue CLV is ₹14,400 but margin CLV is ₹4,320. After ₹1,500 CAC, net CLV is ₹2,820 and the ratio is 2.88, just under the 3 to 1 rule of thumb. CAC pays back in about 12.5 months.' }
    ] },
    { title: 'CAC and the 3 to 1 rule', blocks: [
      { t: 'html', html: "<div class='formula'>CAC = total acquisition spend in a period / new customers won in that period</div>" +
        "<p>Acquisition spend includes ads, agency fees, sales salaries and joining offers, not just media. Keep existing-customer marketing out of it.</p>" + LMS.tbl(['CLV to CAC', 'Reading', 'Action'], [
        ['Below 1', 'Every new customer destroys value', 'Cut spend, fix retention or price first'],
        ['1 to 3', 'Profitable but thin', 'Improve retention or margin before scaling'],
        ['About 3', 'The common benchmark for a healthy business', 'Scale what works'],
        ['Above 5', 'Very efficient, maybe too cautious', 'Test spending more to grow faster']]) +
        "<p>The 3 to 1 figure is a startup rule of thumb, not a law. A cash-poor business also cares about <b>payback</b>: a ratio of 4 that takes three years to pay back can still run out of cash.</p>" }
    ] },
    { title: 'Discounted CLV', blocks: [
      { t: 'html', html: "<p>Money received in year three is worth less than money today, and not every customer stays. The discounted cash flow (DCF) version handles both with a <b>retention rate r</b> and a <b>discount rate d</b>:</p><div class='formula'>CLV = m x r / (1 + d - r)</div><p>where m is the annual margin per customer. This form counts margins from the next period onwards, assuming a constant margin and retention. Expected lifetime is 1 / (1 - r) periods.</p>" },
      { t: 'calc', title: 'Discounted CLV', help: 'Defaults: ₹1,440 annual margin (₹800 x 6 orders x 30%), 80% yearly retention, 10% discount rate.', fields: [
        { id: 'm', label: 'Annual margin per customer (₹)', value: 1440 }, { id: 'r', label: 'Retention rate (%)', value: 80 }, { id: 'd', label: 'Discount rate (%)', value: 10 }],
        outputs: [
          { label: 'Discounted CLV', fn: function (v) { var r = v.r / 100, d = v.d / 100; return v.m * r / (1 + d - r); }, fmt: 'inr' },
          { label: 'Expected lifetime (years)', fn: function (v) { return 1 / (1 - v.r / 100); } }],
        takeaway: '1,440 x 0.8 / (1 + 0.1 - 0.8) = ₹3,840. Raise retention to 85% and CLV jumps to ₹4,896: a 5-point retention gain adds about 28% to customer value.' },
      { t: 'callout', kind: 'tip', title: 'Why retention matters so much', html: "<p>Retention sits in the denominator. As r moves closer to 1 + d, CLV rises sharply. That is why a small retention gain is often worth more than a big acquisition push.</p>" }
    ] },
    { title: 'Using CLV', blocks: [
      { t: 'html', html: LMS.ul([
        "<b>Segment by value:</b> rank customers by predicted CLV and give the top tier priority service, like a bank's premium relationship desk.",
        "<b>Set bid limits:</b> a brand that knows margin CLV is ₹4,320 can cap CAC well below that on Google or Meta.",
        "<b>Choose channels:</b> compare CLV of customers from each channel, not only CAC. A costlier channel can bring customers who stay longer.",
        "<b>Justify retention spend:</b> a loyalty programme pays off if the CLV gain beats its cost."]) }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: AOV ₹1,200, 4 orders a year, 2-year lifespan, 25% margin, CAC ₹1,000. Find margin CLV, net CLV and CLV to CAC.', a: "<p>Revenue CLV = ₹9,600. Margin CLV = ₹2,400. Net CLV = ₹1,400. Ratio = 2.4, profitable but thin.</p>" },
        { q: 'Numerical: m = ₹2,000, r = 75%, d = 12%. Discounted CLV?', a: "<p>2,000 x 0.75 / (1 + 0.12 - 0.75) = 1,500 / 0.37 = ₹4,054.05.</p>" },
        { q: 'Explain CLV, CAC and the CLV to CAC ratio with their business use (8 to 10 marks).', a: "<p>Define each with its formula, work one numerical, give the ratio bands, then three uses: value segmentation, bid caps and channel choice.</p>" }
      ] },
      { t: 'quiz', id: 'fm2p2-quiz', title: 'Lesson 2 quiz', questions: [
        { type: 'num', q: '₹5,00,000 spent on acquisition won 400 new customers. CAC in rupees?', answer: 1250, why: '5,00,000 / 400.' },
        { type: 'num', q: 'AOV ₹500, 10 orders a year, 2 years, 40% margin. Margin CLV in rupees?', answer: 4000, why: '500 x 10 x 2 x 0.4.' },
        { type: 'num', q: 'Margin CLV ₹6,000 and CAC ₹1,500. CLV to CAC ratio?', answer: 4, why: '6,000 / 1,500.' },
        { type: 'num', q: 'Yearly retention 75%. Expected lifetime in years?', answer: 4, why: '1 / (1 - 0.75).' },
        { q: 'Which CLV should guide how much you spend to acquire a customer?', options: ['Revenue CLV', 'Margin CLV', 'First order value', 'AOV'], answer: 1, why: 'Acquisition is paid for out of profit.' }
      ] }
    ] }
  ]
});
