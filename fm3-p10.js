LMS.lesson('fm3', {
  id: 'p10', minutes: 40,
  title: 'Forecasting sales, demand and revenue',
  intro: "Every plan in a business starts with a forecast: how much stock to send to each store, how much network capacity to add, how much revenue to promise the board. Learn how the models of this module are used for each, and how to build a driver-based revenue forecast with scenarios.",
  sections: [
    { title: 'Sales forecasting in retail', blocks: [
      { t: 'html', html: "<p>A retail chain such as DMart or Reliance Retail forecasts sales for thousands of products in hundreds of stores. Typical practice:</p>" + LMS.ul([
        "<b>Level:</b> forecast at store and product-category level weekly, then split down to items and days using recent shares.",
        "<b>Seasonality:</b> weekly (weekend peaks), monthly (salary days) and annual (Diwali, monsoon, back to school). SARIMA or STL plus a model of the remainder handles these.",
        "<b>Moving festivals:</b> Diwali and Eid change dates, so they enter as dummy variables in SARIMAX (Lesson 7).",
        "<b>New stores and products:</b> no history, so borrow the pattern of similar stores or products.",
        "<b>Validation:</b> split by time, never randomly: train on earlier weeks and test on later ones, then roll the window forward (walk-forward validation). Report MAPE or RMSE (Module 1, Lesson 6)."]) }
    ] },
    { title: 'Demand prediction with drivers', blocks: [
      { t: 'html', html: "<p>Demand often depends on things you can plan or observe, so ARIMAX or SARIMAX beats a pure time series model. A telecom operator such as Jio planning network capacity forecasts data demand by circle from past traffic plus drivers: subscriber growth, the share of 5G handsets, tariff changes, and events such as cricket tournaments or festivals that cause traffic spikes.</p>" + LMS.tbl(['Approach', 'Uses', 'Best when'], [
        ['ARIMA or SARIMA', 'Only the series\' own past', 'Stable patterns, no known drivers'],
        ['ARIMAX or SARIMAX', 'Own past plus exogenous drivers', 'Drivers are known or planned in advance'],
        ['Regression or machine learning with lag features', 'Many drivers and lagged values', 'Lots of data across many series']]) }
    ] },
    { title: 'Revenue forecasting', blocks: [
      { t: 'html', html: "<div class='formula'>Revenue = volume x price<br>Driver-based: revenue = active users x ARPU<br>Active users next month = active users x (1 - churn) + new users</div><p>A <b>driver-based</b> forecast models the levers the business controls or tracks, such as new sign-ups, churn and average revenue per user (ARPU), instead of extrapolating revenue directly. It links finance to marketing: a churn improvement from Module 2 shows up straight away in the revenue line. The user base tends toward a ceiling of new users / churn.</p>" },
      { t: 'calc', title: 'EdTech SaaS revenue model', help: 'Defaults: a subscription learning platform. Monthly figures.', fields: [
        { id: 'u', label: 'Active users today', value: 10000 }, { id: 'n', label: 'New users per month', value: 1000 }, { id: 'c', label: 'Monthly churn (%)', value: 5 }, { id: 'a', label: 'ARPU per month (₹)', value: 500 }],
        outputs: [
          { label: 'Users next month', fn: function (v) { return v.u * (1 - v.c / 100) + v.n; } },
          { label: 'Revenue next month', fn: function (v) { return (v.u * (1 - v.c / 100) + v.n) * v.a; }, fmt: 'inr' },
          { label: 'Users after 12 months', fn: function (v) { var k = Math.pow(1 - v.c / 100, 12); return v.u * k + v.n * (1 - k) / (v.c / 100); } },
          { label: 'Monthly revenue after 12 months', fn: function (v) { var k = Math.pow(1 - v.c / 100, 12); return (v.u * k + v.n * (1 - k) / (v.c / 100)) * v.a; }, fmt: 'inr' },
          { label: 'Ceiling on users (new / churn)', fn: function (v) { return v.n / (v.c / 100); } }],
        takeaway: 'Users grow to 10,500 next month and about 14,596 in a year, so monthly revenue rises from ₹52.5 lakh to about ₹73 lakh. With 5% churn the base can never pass 20,000 users. Cut churn to 4% and the ceiling moves to 25,000.' },
      { t: 'tabs', title: 'Scenario analysis', tabs: [
        { label: 'Base case', html: "<p>The most likely values: 1,000 new users a month, 5% churn, ₹500 ARPU. This is the plan the budget is built on.</p>" },
        { label: 'Best case', html: "<p>A strong admissions season and a successful referral scheme: 1,300 new users, 4% churn, ₹520 ARPU. Shows the upside and the capacity needed if it happens.</p>" },
        { label: 'Worst case', html: "<p>A new free competitor: 700 new users, 7% churn, ₹450 ARPU. Shows how much cash cushion the business needs.</p>" },
        { label: 'How to present', html: "<p>Show the three revenue paths on one line chart with the base case highlighted, list the assumptions behind each, and name the one or two drivers that move the result most. Decision-makers care more about which lever matters than about the exact number.</p>" }
      ] }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: 20,000 users, 3% monthly churn, 1,200 new users, ARPU ₹300. Users and revenue next month?', a: "<p>20,000 x 0.97 + 1,200 = 20,600 users. Revenue = 20,600 x 300 = ₹61,80,000.</p>" },
        { q: 'Why must time series models be validated with a time-based split?', a: "<p>A random split lets the model learn from the future to predict the past, which inflates accuracy. Real forecasts only ever have the past.</p>" },
        { q: 'Explain driver-based revenue forecasting with scenarios for a SaaS business (8 to 10 marks).', a: "<p>Revenue = users x ARPU, the user flow equation, a worked month, the ceiling, then best, base and worst scenarios with their assumptions.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p10-quiz', title: 'Lesson 10 quiz', questions: [
        { type: 'num', q: '8,000 users, 10% churn, 500 new users. Users next month?', answer: 7700, why: '8,000 x 0.9 + 500.' },
        { type: 'num', q: '600 new users a month and 3% churn. Ceiling on users?', answer: 20000, why: '600 / 0.03.' },
        { q: 'Diwali falls in different months in different years. In a monthly SARIMAX it is best handled as:', options: ['Ignored', 'A festival dummy on the actual month', 'A higher d', 'A log transform'], answer: 1, why: 'A fixed 12-month season cannot track a moving date.' },
        { q: 'Walk-forward validation means:', options: ['Random train-test split', 'Training on earlier data and testing on the next period, then rolling forward', 'Testing on the training data', 'Using only the latest month'], answer: 1, why: 'It mimics real forecasting.' },
        { q: 'A driver-based revenue model is most useful because:', options: ['It needs no data', 'It links revenue to levers the business can act on', 'It is always more accurate', 'It avoids scenarios'], answer: 1, why: 'Managers can see which lever moves revenue.' }
      ] }
    ] }
  ]
});
