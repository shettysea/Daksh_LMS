(function () {
  function ncdf(x) {
    var t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989423 * Math.exp(-x * x / 2);
    var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return x > 0 ? 1 - p : p;
  }
  function ztest(v) {
    var pa = v.ca / v.na, pb = v.cb / v.nb, pp = (v.ca + v.cb) / (v.na + v.nb);
    var se = Math.sqrt(pp * (1 - pp) * (1 / v.na + 1 / v.nb));
    return (pb - pa) / se;
  }
  LMS.lesson('fm2', {
    id: 'p6', minutes: 45,
    title: 'A/B testing: design and significance',
    intro: "Opinions are cheap. An A/B test shows two versions to similar users at the same time and lets the data decide. Learn to set it up properly, size it, and read the result without fooling yourself.",
    sections: [
      { title: 'Setting up the test', blocks: [
        { t: 'html', html: "<p>Split users at random into <b>A (control)</b>, the current version, and <b>B (variant)</b>, with one change. Random assignment means the only systematic difference between groups is the change, so a difference in results can be credited to it.</p>" + LMS.tbl(['Term', 'Meaning', 'Example'], [
          ['<b>Null hypothesis H0</b>', 'The change makes no difference', 'Conversion of B equals conversion of A'],
          ['<b>Alternative H1</b>', 'The change makes a difference', 'Conversion of B is not equal to A'],
          ['<b>Significance level α</b>', 'Risk of a false positive you accept, usually 5%', 'Declaring a winner that is really noise'],
          ['<b>Power (1 - β)</b>', 'Chance of detecting a real effect, usually 80%', 'Missing a real winner 20% of the time'],
          ['<b>MDE</b>', 'Minimum detectable effect: the smallest lift worth finding', '5% to 6% conversion, a 1 point lift'],
          ['<b>p-value</b>', 'Chance of a result at least this extreme if H0 were true', 'p = 0.02 is below 0.05, so reject H0']]) +
          "<p>Pick <b>one primary metric</b> before the test starts, such as conversion rate. Watch a few guardrail metrics, such as refund rate or page load time, so a win on one number does not hide damage elsewhere.</p>" }
      ] },
      { title: 'How many users and how long?', blocks: [
        { t: 'html', html: "<div class='formula'>n per group = (z<sub>α/2</sub> + z<sub>β</sub>)² x [p1(1 - p1) + p2(1 - p2)] / (p2 - p1)²</div><p>With α = 5% (two-sided) z<sub>α/2</sub> = 1.96, and with 80% power z<sub>β</sub> = 0.84. Small effects need huge samples, because the gap sits squared in the denominator.</p>" },
        { t: 'calc', title: 'Sample size and duration', help: 'Uses α = 5% two-sided and 80% power.', fields: [
          { id: 'p1', label: 'Baseline conversion (%)', value: 5 }, { id: 'p2', label: 'Conversion you want to detect (%)', value: 6 }, { id: 't', label: 'Visitors per day (both groups)', value: 2000 }],
          outputs: [
            { label: 'Users needed per group', fn: function (v) { var a = v.p1 / 100, b = v.p2 / 100; return Math.ceil(Math.pow(1.96 + 0.8416, 2) * (a * (1 - a) + b * (1 - b)) / Math.pow(b - a, 2)); } },
            { label: 'Total users', fn: function (v) { var a = v.p1 / 100, b = v.p2 / 100; return 2 * Math.ceil(Math.pow(1.96 + 0.8416, 2) * (a * (1 - a) + b * (1 - b)) / Math.pow(b - a, 2)); } },
            { label: 'Days needed', fn: function (v) { var a = v.p1 / 100, b = v.p2 / 100; return Math.ceil(2 * Math.ceil(Math.pow(1.96 + 0.8416, 2) * (a * (1 - a) + b * (1 - b)) / Math.pow(b - a, 2)) / v.t); }, note: 'Round up to whole weeks so every weekday is covered' }],
          takeaway: 'Detecting 5% to 6% needs about 8,156 users per group, 16,312 in total, so 9 days at 2,000 a day. Round up to 14 days to cover two full weeks. Try 5% to 5.5%: the sample roughly quadruples.' }
      ] },
      { title: 'Reading the result', blocks: [
        { t: 'html', html: "<p>For conversion rates, use the <b>two-proportion z-test</b>:</p><div class='formula'>p = (conversions A + conversions B) / (users A + users B)<br>z = (p<sub>B</sub> - p<sub>A</sub>) / √[ p(1 - p)(1/n<sub>A</sub> + 1/n<sub>B</sub>) ]</div><p>If the absolute value of z is above 1.96, the result is significant at 5%. In Python, statsmodels' proportions_ztest does this in one line.</p>" },
        { t: 'calc', title: 'Two-proportion z-test', help: 'Defaults: a new checkout button on a food delivery app. Enter B with more conversions than A, or swap them.', fields: [
          { id: 'na', label: 'Users in A', value: 4000 }, { id: 'ca', label: 'Conversions in A', value: 200 }, { id: 'nb', label: 'Users in B', value: 4000 }, { id: 'cb', label: 'Conversions in B', value: 248 }],
          outputs: [
            { label: 'Conversion A', fn: function (v) { return v.ca / v.na; }, fmt: 'pct' },
            { label: 'Conversion B', fn: function (v) { return v.cb / v.nb; }, fmt: 'pct' },
            { label: 'Relative lift of B over A', fn: function (v) { return (v.cb / v.nb) / (v.ca / v.na) - 1; }, fmt: 'pct' },
            { label: 'z statistic', fn: ztest },
            { label: 'p-value (two-sided)', fn: function (v) { return 2 * (1 - ncdf(Math.abs(ztest(v)))); } },
            { label: 'Verdict at 5%', fn: function (v) { return Math.abs(ztest(v)) > 1.96 ? 'Significant: reject H0' : 'Not significant: keep testing or keep A'; } }],
          takeaway: 'B converts at 6.2% against 5%, a 24% relative lift. z = 2.33 and p = 0.02, below 0.05, so the difference is unlikely to be noise. Change B to 220 conversions and the result is no longer significant.' },
        { t: 'callout', kind: 'warn', title: 'Mistakes that fake a winner', html: LMS.ul([
          "<b>Peeking:</b> checking daily and stopping the moment p dips below 0.05 inflates false positives. Fix the sample size first.",
          "<b>Too many metrics:</b> test 20 metrics and one will look significant by chance.",
          "<b>Novelty effect:</b> users click a new design because it is new. Run at least one to two full weeks.",
          "<b>Sample ratio mismatch:</b> a 50/50 split that arrives as 52/48 points to a tracking or assignment bug. Check it before reading results."]) }
      ] },
      { title: 'Check yourself', blocks: [
        { t: 'reveal', title: 'Try it and cue questions', items: [
          { q: 'Numerical: A has 5,000 users and 250 conversions, B has 5,000 users and 300 conversions. Compute z and decide at 5%.', a: "<p>pA = 5%, pB = 6%, pooled p = 5.5%. SE = √(0.055 x 0.945 x 0.0004) = 0.00456. z = 0.01 / 0.00456 = 2.19, above 1.96, so significant.</p>" },
          { q: 'Explain H0, H1, α, power and MDE in the context of an A/B test (5 marks).', a: "<p>Define each with a conversion-rate example, then show how α, power and MDE feed the sample size formula.</p>" },
          { q: 'Why is stopping a test early when p drops below 0.05 a problem?', a: "<p>p-values bounce around early on. Stopping at the first low value raises the real false-positive rate well above 5%.</p>" }
        ] },
        { t: 'quiz', id: 'fm2p6-quiz', title: 'Lesson 6 quiz', questions: [
          { q: 'The null hypothesis in an A/B test usually states:', options: ['B is better', 'There is no difference between A and B', 'A is better', 'The sample is too small'], answer: 1, why: 'H0 is no effect.' },
          { type: 'num', q: 'Visitors 1,500 a day and 21,000 users needed in total. Days needed?', answer: 14, why: '21,000 / 1,500.' },
          { q: 'A p-value of 0.03 with α = 0.05 means:', options: ['Accept H0', 'Reject H0', 'Test is invalid', 'Power is 97%'], answer: 1, why: '0.03 is below 0.05.' },
          { q: 'Halving the MDE makes the required sample size roughly:', options: ['Half', 'Double', 'Four times', 'Unchanged'], answer: 2, why: 'The gap is squared in the denominator.' },
          { q: 'A planned 50/50 split arrives as 55/45. This is:', options: ['A novelty effect', 'Sample ratio mismatch', 'Good randomisation', 'High power'], answer: 1, why: 'The assignment or tracking is broken.' }
        ] }
      ] }
    ]
  });
})();
