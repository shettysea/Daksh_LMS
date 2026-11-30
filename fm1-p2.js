LMS.lesson('fm1', {
  id: 'p2', minutes: 35,
  title: 'Segmentation, targeting and the four levels of analytics',
  intro: "Divide a market into groups that behave alike, choose which to serve, and position the brand. Then see how analytics grows from describing the past to prescribing the future, and which data sources feed it.",
  sections: [
    { title: 'Bases of segmentation', blocks: [
      { t: 'html', html: "<p>Segmentation divides a mixed market into groups with similar needs or behaviour, so each group gets a tailored offer.</p>" + LMS.tbl(['Basis', 'Variables', 'Example'], [
        ['<b>Demographic</b>', 'Age, income, gender, occupation, family size', 'Premium credit cards for high-income salaried customers'],
        ['<b>Geographic</b>', 'City, region, climate, urban or rural', 'Tier-1 vs Tier-3 city pricing; regional flavours'],
        ['<b>Psychographic</b>', 'Lifestyle, values, personality, attitudes', 'Eco-conscious buyers of sustainable fashion'],
        ['<b>Behavioural</b>', 'Purchase frequency, loyalty, usage rate, benefits sought', 'Frequent buyers on a loyalty programme']]) +
        "<p>A good segment is <b>measurable, substantial, accessible, differentiable and actionable</b>. If you cannot act on it, it is not a segment, it is a label.</p>" },
      { t: 'classify', id: 'fm1p2-basis', title: 'Which basis is it?', prompt: 'Which segmentation basis?', categories: ['Demographic', 'Geographic', 'Psychographic', 'Behavioural'], items: [
        { text: 'Women aged 25 to 35 with household income above ₹12 lakh.', answer: 0, why: 'Age, gender and income are demographic.' },
        { text: 'Customers in Tier-3 towns who prefer sachet packs.', answer: 1, why: 'The grouping is by location type.' },
        { text: 'Shoppers who care about sustainability and cruelty-free products.', answer: 2, why: 'Values and attitudes are psychographic.' },
        { text: 'Customers who order more than four times a month.', answer: 3, why: 'Purchase frequency is behavioural.' },
        { text: 'Mumbai residents who buy umbrellas before the monsoon.', answer: 1, why: 'The segment is defined by place and climate.' }
      ] }
    ] },
    { title: 'Targeting and STP', blocks: [
      { t: 'html', html: LMS.tbl(['Strategy', 'Idea', 'When it fits', 'Example'], [
        ['<b>Undifferentiated (mass)</b>', 'One offer for the whole market', 'Homogeneous needs, scale economies', 'Salt, basic staples'],
        ['<b>Differentiated</b>', 'Separate offer for each of several segments', 'Diverse segments, enough resources', 'Hindustan Unilever running several soap brands'],
        ['<b>Niche (concentrated)</b>', 'Focus on one narrow segment', 'Limited resources, specialist demand', 'Organic baby-care brand'],
        ['<b>Micro-marketing</b>', 'Tailor to individuals or very small local groups', 'Rich data, digital channels', 'Personalised app offers for each user']]) +
        "<p><b>STP framework</b></p>" + LMS.ul(["<b>Segmentation:</b> divide the market using the bases above.", "<b>Targeting:</b> evaluate segment attractiveness (size, growth, competition, fit with your strengths) and choose which to serve.", "<b>Positioning:</b> define the place the brand should hold in the target customer's mind compared with competitors."]) },
      { t: 'tabs', title: 'STP in Indian FMCG', tabs: [
        { label: 'Dove', html: "<p><b>Target:</b> women who want gentle skincare, urban, mid to high income.<br><b>Positioning:</b> moisturising care, real beauty.</p>" },
        { label: 'Lifebuoy', html: "<p><b>Target:</b> health-conscious families, mass market including semi-urban and rural.<br><b>Positioning:</b> germ protection, affordable hygiene.</p>" },
        { label: 'Patanjali', html: "<p><b>Target:</b> value-driven, Ayurveda-trusting, price-sensitive households.<br><b>Positioning:</b> natural, Indian, trusted.</p>" },
        { label: 'Parle-G', html: "<p><b>Target:</b> mass market of all ages, price-sensitive.<br><b>Positioning:</b> affordable everyday energy and nostalgia.</p>" }
      ] },
      { t: 'callout', kind: 'tip', title: 'Exam tip', html: "<p>State the segmentation basis you used. \"Lifebuoy uses behavioural and demographic segmentation\" earns more marks than \"Lifebuoy targets families\".</p>" }
    ] },
    { title: 'The four levels of analytics', blocks: [
      { t: 'html', html: "<p>Analytics matures through four levels. Each answers a harder question and needs richer methods.</p>" + LMS.tbl(['Type', 'Question', 'Typical techniques', 'Marketing example'], [
        ['<b>Descriptive</b>', 'What happened?', 'Reports, dashboards, summary statistics', 'Monthly sales report, campaign reach'],
        ['<b>Diagnostic</b>', 'Why did it happen?', 'Drill-down, correlation, funnel and cohort analysis', 'Why did conversions drop last week?'],
        ['<b>Predictive</b>', 'What will happen?', 'Regression, classification, time series', 'Demand forecast, churn risk score'],
        ['<b>Prescriptive</b>', 'What should we do?', 'Optimisation, simulation, experiments', 'Budget optimisation, channel mix']]) },
      { t: 'classify', id: 'fm1p2-four', title: 'Which level of analytics?', prompt: 'Classify:', categories: ['Descriptive', 'Diagnostic', 'Predictive', 'Prescriptive'], items: [
        { text: 'A dashboard shows last month sales by city.', answer: 0, why: 'It reports what happened.' },
        { text: 'Cart abandonment rose because the delivery fee appeared only at the last step.', answer: 1, why: 'It explains why.' },
        { text: 'A model scores each customer on the chance of leaving next month.', answer: 2, why: 'It estimates a future outcome.' },
        { text: 'Move 20% of the budget from print to search ads.', answer: 3, why: 'It recommends an action.' }
      ] }
    ] },
    { title: 'Data sources', blocks: [
      { t: 'html', html: LMS.tbl(['Source', 'Content', 'Used for'], [
        ['<b>CRM</b>', 'Customer profiles, interactions, service history', 'Segmentation, churn, lifetime value'],
        ['<b>Web analytics</b>', 'Clicks, sessions, bounce, conversion paths', 'Funnel and journey analysis'],
        ['<b>Social media</b>', 'Posts, comments, shares, sentiment', 'Brand perception, trends'],
        ['<b>Transactional data</b>', 'Orders, items, amounts, timestamps', 'RFM, basket analysis, demand']]) +
        "<p>Good analytics combines sources. Linking CRM to transactions to web behaviour gives a <b>single customer view</b>, the base for every technique in the next lessons.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Try it: choose a brand you use. Name its target segment, the basis used and its positioning in one line.', a: "<p>Example: Cult.fit targets urban, health-conscious 22 to 40 year olds (demographic and psychographic) and positions itself as fitness made easy and social.</p>" },
        { q: 'List the bases of segmentation with one example each.', a: "<p>Demographic (income), geographic (city tier), psychographic (eco-conscious values), behavioural (purchase frequency).</p>" },
        { q: 'State the four types of analytics with one marketing example each.', a: "<p>Descriptive: monthly sales report. Diagnostic: why conversions dropped. Predictive: churn score. Prescriptive: budget optimisation.</p>" },
        { q: 'Elaborate the STP framework with reference to an Indian FMCG brand (8 to 10 marks).', a: "<p>Define each stage, then apply it to one brand such as Lifebuoy: segment by behaviour and demographics, target health-conscious mass-market families, position as affordable germ protection. Finish with the basis you used.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p2-quiz', title: 'Lesson 2 quiz', questions: [
        { q: 'HUL running several soap brands for different segments is:', options: ['Mass marketing', 'Differentiated targeting', 'Niche targeting', 'Micro-marketing'], answer: 1, why: 'Separate offers for several segments.' },
        { q: 'Which is NOT a feature of a good segment?', options: ['Measurable', 'Actionable', 'Accessible', 'As small as possible'], answer: 3, why: 'A segment must be substantial enough to be profitable.' },
        { q: 'Which analytics level asks "what should we do?"', options: ['Descriptive', 'Diagnostic', 'Predictive', 'Prescriptive'], answer: 3, why: 'Prescriptive recommends actions.' },
        { q: 'Which source is best for RFM and basket analysis?', options: ['Social media', 'Focus groups', 'Transactional data', 'Press releases'], answer: 2, why: 'Both need orders, items, amounts and dates.' },
        { q: 'Defining the place a brand holds in the customer\'s mind is:', options: ['Segmentation', 'Targeting', 'Positioning', 'Pricing'], answer: 2, why: 'The P in STP.' }
      ] }
    ] }
  ]
});
