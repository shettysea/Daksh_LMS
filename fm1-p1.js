LMS.lesson('fm1', {
  id: 'p1', minutes: 30,
  title: 'What customers want and what they value',
  intro: "Every marketing decision starts with one question: what does this customer value? Learn the difference between needs, wants and demand, how customers weigh benefits against costs, and how brands listen to them.",
  sections: [
    { title: 'Needs, wants and demand', blocks: [
      { t: 'html', html: "<p>Marketing analytics is the use of data and statistical methods to understand customers, measure marketing performance and decide what to do next. Before any number, you need the vocabulary of customer thinking.</p>" + LMS.tbl(['Term', 'Meaning', 'Example'], [
        ['<b>Need</b>', 'A basic human requirement (food, safety, belonging)', 'Hunger, the need to communicate'],
        ['<b>Want</b>', 'A need shaped by culture, personality and exposure', 'Wanting a masala dosa or a burger to satisfy hunger'],
        ['<b>Demand</b>', 'A want backed by ability and willingness to pay', 'Buying an iPhone because you can afford it']]) +
        "<p>Marketers do not create needs. They shape wants and convert them into demand by making products attractive, available and affordable.</p>" },
      { t: 'classify', id: 'fm1p1-nwd', title: 'Need, want or demand?', prompt: 'Which is it?', categories: ['Need', 'Want', 'Demand'], items: [
        { text: 'A student feels thirsty after a long lecture.', answer: 0, why: 'Thirst is a basic requirement.' },
        { text: 'The student craves a chilled cold coffee from a cafe.', answer: 1, why: 'A specific form shaped by taste and exposure.' },
        { text: 'The student pays ₹180 for the cold coffee at the counter.', answer: 2, why: 'The want is backed by money and the decision to pay.' },
        { text: 'A family wants a safe place to live.', answer: 0, why: 'Safety is a basic human requirement.' },
        { text: 'A buyer with a car loan approved books a premium SUV.', answer: 2, why: 'Ability and willingness to pay are present.' }
      ] }
    ] },
    { title: 'Utility, value and customer perceived value', blocks: [
      { t: 'html', html: "<p><b>Utility</b> is the satisfaction a customer gets from a product. It comes in four forms:</p>" + LMS.ul([
        "<b>Form:</b> the product itself and its features.", "<b>Place:</b> available where the customer is.", "<b>Time:</b> available when the customer needs it.", "<b>Possession:</b> easy to buy and own (payment, delivery, paperwork)."]) +
        "<p><b>Value</b> is created when the benefit a customer receives is larger than what it costs them to obtain it. Firms create value by improving the product, lowering cost or friction, speeding delivery or building trust.</p>" +
        "<p><b>Customer perceived value (CPV)</b> puts this in one line:</p><div class='formula'>CPV = Total perceived benefits - Total perceived costs</div>" +
        LMS.ul(["<b>Benefits:</b> functional (quality, features), emotional (status, comfort), social (belonging) and service benefits.", "<b>Costs:</b> the price plus effort, time, risk and switching cost.", "CPV is perceived, so two customers see different values for the same product."]) +
        "<p>A customer buys the option with the highest CPV, not necessarily the cheapest and not necessarily the best.</p>" },
      { t: 'calc', title: 'CPV chooser: which option wins?', help: 'Score each option out of 100 for benefits and for total costs (price plus effort, time and risk). Change the numbers to see the winner flip.', fields: [
        { id: 'ba', label: 'Quick-commerce app: benefits', value: 80 }, { id: 'ca', label: 'Quick-commerce app: costs', value: 55 },
        { id: 'bb', label: 'Local store: benefits', value: 60 }, { id: 'cb', label: 'Local store: costs', value: 30 },
        { id: 'bc', label: 'Big hypermarket: benefits', value: 90 }, { id: 'cc', label: 'Big hypermarket: costs', value: 75 }],
        outputs: [
          { label: 'CPV of app', fn: function (v) { return v.ba - v.ca; } }, { label: 'CPV of local store', fn: function (v) { return v.bb - v.cb; } },
          { label: 'CPV of hypermarket', fn: function (v) { return v.bc - v.cc; } },
          { label: 'Customer picks', fn: function (v) { var a = v.ba - v.ca, b = v.bb - v.cb, c = v.bc - v.cc; var m = Math.max(a, b, c); return m === a ? 'Quick-commerce app' : m === b ? 'Local store' : 'Hypermarket'; }, note: 'highest CPV wins' }],
        takeaway: 'The hypermarket has the best benefits but not the best CPV. Costs matter as much as benefits.' },
      { t: 'html', html: "<p><b>Value proposition design.</b> A value proposition is a clear statement of why a target customer should choose you over alternatives. Build it in four steps:</p>" + LMS.ol([
        "Identify the target segment and their jobs, pains and gains.", "List what your product does to relieve those pains and create those gains.", "Compare with competitors and find the differentiator.", "State it in one line the customer can repeat, for example \"10 minute delivery\" for quick commerce."]) }
    ] },
    { title: 'Voice of the Customer (VoC) and NPS', blocks: [
      { t: 'html', html: LMS.tbl(['Method', 'What it gives', 'Strength', 'Limitation'], [
        ['<b>Surveys</b>', 'Structured, quantifiable opinions at scale', 'Cheap, statistically analysable', 'Shallow, response bias'],
        ['<b>Net Promoter Score</b>', 'One-question loyalty measure', 'Easy to track over time', 'Hides the reason behind the score'],
        ['<b>Focus groups</b>', 'Deep discussion with 6 to 10 people', 'Reveals motives and language', 'Small sample, group influence']]) +
        "<p>NPS asks: <i>How likely are you to recommend us to a friend or colleague?</i> on a 0 to 10 scale.</p>" + LMS.ul(["<b>Promoters:</b> 9 to 10.", "<b>Passives:</b> 7 to 8.", "<b>Detractors:</b> 0 to 6."]) +
        "<div class='formula'>NPS = % Promoters - % Detractors     (range -100 to +100)</div><p>Passives count in the total but not in the formula. Example: 50% promoters, 30% passives, 20% detractors gives NPS = 30.</p>" },
      { t: 'calc', title: 'NPS calculator', fields: [{ id: 'p', label: 'Promoters (count)', value: 120 }, { id: 'q', label: 'Passives (count)', value: 50 }, { id: 'd', label: 'Detractors (count)', value: 30 }],
        outputs: [{ label: '% Promoters', fn: function (v) { return v.p / (v.p + v.q + v.d); }, fmt: 'pct' }, { label: '% Detractors', fn: function (v) { return v.d / (v.p + v.q + v.d); }, fmt: 'pct' },
          { label: 'NPS', fn: function (v) { return (v.p - v.d) / (v.p + v.q + v.d) * 100; }, note: 'promoters % minus detractors %' }],
        takeaway: '120 promoters, 50 passives and 30 detractors out of 200 gives 60% minus 15% = NPS 45.' },
      { t: 'callout', kind: 'tip', title: 'Use case: Flipkart vs Amazon', html: "<p>Survey and review data show different pulls. Flipkart leans on festive sale events (Big Billion Days), fashion and Indian-market focus. Amazon leans on delivery reliability, Prime benefits and catalogue breadth. Analytics compares NPS, review sentiment, repeat rate and delivery complaints to see which value drivers matter to which customer group, then tunes offers accordingly.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Try it: pick a product you bought this month. Write one need, one want and the demand it became.', a: "<p>Example: need to commute, want a comfortable electric scooter, demand when you could pay the EMI.</p>" },
        { q: 'Differentiate between needs, wants and demands with an example.', a: "<p>Need is a basic requirement (hunger). Want is the need shaped by culture (a masala dosa). Demand is a want backed by purchasing power (ordering it and paying).</p>" },
        { q: 'Define customer perceived value and state its formula.', a: "<p>CPV is the customer's own judgement of benefits received against costs paid. CPV = total perceived benefits - total perceived costs.</p>" },
        { q: 'Why is NPS easy to track but hard to act on alone?', a: "<p>It is one number that moves over time, but it never says why customers feel that way. Pair it with comments or a survey to find the reason.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p1-quiz', title: 'Lesson 1 quiz', questions: [
        { q: 'A want backed by ability and willingness to pay is called:', options: ['Need', 'Want', 'Demand', 'Utility'], answer: 2, why: 'Demand adds purchasing power to a want.' },
        { q: 'Which utility does a 10 minute delivery app mainly improve?', options: ['Form', 'Time', 'Possession only', 'None'], answer: 1, why: 'The product is available exactly when needed.' },
        { type: 'num', q: 'Benefits are 85 and total costs are 60. What is CPV?', answer: 25, why: '85 - 60 = 25.' },
        { type: 'num', q: '60% promoters, 25% passives, 15% detractors. What is NPS?', answer: 45, why: '60 - 15 = 45. Passives are ignored in the subtraction.' },
        { q: 'Which VoC method reveals motives and customer language but has a small sample?', options: ['Survey', 'NPS', 'Focus group', 'Web analytics'], answer: 2, why: 'Focus groups give depth, not scale.' }
      ] }
    ] }
  ]
});
