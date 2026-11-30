LMS.lesson('fm1', {
  id: 'p4', minutes: 40,
  title: 'Basket analysis: what goes together?',
  intro: "Find the items customers buy together, measure the strength of each pattern with support, confidence and lift, and see how Apriori and FP-Growth find them without checking every combination.",
  sections: [
    { title: 'Rules and the three metrics', blocks: [
      { t: 'html', html: "<p>Market basket analysis finds items bought together. A rule is written <b>A → B</b> (antecedent → consequent): customers who buy A also tend to buy B.</p>" + LMS.tbl(['Metric', 'Meaning', 'Formula'], [
        ['<b>Support</b>', 'How often A and B appear together across all transactions', 'P(A and B)'],
        ['<b>Confidence</b>', 'Of baskets with A, the share that also have B', 'support(A and B) / support(A)'],
        ['<b>Lift</b>', 'How much more often B is bought with A than by chance', 'confidence / P(B)']]) +
        LMS.ul(["<b>Lift = 1:</b> A and B are independent.", "<b>Lift above 1:</b> positive association, a cross-sell candidate.", "<b>Lift below 1:</b> they substitute for each other or repel.", "High confidence alone can mislead if B is simply very popular, which is why lift is checked."]) },
      { t: 'calc', title: 'Rule calculator', help: 'Defaults are the Bread to Butter example: 10 baskets, 6 with bread, 5 with butter, 4 with both.', fields: [
        { id: 'n', label: 'Total baskets', value: 10 }, { id: 'a', label: 'Baskets with A (Bread)', value: 6 }, { id: 'b', label: 'Baskets with B (Butter)', value: 5 }, { id: 'ab', label: 'Baskets with both', value: 4 }],
        outputs: [{ label: 'Support', fn: function (v) { return v.ab / v.n; }, fmt: 'pct' }, { label: 'Confidence', fn: function (v) { return v.ab / v.a; }, fmt: 'pct' },
          { label: 'P(B)', fn: function (v) { return v.b / v.n; }, fmt: 'pct' }, { label: 'Lift', fn: function (v) { return (v.ab / v.a) / (v.b / v.n); }, note: 'above 1 means positive association' }],
        takeaway: 'Support 40%, confidence 67%, lift 1.33. Bread buyers are 1.33 times more likely to buy butter than a random shopper. Place them together or bundle them.' }
    ] },
    { title: 'Apriori and FP-Growth', blocks: [
      { t: 'html', html: "<p><b>Apriori</b> uses one idea: every subset of a frequent itemset must itself be frequent. So if an itemset is infrequent, all its supersets can be discarded.</p>" },
      { t: 'stepper', title: 'Apriori step by step', steps: [
        { title: 'Set minimum support', text: 'Decide the smallest share of baskets an itemset must appear in to count as frequent.', example: 'Minimum support 20% of 10 baskets means at least 2 baskets.' },
        { title: 'Find frequent 1-itemsets', text: 'Count each item and keep those above the threshold.', example: 'Bread 6, Butter 5, Jam 1. Jam is dropped.' },
        { title: 'Generate candidates', text: 'Join frequent k-itemsets to form (k+1)-itemsets.', example: '{Bread, Butter} is the only 2-item candidate left.' },
        { title: 'Prune and count', text: 'Drop any candidate with an infrequent subset, count support, remove those below the threshold.', example: '{Bread, Butter} appears 4 times, so it survives.' },
        { title: 'Repeat', text: 'Continue until no new frequent itemsets appear.', example: 'No 3-item candidate exists, so stop.' },
        { title: 'Generate rules', text: 'From frequent itemsets, keep rules meeting minimum confidence and with lift above 1.', example: 'Bread to Butter: confidence 67%, lift 1.33. Keep.' }
      ] },
      { t: 'html', html: "<p>Weakness: many database scans and a huge candidate set when items are many. <b>FP-Growth</b> fixes this.</p>" + LMS.ul(["Compresses the database into an <b>FP-tree</b> after sorting items by frequency, using only two scans.", "Mines patterns directly from the tree using conditional pattern bases. No candidate generation.", "Much faster on large data. Both give the same frequent itemsets."]) +
        LMS.tbl(['Aspect', 'Apriori', 'FP-Growth'], [
          ['Approach', 'Generate and test candidates', 'Build FP-tree, mine it'], ['Candidate generation', 'Yes, costly', 'No'], ['Database scans', 'Many (one per level)', 'Two'],
          ['Speed on large data', 'Slow', 'Fast'], ['Memory', 'Low per pass, large candidate sets', 'Tree must fit in memory'], ['Simplicity', 'Easy to explain', 'More complex']]) },
      { t: 'callout', kind: 'tip', title: 'Use case: DMart or BigBazaar cross-sell', html: "<p>Rules such as {rice, cooking oil} → {dal} drive shelf adjacency, combo offers and app recommendations. Prefer rules with lift well above 1 and enough support to matter.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: 12 of 50 baskets contain milk, 10 contain bread, 8 contain both. Find support, confidence and lift of milk to bread.', a: "<p>Support 8/50 = 0.16. Confidence 8/12 = 0.667. Lift = 0.667 / (10/50) = 0.667 / 0.20 = 3.33.</p>" },
        { q: 'Why is lift needed when we already have confidence?', a: "<p>Confidence ignores how popular B is. If almost everyone buys B, high confidence is meaningless. Lift compares with chance.</p>" },
        { q: 'Discuss the Apriori algorithm and compare it with FP-Growth (8 to 10 marks).', a: "<p>Explain the Apriori property, the candidate generate-and-prune loop and rule generation. Then contrast with FP-Growth: FP-tree, two scans, no candidate generation, faster on large data. Use the comparison table.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p4-quiz', title: 'Lesson 4 quiz', questions: [
        { type: 'num', q: '4 of 10 baskets contain both A and B. What is the support (as a percentage)?', answer: 40, unit: '%', why: '4 / 10 = 40%.' },
        { type: 'num', q: '8 baskets have both milk and bread, 12 have milk. Confidence of milk to bread (as a percentage, 1 decimal)?', answer: 66.7, unit: '%', tol: 0.1, why: '8 / 12 = 66.7%.' },
        { type: 'num', q: 'Confidence 0.667 and P(B) = 0.20. What is lift (2 decimals)?', answer: 3.33, tol: 0.01, why: '0.667 / 0.20 = 3.33.' },
        { q: 'A lift below 1 means:', options: ['Strong association', 'Independent items', 'Items substitute or repel', 'Error in data'], answer: 2, why: 'They are bought together less often than chance.' },
        { q: 'FP-Growth scans the database:', options: ['Once per level', 'Twice', 'Never', 'Ten times'], answer: 1, why: 'One scan to count, one to build the tree.' }
      ] }
    ] }
  ]
});
