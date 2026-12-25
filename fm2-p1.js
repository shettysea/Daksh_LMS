LMS.lesson('fm2', {
  id: 'p1', minutes: 35,
  title: 'Churn analysis: who leaves and when',
  intro: "Winning a customer costs far more than keeping one. Learn to measure churn, tell its two types apart, spot the warning signs early and read a cohort table the way analysts at telecom and subscription companies do.",
  sections: [
    { title: 'What churn is', blocks: [
      { t: 'html', html: "<p><b>Churn</b> is a customer ending the relationship: cancelling a plan, porting a SIM, or simply never buying again. <b>Retention</b> is the opposite. In a subscription business churn is visible because the customer cancels. In retail it is silent: the customer just stops coming, so you define churn by a rule such as no purchase in 90 days.</p>" + LMS.tbl(['Type', 'What happens', 'Example', 'Typical fix'], [
        ['<b>Voluntary</b>', 'The customer decides to leave', 'Moves to a cheaper OTT plan, ports out to another telecom operator', 'Better value, service recovery, win-back offers'],
        ['<b>Involuntary</b>', 'The customer leaves without choosing to', 'Card expired, auto-debit failed, KYC not updated', 'Payment reminders, retries, card updater, grace periods']]) +
        "<div class='formula'>Churn rate = customers lost in the period / customers at the start of the period<br>Retention rate = 1 - churn rate</div>" +
        "<p>Count only customers who were there at the start. New customers who join mid-month are not in the denominator, otherwise growth hides churn.</p>" },
      { t: 'calc', title: 'Churn calculator', help: 'Defaults: a broadband provider in one month.', fields: [
        { id: 's', label: 'Customers at start of month', value: 10000 }, { id: 'l', label: 'Customers lost in the month', value: 500 }, { id: 'n', label: 'New customers in the month', value: 800 }],
        outputs: [
          { label: 'Monthly churn rate', fn: function (v) { return v.l / v.s; }, fmt: 'pct' },
          { label: 'Monthly retention rate', fn: function (v) { return 1 - v.l / v.s; }, fmt: 'pct' },
          { label: 'Annual churn if the monthly rate holds', fn: function (v) { return 1 - Math.pow(1 - v.l / v.s, 12); }, fmt: 'pct', note: '1 - retention to the power 12' },
          { label: 'Average customer lifetime (months)', fn: function (v) { return v.s / v.l; }, note: '1 / churn rate' },
          { label: 'Customers at end of month', fn: function (v) { return v.s - v.l + v.n; } }],
        takeaway: '5% monthly churn sounds small, yet it compounds to about 46% a year and an average lifetime of 20 months. The base still grew to 10,300 because 800 joined, which is exactly how growth hides a churn problem.' },
      { t: 'callout', kind: 'warn', title: 'Do not multiply by 12', html: "<p>5% a month is not 60% a year. Retention compounds: 0.95 to the power 12 is 0.54, so annual churn is 1 - 0.54 = 46%.</p>" }
    ] },
    { title: 'Warning signs before customers leave', blocks: [
      { t: 'html', html: LMS.ul([
        "<b>Usage drop:</b> fewer logins, less data used, fewer orders than the customer's own normal.",
        "<b>Service pain:</b> repeated complaints, long ticket resolution times, network or delivery failures.",
        "<b>Billing signals:</b> failed payments, a downgrade to a cheaper plan, disputes over a bill.",
        "<b>Contract timing:</b> plan or lock-in period ending, introductory discount expiring.",
        "<b>Market signals:</b> a competitor offer in the customer's area, a port-out request, a second SIM."]) +
        "<p>These signals become the <b>features</b> of a churn prediction model (Lesson 3).</p>" },
      { t: 'classify', id: 'fm2p1-type', title: 'Voluntary or involuntary?', prompt: 'Which type of churn is this?', categories: ['Voluntary', 'Involuntary'], items: [
        { text: 'A user cancels a music subscription because a rival bundles it free with a phone plan.', answer: 0, why: 'The customer chose to leave.' },
        { text: 'A gym membership lapses because the saved debit card expired.', answer: 1, why: 'Payment failure, not a decision.' },
        { text: 'A customer ports out after three dropped-call complaints.', answer: 0, why: 'A decision driven by poor service.' },
        { text: 'A prepaid number is deactivated because KYC was not updated in time.', answer: 1, why: 'An administrative cause the customer did not choose.' }
      ] }
    ] },
    { title: 'Cohort analysis', blocks: [
      { t: 'html', html: "<p>A <b>cohort</b> is a group of customers who joined in the same period. A cohort table shows what share of each cohort is still active one, two and three months later. Reading down a column compares cohorts at the same age, so you can see whether retention is improving.</p>" + LMS.tbl(['Joined', 'Month 0', 'Month 1', 'Month 2', 'Month 3'], [
        ['January (1,000)', '100%', '72%', '61%', '55%'],
        ['February (1,200)', '100%', '75%', '65%', '59%'],
        ['March (900)', '100%', '81%', '70%', ''],
        ['April (1,100)', '100%', '83%', '', '']]) +
        "<p><b>How to read it:</b> month 1 retention rose from 72% to 83% across cohorts. If an onboarding change went live in March, this is your evidence it worked. The blanks are months that have not happened yet.</p>" },
      { t: 'chart', type: 'line', title: 'Retention curves by cohort (illustrative)', labels: ['Month 0', 'Month 1', 'Month 2', 'Month 3'], series: [
        { name: 'January', values: [100, 72, 61, 55] }, { name: 'February', values: [100, 75, 65, 59] }], yTitle: '% still active', note: 'A curve that flattens means a loyal core has formed. A curve that keeps falling means nobody sticks.' }
    ] },
    { title: 'Use case: Jio and Airtel', blocks: [
      { t: 'html', html: "<p>When Jio launched in 2016 with free data and calls, Indian telecom saw churn on a huge scale: many prepaid users moved or kept a second SIM. Operators responded in different ways. Airtel leaned on bundled data plans, content and a push toward higher-value postpaid customers, while tracking churn by circle, plan and customer value.</p><p>The analytics lesson: <b>not all churn costs the same</b>. Losing a low-usage prepaid user hurts far less than losing a high-ARPU postpaid family plan, so retention budgets go to the customers whose loss would cost the most.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: 25,000 subscribers at the start of the quarter, 2,000 cancelled, 3,500 joined. Find quarterly churn and retention.', a: "<p>Churn = 2,000 / 25,000 = 8%. Retention = 92%. The new joiners do not enter the calculation.</p>" },
        { q: 'Differentiate voluntary and involuntary churn with one example and one fix each.', a: "<p>Voluntary: the customer chooses to leave, for example for a cheaper rival; fix with value or win-back offers. Involuntary: a failed payment or expired card; fix with payment retries and reminders.</p>" },
        { q: 'Why is cohort analysis better than a single overall churn number?', a: "<p>The overall number mixes old and new customers. Cohorts compare customers at the same age, so you can see whether changes for newer customers actually improved retention.</p>" }
      ] },
      { t: 'quiz', id: 'fm2p1-quiz', title: 'Lesson 1 quiz', questions: [
        { type: 'num', q: '8,000 customers at the start, 400 lost in the month. Monthly churn in percent?', answer: 5, why: '400 / 8,000 = 0.05.' },
        { type: 'num', q: 'Monthly churn is 2%. Average customer lifetime in months?', answer: 50, why: '1 / 0.02.' },
        { q: 'A failed auto-debit causes a cancellation. This is:', options: ['Voluntary churn', 'Involuntary churn', 'Not churn', 'Negative churn'], answer: 1, why: 'The customer did not choose to leave.' },
        { q: 'In a cohort table, reading down one column compares:', options: ['One cohort over time', 'Different cohorts at the same age', 'Revenue by product', 'Churn by region'], answer: 1, why: 'Each column is a fixed age since joining.' },
        { q: 'Why should new customers be left out of the churn denominator?', options: ['They never churn', 'Including them makes growth hide churn', 'They are counted twice', 'It is a legal rule'], answer: 1, why: 'Churn is measured on the base you started with.' }
      ] }
    ] }
  ]
});
