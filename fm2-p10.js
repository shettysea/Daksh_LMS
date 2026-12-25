LMS.lesson('fm2', {
  id: 'p10', minutes: 30,
  title: 'Revision: formula sheet and exam practice',
  intro: "Module 2 on one page: every formula, the comparisons examiners like, likely questions with pointers to the lesson, and six numericals to test yourself.",
  sections: [
    { title: 'Formula sheet', blocks: [
      { t: 'filterTable', title: 'Formula finder', placeholder: 'Filter by topic, e.g. CLV or recall', headers: ['Topic', 'Formula'], rows: [
        ['Churn rate', 'Customers lost in period / customers at start'], ['Retention rate', '1 - churn rate'], ['Annual churn from monthly', '1 - (1 - monthly churn)^12'], ['Average lifetime', '1 / churn rate'],
        ['Simple CLV', 'AOV x purchase frequency per year x lifespan'], ['Net CLV', 'CLV x margin - CAC'], ['Discounted CLV', 'm x r / (1 + d - r)'], ['CAC', 'Acquisition spend / new customers'],
        ['CLV to CAC', 'Margin CLV / CAC, about 3 is healthy'], ['Payback months', 'CAC / monthly margin per customer'],
        ['Accuracy', '(TP + TN) / total'], ['Precision', 'TP / (TP + FP)'], ['Recall', 'TP / (TP + FN)'], ['F1', '2 x P x R / (P + R)'],
        ['Step conversion', 'Users at step / users at previous step'], ['Overall conversion', 'Purchases / users at top of funnel'], ['Cart abandonment', '1 - purchases / carts'],
        ['Conversion rate', 'Conversions / sessions'], ['Bounce rate (GA4)', '1 - engagement rate'], ['Exit rate', 'Exits from page / views of page'],
        ['A/B sample size', '(1.96 + 0.84)^2 x [p1(1-p1) + p2(1-p2)] / (p2 - p1)^2 per group'], ['Two-proportion z', '(pB - pA) / sqrt[p(1-p)(1/nA + 1/nB)]'],
        ['Incremental conversions', '(test rate - holdout rate) x test size'], ['Relative lift', '(test rate - holdout rate) / holdout rate'], ['MVT combinations', 'Product of levels of each element']] }
    ] },
    { title: 'Quick comparisons to memorise', blocks: [
      { t: 'html', html: LMS.tbl(['Pair', 'Key difference'], [
        ['Voluntary vs involuntary churn', 'Customer decides vs payment or admin failure'],
        ['Revenue CLV vs margin CLV', 'Sales value vs profit value, use margin for spend decisions'],
        ['Precision vs recall', 'Share of flagged who churn vs share of churners caught'],
        ['Logistic regression vs random forest', 'Explainable linear baseline vs more accurate ensemble of trees'],
        ['Micro vs macro conversion', 'Progress step vs main business goal'],
        ['Bounce rate vs exit rate', 'Unengaged sessions vs last page of any session'],
        ['Pre-post vs holdout', 'Before and after in time vs treated and untreated at the same time'],
        ['A/B vs multivariate test', 'One change, less traffic vs many combinations, much more traffic'],
        ['F-pattern vs Z-pattern', 'Text-heavy pages vs simple landing pages']]) }
    ] },
    { title: 'Likely exam questions', blocks: [
      { t: 'reveal', title: 'Short answer (2 to 5 marks)', items: [
        { q: 'Differentiate voluntary and involuntary churn with examples.', a: "<p>Lesson 1.</p>" },
        { q: 'Define CAC and the CLV to CAC ratio. What does a ratio of 1.5 suggest?', a: "<p>Lesson 2. Profitable but thin: improve retention or margin before scaling.</p>" },
        { q: 'Draw a confusion matrix and define precision and recall.', a: "<p>Lesson 3.</p>" },
        { q: 'What is SMOTE and when should it be applied?', a: "<p>Lesson 3. Synthetic minority oversampling, on training data only.</p>" },
        { q: 'Distinguish micro and macro conversions.', a: "<p>Lesson 5.</p>" },
        { q: 'Explain the novelty effect and peeking in A/B testing.', a: "<p>Lesson 6.</p>" },
        { q: 'What are F and Z reading patterns?', a: "<p>Lesson 8.</p>" }
      ] },
      { t: 'reveal', title: 'Long answer (8 to 10 marks)', items: [
        { q: 'Explain churn analysis with cohort tables and a telecom case.', a: "<p>Lesson 1. Churn formula, the two types, warning signs, a cohort table read down and across, Jio and Airtel.</p>" },
        { q: 'Explain CLV using simple and discounted approaches, and its use in marketing.', a: "<p>Lesson 2. Both formulas, one numerical each, the 3 to 1 rule and three uses.</p>" },
        { q: 'Discuss churn prediction models and their evaluation on imbalanced data.', a: "<p>Lesson 3. Three models, confusion matrix metrics, ROC-AUC, class weights, SMOTE and threshold tuning.</p>" },
        { q: 'Explain the sales funnel and customer journey with an e-commerce example.', a: "<p>Lessons 4 and 5. Stages and metrics, step conversion, journey map, GA4 explorations, CRO loop.</p>" },
        { q: 'Design an A/B test for a checkout page and explain how to read the result.', a: "<p>Lesson 6. Hypotheses, metric, α, power, MDE, sample size, duration, z-test, pitfalls.</p>" },
        { q: 'How would you prove a campaign worked? Explain holdouts and uplift modelling.', a: "<p>Lesson 7.</p>" },
        { q: 'Explain how heatmaps and multivariate tests improve web page layout.', a: "<p>Lesson 8.</p>" }
      ] }
    ] },
    { title: 'Six numericals', blocks: [
      { t: 'quiz', id: 'fm2p10-num', title: 'Numerical drill', questions: [
        { type: 'num', q: '12,000 customers at the start, 600 lost. Monthly churn in percent?', answer: 5, why: '600 / 12,000.' },
        { type: 'num', q: 'Annual margin ₹1,000, retention 80%, discount rate 10%. Discounted CLV in rupees?', answer: 2666.67, tol: 0.5, why: '1,000 x 0.8 / 0.3.' },
        { type: 'num', q: 'TP 45, FP 15, FN 5. F1 in percent (2 decimals)?', answer: 81.82, tol: 0.05, why: 'Precision 75%, recall 90%, F1 = 2 x 0.75 x 0.9 / 1.65.' },
        { type: 'num', q: '60,000 visitors, 900 purchases. Overall conversion in percent?', answer: 1.5, why: '900 / 60,000.' },
        { type: 'num', q: 'Test converts at 2.5%, holdout at 2%, test group 40,000. Incremental conversions?', answer: 200, why: '0.005 x 40,000.' },
        { type: 'num', q: '3 headlines, 3 images and 2 buttons. MVT combinations?', answer: 18, why: '3 x 3 x 2.' }
      ] },
      { t: 'callout', kind: 'tip', title: 'Case-style prompt (CIA-2 or presentation)', html: "<p>Pick a subscription business (an OTT platform, a telecom operator, a food delivery membership). Measure its churn, estimate CLV and CAC, sketch the sign-up funnel, propose one A/B test with a sample size, and design a win-back campaign with a holdout. One slide per technique, one metric and one action each.</p>" },
      { t: 'notepad', id: 'fm2p10-case', title: 'Case plan notes', help: 'Saved in this browser.', placeholder: 'Business, churn view, CLV and CAC, funnel, A/B test idea, campaign and holdout plan' }
    ] }
  ]
});
