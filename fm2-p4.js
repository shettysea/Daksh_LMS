LMS.lesson('fm2', {
  id: 'p4', minutes: 35,
  title: 'Sales funnel analysis',
  intro: "Thousands visit, a few buy. A funnel shows exactly where the rest drop out, so you fix the leakiest step first instead of buying more traffic.",
  sections: [
    { title: 'The funnel stages', blocks: [
      { t: 'html', html: LMS.tbl(['Stage', 'Customer mindset', 'Typical metric', 'E-commerce example'], [
        ['<b>Awareness</b>', 'I have heard of you', 'Reach, impressions', 'Saw a sale ad on Instagram'],
        ['<b>Interest</b>', 'Tell me more', 'Site visits, CTR', 'Clicked through to the site'],
        ['<b>Consideration</b>', 'Is this right for me?', 'Product views, time on page, comparisons', 'Viewed three phones and the specs'],
        ['<b>Intent</b>', 'I plan to buy', 'Add to cart, wishlist, checkout started', 'Added a phone to the cart'],
        ['<b>Purchase</b>', 'I am buying', 'Orders, conversion rate', 'Paid by UPI'],
        ['<b>Retention</b>', 'I will come back', 'Repeat rate, churn', 'Bought a cover a month later']]) +
        "<div class='formula'>Step conversion = users at this stage / users at the previous stage<br>Drop-off = 1 - step conversion<br>Overall conversion = purchases / users at the top</div>" }
    ] },
    { title: 'Find the leak', blocks: [
      { t: 'calc', title: 'Funnel calculator', help: 'Defaults: one day of a sale on an electronics site.', fields: [
        { id: 'a', label: 'Visitors', value: 100000 }, { id: 'b', label: 'Product page views', value: 40000 }, { id: 'c', label: 'Added to cart', value: 8000 },
        { id: 'd', label: 'Checkout started', value: 3000 }, { id: 'e', label: 'Purchases', value: 2000 }],
        outputs: [
          { label: 'Visit to product view', fn: function (v) { return v.b / v.a; }, fmt: 'pct' },
          { label: 'Product view to cart', fn: function (v) { return v.c / v.b; }, fmt: 'pct' },
          { label: 'Cart to checkout', fn: function (v) { return v.d / v.c; }, fmt: 'pct' },
          { label: 'Checkout to purchase', fn: function (v) { return v.e / v.d; }, fmt: 'pct' },
          { label: 'Overall conversion', fn: function (v) { return v.e / v.a; }, fmt: 'pct' },
          { label: 'Cart abandonment', fn: function (v) { return 1 - v.e / v.c; }, fmt: 'pct', note: '1 - purchases / carts' }],
        takeaway: 'Overall conversion is 2%. Product view to cart (20%) and cart to checkout (37.5%) leak the most. Lifting cart to checkout to 50% alone would add about 667 orders with no extra traffic.' },
      { t: 'chart', type: 'hbar', title: 'Funnel counts', labels: ['Visitors', 'Product views', 'Cart', 'Checkout', 'Purchase'], series: [{ name: 'Users', values: [100000, 40000, 8000, 3000, 2000] }], note: 'The width of each bar shrinks at every step. The steepest shrink is the step to fix first.' },
      { t: 'callout', kind: 'tip', title: 'Segment the funnel', html: "<p>One funnel hides many. Split it by device, traffic source, new versus returning user and city tier. Mobile users often drop at checkout because forms are painful on a small screen, while desktop users convert better on the same page.</p>" }
    ] },
    { title: 'Use case: Flipkart Big Billion Days', blocks: [
      { t: 'html', html: "<p>During a mega sale like Flipkart's Big Billion Days, traffic multiplies but every funnel step comes under stress. Analysts watch the funnel almost in real time:</p>" + LMS.ul([
        "<b>Awareness and interest:</b> pre-sale teasers and early-access wishlists build intent before day one.",
        "<b>Consideration:</b> price drops and bank card offers are shown on the product page, because unclear final price is a common reason to leave.",
        "<b>Intent to purchase:</b> payment failures and slow pages at peak load show up as a sudden drop at checkout, so engineering and payment partners are on alert.",
        "<b>Retention:</b> post-sale offers on accessories and exchange deals bring buyers back."]) +
        "<p>The lesson: a funnel tells you which team owns the problem, whether marketing, product, payments or customer service.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: 50,000 visitors, 15,000 product views, 3,000 carts, 900 orders. Find each step conversion and overall conversion.', a: "<p>Visit to view 30%, view to cart 20%, cart to order 30%, overall 1.8%.</p>" },
        { q: 'Explain the stages of a sales funnel with metrics for each (5 marks).', a: "<p>Awareness, interest, consideration, intent, purchase, retention, with one metric each from the table, plus the step conversion formula.</p>" },
        { q: 'Why fix the leakiest step before buying more traffic?', a: "<p>More traffic pours into the same leak. Fixing a weak step raises orders from the traffic you already pay for.</p>" }
      ] },
      { t: 'quiz', id: 'fm2p4-quiz', title: 'Lesson 4 quiz', questions: [
        { type: 'num', q: '20,000 visitors and 500 purchases. Overall conversion in percent?', answer: 2.5, why: '500 / 20,000.' },
        { type: 'num', q: '4,000 carts and 1,000 purchases. Cart abandonment in percent?', answer: 75, why: '1 - 1,000 / 4,000.' },
        { q: 'Add to cart belongs to which stage?', options: ['Awareness', 'Consideration', 'Intent', 'Retention'], answer: 2, why: 'The customer has signalled a plan to buy.' },
        { q: 'A sudden drop at checkout during a sale most likely points to:', options: ['Weak ad creative', 'Payment or page performance problems', 'Low brand awareness', 'High reach'], answer: 1, why: 'The customer already wanted to buy.' },
        { q: 'Why segment a funnel by device?', options: ['To make it look bigger', 'Different devices leak at different steps', 'Devices do not matter', 'It is required by law'], answer: 1, why: 'A combined funnel can hide a mobile-only problem.' }
      ] }
    ] }
  ]
});
