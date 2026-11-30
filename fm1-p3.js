LMS.lesson('fm1', {
  id: 'p3', minutes: 40,
  title: 'RFM analysis: who are your best customers?',
  intro: "RFM scores every customer on how recently, how often and how much they buy. It is the fastest way to find champions, spot customers about to leave and decide who deserves your next rupee.",
  sections: [
    { title: 'The three dimensions', blocks: [
      { t: 'html', html: LMS.tbl(['Dimension', 'Meaning', 'Direction'], [
        ['<b>Recency (R)</b>', 'Days since last purchase', 'Fewer days is better, so a higher score'],
        ['<b>Frequency (F)</b>', 'Number of purchases in the period', 'More is better'],
        ['<b>Monetary (M)</b>', 'Total spend in the period', 'More is better']]) +
        "<p>All three come from transaction data. No survey needed.</p>" },
      { t: 'stepper', title: 'RFM in five steps', exampleLabel: 'Example: ', steps: [
        { title: 'Pick the analysis date', text: 'Usually the day after the last transaction in the data.', example: 'Last order was 30 Dec, so the analysis date is 31 Dec.' },
        { title: 'Compute R, F and M per customer', text: 'R = analysis date minus last purchase date. F = count of orders. M = sum of order values.', example: 'Customer A: last order 26 Dec (R = 5 days), 18 orders, ₹42,000 spent.' },
        { title: 'Score each 1 to 5', text: 'Use quintiles: the top 20% gets 5. Recency is scored in reverse because fewer days is better.', example: 'R = 5 days is in the best quintile, so R score 5.' },
        { title: 'Combine', text: 'RFM score = R + F + M, range 3 to 15. Some teams concatenate (5-5-4) to keep each dimension visible.', example: '5 + 5 + 4 = 14.' },
        { title: 'Map to segments and actions', text: 'Name each band and attach what the business should do.', example: '14 is Champions: reward, early access, ask for referrals.' }
      ] }
    ] },
    { title: 'Segments and actions', blocks: [
      { t: 'html', html: LMS.tbl(['Segment', 'Profile', 'Total score', 'Action'], [
        ['<b>Champions</b>', 'Bought recently, often, spend high', '13 to 15', 'Reward, early access, ask for referrals and reviews'],
        ['<b>Loyal</b>', 'Regular buyers, good spend', '10 to 12', 'Upsell, loyalty points, cross-sell'],
        ['<b>At Risk</b>', 'Were good, now quiet (low R, earlier high F and M)', '6 to 9, or low R with high F and M', 'Win-back offers, personal outreach'],
        ['<b>Lost</b>', 'Long inactive, low F and M', '3 to 5', 'Low-cost reactivation or drop from spend']]) +
        "<p>These cut-offs are a typical rule set. Adjust them to the business.</p>" +
        "<p><b>Worked example (analysis date 31 Dec)</b></p>" + LMS.tbl(['Customer', 'Recency (days)', 'Orders', 'Spend (₹)', 'R', 'F', 'M', 'Score', 'Segment'], [
          ['A', '5', '18', '42,000', '5', '5', '4', '14', 'Champions'], ['B', '20', '10', '18,000', '4', '4', '3', '11', 'Loyal'],
          ['C', '150', '12', '30,000', '2', '4', '4', '10', 'At Risk (low R overrides)'], ['D', '320', '1', '900', '1', '1', '1', '3', 'Lost']]) +
        "<p>Customer C scores like a Loyal customer but has gone quiet. That is exactly what RFM is built to catch.</p>" },
      { t: 'calc', title: 'RFM scorer', help: 'Enter each score from 1 to 5. The rule from the segment table is applied, including the low-recency override.', fields: [
        { id: 'r', label: 'R score (1 to 5)', value: 2 }, { id: 'f', label: 'F score (1 to 5)', value: 4 }, { id: 'm', label: 'M score (1 to 5)', value: 4 }],
        outputs: [{ label: 'RFM score', fn: function (v) { return v.r + v.f + v.m; } },
          { label: 'Segment', fn: function (v) { var s = v.r + v.f + v.m; if (v.r <= 2 && v.f + v.m >= 7) return 'At Risk'; return s >= 13 ? 'Champions' : s >= 10 ? 'Loyal' : s >= 6 ? 'At Risk' : 'Lost'; } }],
        takeaway: 'R = 2, F = 4, M = 4 totals 10, which looks Loyal, but low recency with strong F and M flags At Risk. Try R = 5 to see it flip.' },
      { t: 'callout', kind: 'tip', title: 'Use case: Myntra or Nykaa retention', html: "<p>Champions get early access to sale events. At Risk shoppers get a \"we miss you\" coupon timed before their usual repurchase cycle. Lost customers get one low-cost email, not a paid ad.</p>" },
      { t: 'callout', kind: 'warn', title: 'Limits of RFM', html: "<p>It uses only past behaviour, ignores product type, depends on arbitrary cut-offs and does not predict the future. CLV and churn models do that in Module 2.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Try it: a customer last bought 400 days ago, placed 2 orders and spent ₹1,500. Guess the segment before scoring.', a: "<p>Lost: very high recency days, low frequency and low spend.</p>" },
        { q: 'Why is recency scored in reverse?', a: "<p>Recency counts days since the last purchase, and fewer days means a more engaged customer, so the smallest values get the highest score.</p>" },
        { q: 'Explain RFM: steps, scoring and segments, with a retention strategy for an e-commerce firm (8 to 10 marks).', a: "<p>Describe the five steps, the 1 to 5 quintile scoring with reversed recency, the combined 3 to 15 score and the four segments. End with one action per segment, such as early access for Champions and timed win-back coupons for At Risk.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p3-quiz', title: 'Lesson 3 quiz', questions: [
        { q: 'Which RFM dimension is scored in reverse?', options: ['Recency', 'Frequency', 'Monetary', 'None'], answer: 0, why: 'Fewer days since purchase is better.' },
        { type: 'num', q: 'R = 5, F = 4, M = 5. What is the RFM score?', answer: 14, why: '5 + 4 + 5 = 14.' },
        { q: 'A customer scoring 12 overall but with R = 1 should be treated as:', options: ['Champion', 'Loyal', 'At Risk', 'Ignore'], answer: 2, why: 'A good history gone quiet is the At Risk pattern.' },
        { q: 'The best action for Champions is:', options: ['Deep discounts', 'Early access and referral asks', 'Drop from the list', 'Paid win-back ads'], answer: 1, why: 'Reward and amplify the best customers.' },
        { q: 'Which is a limit of RFM?', options: ['Needs surveys', 'Uses only past behaviour', 'Cannot use transactions', 'Needs location data'], answer: 1, why: 'It does not predict the future by itself.' }
      ] }
    ] }
  ]
});
