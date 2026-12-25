LMS.lesson('fm1', {
  id: 'p11', minutes: 30,
  title: 'Revision: formula sheet and exam practice',
  intro: "Everything you need the night before the exam: every formula in one place, the comparisons examiners love, the likely questions with model pointers, and six numericals to test yourself.",
  sections: [
    { title: 'Formula sheet', blocks: [
      { t: 'filterTable', title: 'Formula finder', placeholder: 'Filter by topic, e.g. lift or RMSE', headers: ['Topic', 'Formula'], rows: [
        ['Customer perceived value', 'CPV = perceived benefits - perceived costs'], ['NPS', '% Promoters (9 to 10) - % Detractors (0 to 6)'], ['RFM score', 'R + F + M, each scored 1 to 5, total 3 to 15'],
        ['Support', 'P(A and B) = transactions with A and B / total transactions'], ['Confidence', 'support(A and B) / support(A) = P(B given A)'], ['Lift', 'confidence / P(B)'],
        ['Conjoint importance', 'Range of part-worths of attribute / sum of all ranges'], ['Silhouette', 's = (b - a) / max(a, b)'], ['Moving average', 'Mean of last n periods'],
        ['MAE', 'Mean of absolute errors'], ['RMSE', 'Square root of mean squared errors'], ['MAPE', 'Mean of absolute error / actual, times 100'],
        ['Price elasticity', '% change in quantity / % change in price'], ['Cost-plus price', 'Unit cost x (1 + markup %)'], ['Adstock', 'X(t) + lambda x Adstock(t-1)'],
        ['Precision@K', 'Relevant in top K / K'], ['Recall@K', 'Relevant in top K / total relevant'], ['Cosine similarity', 'Dot product / product of vector lengths'],
        ['Predicted rating (user-based)', 'Sum(sim x neighbour rating) / sum(abs sim)'],
        ['Frequency (ads)', 'Impressions / reach'], ['CTR', 'Clicks / impressions x 100'], ['CPC', 'Ad spend / clicks'], ['CPM', 'Ad spend / impressions x 1,000'],
        ['CPA', 'Ad spend / conversions'], ['ROAS', 'Revenue from ads / ad spend'], ['Break-even ROAS', '1 / gross margin']] }
    ] },
    { title: 'Quick comparisons to memorise', blocks: [
      { t: 'html', html: LMS.tbl(['Pair', 'Key difference'], [
        ['Need vs want vs demand', 'Basic requirement vs shaped by culture vs backed by purchasing power'],
        ['Descriptive vs diagnostic vs predictive vs prescriptive', 'What happened, why, what will happen, what to do'],
        ['Apriori vs FP-Growth', 'Candidate generation and many scans vs FP-tree and two scans'],
        ['K-means vs DBSCAN', 'Needs k and spherical clusters vs density-based, finds noise'],
        ['Content-based vs collaborative', 'Item features vs user behaviour'],
        ['User-based vs item-based CF', 'Similar users vs similar items (item-based is more stable and precomputable)'],
        ['Memory-based vs model-based CF', 'Uses raw matrix vs learns latent factors'],
        ['Elastic vs inelastic', 'Absolute elasticity above 1 vs below 1'],
        ['Reach vs impressions', 'Unique people vs total displays'],
        ['Last-click vs first-click attribution', 'All credit to the closing touch vs all credit to the opening touch']]) }
    ] },
    { title: 'Likely exam questions', blocks: [
      { t: 'reveal', title: 'Short answer (2 to 5 marks)', items: [
        { q: 'Differentiate between needs, wants and demands with an example.', a: "<p>Lesson 1. Need is basic, want is culturally shaped, demand adds ability to pay.</p>" },
        { q: 'Define customer perceived value and state its formula.', a: "<p>Lesson 1. CPV = perceived benefits - perceived costs.</p>" },
        { q: 'List the bases of segmentation with one example each.', a: "<p>Lesson 2. Demographic, geographic, psychographic, behavioural.</p>" },
        { q: 'State the four types of analytics with one marketing example each.', a: "<p>Lesson 2. Descriptive, diagnostic, predictive, prescriptive.</p>" },
        { q: 'Define support, confidence and lift.', a: "<p>Lesson 4. Frequency together, conditional share, and strength versus chance.</p>" },
        { q: 'What is the cold start problem? Suggest two solutions.', a: "<p>Lesson 10. Onboarding questions, content-based features, popular items, hybrids.</p>" },
        { q: 'Explain adstock and diminishing returns in MMM.', a: "<p>Lesson 8. Carryover with lambda, and concave response curves.</p>" },
        { q: 'Distinguish MAE, RMSE and MAPE.', a: "<p>Lesson 6. Average miss, penalise big misses, percentage miss.</p>" }
      ] },
      { t: 'reveal', title: 'Long answer (8 to 10 marks)', items: [
        { q: 'Elaborate the STP framework with reference to an Indian FMCG brand.', a: "<p>Lesson 2. Define S, T and P, then apply to Lifebuoy, Dove, Patanjali or Parle-G, naming the segmentation basis.</p>" },
        { q: 'Explain RFM analysis with a retention strategy for an e-commerce firm.', a: "<p>Lesson 3. Steps, scoring, four segments, one action each.</p>" },
        { q: 'Discuss the Apriori algorithm and compare it with FP-Growth.', a: "<p>Lesson 4. Apriori property, loop, comparison table.</p>" },
        { q: 'Explain conjoint analysis, its types, part-worths and importance weights.', a: "<p>Lesson 5.</p>" },
        { q: 'Compare K-means, hierarchical clustering and DBSCAN. How do you choose the number of clusters?', a: "<p>Lesson 5. Comparison table, elbow, silhouette, dendrogram gap.</p>" },
        { q: 'Discuss pricing strategies with examples and explain price elasticity of demand.', a: "<p>Lesson 7.</p>" },
        { q: 'Justify why marketers use Media Mix Modelling. Explain its components.', a: "<p>Lesson 8. Regression, adstock, saturation, controls, marginal ROI.</p>" },
        { q: 'Explain collaborative filtering and matrix factorisation (SVD and ALS).', a: "<p>Lesson 10.</p>" },
        { q: 'Explain the key advertising metrics and compare five attribution models with a Google Ads or Meta Ads example.', a: "<p>Lesson 9. Metric chain from impressions to ROAS, then last-click, first-click, linear, time-decay and data-driven with one strength and weakness each.</p>" }
      ] }
    ] },
    { title: 'Six numericals', blocks: [
      { t: 'quiz', id: 'fm1p11-num', title: 'Numerical drill', questions: [
        { type: 'num', q: '12 of 50 baskets contain milk, 10 contain bread, 8 contain both. Lift of milk to bread (2 decimals)?', answer: 3.33, tol: 0.01, why: 'Confidence 8/12 = 0.667. P(bread) = 10/50 = 0.20. Lift = 3.33.' },
        { type: 'num', q: 'Price rises from ₹80 to ₹88 and weekly sales fall from 1,000 to 850. Absolute elasticity (1 decimal)?', answer: 1.5, tol: 0.05, why: 'Price +10%, quantity -15%, so 15 / 10 = 1.5.' },
        { type: 'num', q: 'Actual 200, 220, 210, 230 and forecast 190, 225, 215, 220. MAE?', answer: 7.5, tol: 0.05, why: '(10 + 5 + 5 + 10) / 4.' },
        { type: 'num', q: '120 promoters, 50 passives, 30 detractors. NPS?', answer: 45, why: '60% - 15%.' },
        { type: 'num', q: '10 items shown, 4 relevant, 8 relevant overall. Recall@10?', answer: 0.5, tol: 0.01, why: '4 / 8.' },
        { type: 'num', q: '₹25,000 of ads gave 2,50,000 impressions. CPM in rupees?', answer: 100, why: '25,000 / 2,50,000 x 1,000.' }
      ] },
      { t: 'callout', kind: 'tip', title: 'Case-style prompt (CIA-2 or presentation)', html: "<p>Pick a brand (Nykaa, Zomato, Jio, HDFC Bank). Define its segments, run an RFM view, propose a cross-sell rule set, set a pricing approach and describe the recommender. One slide per technique, one metric and one action each.</p>" },
      { t: 'notepad', id: 'fm1p11-case', title: 'Case plan notes', help: 'Saved in this browser.', placeholder: 'Brand, segments, RFM view, cross-sell rules, pricing approach, recommender idea' }
    ] }
  ]
});
