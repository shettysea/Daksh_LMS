LMS.lesson('fm2', {
  id: 'p3', minutes: 40,
  title: 'Churn prediction and model evaluation',
  intro: "Measuring churn tells you what happened. Predicting it tells you who to call this week. Learn the three starter models, how to judge them beyond accuracy, and what to do when churners are a small minority.",
  sections: [
    { title: 'Three starter models', blocks: [
      { t: 'html', html: "<p>Churn prediction is <b>binary classification</b>: each customer gets a probability of leaving in the next period. The features are the warning signs from Lesson 1: tenure, usage trend, complaints, failed payments, plan type and contract end date.</p>" + LMS.tbl(['Model', 'How it works', 'Strength', 'Watch out for'], [
        ['<b>Logistic regression</b>', 'Fits a weighted sum of features and passes it through the sigmoid to get a probability', 'Easy to explain: each coefficient shows a driver of churn', 'Misses non-linear patterns and interactions'],
        ['<b>Decision tree</b>', 'Splits customers by rules such as tenure below 6 months and complaints above 2', 'Rules a manager can read', 'Overfits if grown too deep'],
        ['<b>Random forest</b>', 'Averages many trees built on random samples of rows and features', 'Usually more accurate and stable', 'Harder to explain; use feature importance']]) +
        "<p>Start with logistic regression as the baseline. Move to a forest only if it clearly beats the baseline on the metrics below.</p>" }
    ] },
    { title: 'The confusion matrix', blocks: [
      { t: 'html', html: LMS.tbl(['', 'Predicted churn', 'Predicted stay'], [
        ['<b>Actually churned</b>', 'True positive (TP)', 'False negative (FN): a churner you missed'],
        ['<b>Actually stayed</b>', 'False positive (FP): a false alarm', 'True negative (TN)']]) +
        "<div class='formula'>Accuracy = (TP + TN) / total<br>Precision = TP / (TP + FP)<br>Recall = TP / (TP + FN)<br>F1 = 2 x precision x recall / (precision + recall)</div>" +
        "<p><b>Precision</b> asks: of the customers we flagged, how many really were leaving? <b>Recall</b> asks: of the customers who left, how many did we catch?</p>" },
      { t: 'calc', title: 'Confusion matrix lab', help: 'Defaults: 1,000 customers, 100 of whom churned.', fields: [
        { id: 'tp', label: 'True positives', value: 80 }, { id: 'fn', label: 'False negatives', value: 20 }, { id: 'fp', label: 'False positives', value: 40 }, { id: 'tn', label: 'True negatives', value: 860 }],
        outputs: [
          { label: 'Accuracy', fn: function (v) { return (v.tp + v.tn) / (v.tp + v.tn + v.fp + v.fn); }, fmt: 'pct' },
          { label: 'Precision', fn: function (v) { return v.tp / (v.tp + v.fp); }, fmt: 'pct' },
          { label: 'Recall', fn: function (v) { return v.tp / (v.tp + v.fn); }, fmt: 'pct' },
          { label: 'F1 score', fn: function (v) { var p = v.tp / (v.tp + v.fp), r = v.tp / (v.tp + v.fn); return 2 * p * r / (p + r); }, fmt: 'pct' },
          { label: 'Accuracy of a lazy model that says nobody churns', fn: function (v) { return (v.tn + v.fp) / (v.tp + v.tn + v.fp + v.fn); }, fmt: 'pct' }],
        takeaway: 'Accuracy is 94%, but a model that predicts no churn at all already scores 90%. Precision 66.67%, recall 80% and F1 72.73% tell the real story.' },
      { t: 'callout', kind: 'warn', title: 'The accuracy paradox', html: "<p>When only 10% of customers churn, accuracy is a misleading score. Always report precision, recall and F1 for the churn class, plus ROC-AUC.</p>" }
    ] },
    { title: 'ROC-AUC and thresholds', blocks: [
      { t: 'html', html: "<p>A model outputs a probability. You choose the <b>threshold</b> above which a customer is flagged. Lower the threshold and recall rises while precision falls.</p><p>The <b>ROC curve</b> plots the true positive rate (recall) against the false positive rate at every threshold. <b>AUC</b> is the area under it: 0.5 is a coin toss, 1.0 is perfect, and above 0.8 is usually useful. AUC can be read as the chance that a random churner gets a higher score than a random stayer.</p>" },
      { t: 'classify', id: 'fm2p3-metric', title: 'Precision or recall?', prompt: 'Which metric matters more here?', categories: ['Precision', 'Recall'], items: [
        { text: 'The retention offer is a free month worth ₹500, so false alarms are expensive.', answer: 0, why: 'You want flagged customers to really be churners.' },
        { text: 'The retention action is a cheap email, and missing a high-value churner is costly.', answer: 1, why: 'Catch as many churners as possible.' },
        { text: 'A bank calls flagged premium customers personally and its relationship team has limited time.', answer: 0, why: 'Every call should count.' },
        { text: 'A telecom wants to catch every postpaid customer likely to port out before the bill date.', answer: 1, why: 'Missing churners is the bigger cost.' }
      ] }
    ] },
    { title: 'When churners are rare', blocks: [
      { t: 'html', html: LMS.ul([
        "<b>Class weights:</b> tell the model a missed churner costs more, for example class_weight='balanced' in scikit-learn.",
        "<b>SMOTE:</b> create synthetic churners by interpolating between real ones. Apply it to the training data only, after the train-test split, never to the test set.",
        "<b>Undersampling:</b> drop some stayers. Quick, but throws data away.",
        "<b>Threshold tuning:</b> move the cut-off from 0.5 to the point that suits the cost of each error.",
        "<b>Stratified split:</b> keep the same churn share in train and test sets."]) }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: TP 60, FN 40, FP 20, TN 880. Find precision, recall and F1.', a: "<p>Precision = 60 / 80 = 75%. Recall = 60 / 100 = 60%. F1 = 2 x 0.75 x 0.6 / 1.35 = 66.67%.</p>" },
        { q: 'Why should SMOTE be applied only to training data?', a: "<p>Synthetic rows in the test set would make the evaluation describe made-up customers, so the scores would look better than real-world performance.</p>" },
        { q: 'Compare logistic regression, decision tree and random forest for churn prediction (8 to 10 marks).', a: "<p>Explain how each works, give one strength and one weakness, then explain the confusion matrix and why precision, recall, F1 and AUC beat accuracy for imbalanced churn data.</p>" }
      ] },
      { t: 'quiz', id: 'fm2p3-quiz', title: 'Lesson 3 quiz', questions: [
        { type: 'num', q: 'TP 50, FP 50. Precision in percent?', answer: 50, why: '50 / 100.' },
        { type: 'num', q: 'TP 90, FN 10. Recall in percent?', answer: 90, why: '90 / 100.' },
        { q: 'An AUC of 0.5 means the model is:', options: ['Perfect', 'No better than random', 'Overfitted', 'Very good'], answer: 1, why: 'A coin toss scores 0.5.' },
        { q: 'Which technique creates synthetic minority-class rows?', options: ['PCA', 'SMOTE', 'Bagging', 'Cross-validation'], answer: 1, why: 'Synthetic Minority Oversampling Technique.' },
        { q: 'Lowering the classification threshold usually:', options: ['Raises recall and lowers precision', 'Raises both', 'Lowers both', 'Changes nothing'], answer: 0, why: 'More customers are flagged, so you catch more churners and more false alarms.' }
      ] }
    ] }
  ]
});
