LMS.lesson('fm3', {
  id: 'p4', minutes: 40,
  title: 'Stationarity, ADF and KPSS tests, and differencing',
  intro: "ARIMA-type models assume the series behaves the same way over time. Learn what stationarity means, why stock prices fail it, how to test for it with two opposite tests, and how differencing fixes it.",
  sections: [
    { title: 'What stationary means', blocks: [
      { t: 'html', html: LMS.tbl(['Type', 'Definition', 'In practice'], [
        ['<b>Strict stationarity</b>', 'The whole probability distribution is the same at every point in time', 'Too strong to check; rarely used directly'],
        ['<b>Weak (covariance) stationarity</b>', 'Constant mean, constant variance, and autocovariance that depends only on the lag, not on the date', 'What ARIMA needs and what tests check']]) +
        "<p>A series with a trend fails (the mean moves). A series whose swings grow fails (the variance moves). A series with strong seasonality also fails until it is seasonally differenced.</p><p>A <b>random walk</b> is the classic non-stationary series: today = yesterday + a random shock. Stock prices behave close to this, which is why analysts model <b>returns</b> rather than prices. White noise, by contrast, is stationary: independent shocks around a fixed mean.</p>" },
      { t: 'classify', id: 'fm3p4-stat', title: 'Stationary or not?', prompt: 'This series is most likely:', categories: ['Stationary', 'Non-stationary'], items: [
        { text: 'Daily closing price of a large Indian bank stock over five years.', answer: 1, why: 'Prices wander like a random walk.' },
        { text: 'Daily percentage returns of the same stock.', answer: 0, why: 'Returns fluctuate around a stable mean, though volatility can cluster.' },
        { text: 'Monthly sales of a fast-growing D2C brand.', answer: 1, why: 'The trend moves the mean.' },
        { text: 'Random numbers drawn from the same distribution each day.', answer: 0, why: 'White noise.' },
        { text: 'Monthly AC sales with a big summer peak every year.', answer: 1, why: 'Seasonality makes the mean depend on the month.' }
      ] }
    ] },
    { title: 'Testing: ADF and KPSS', blocks: [
      { t: 'html', html: LMS.tbl(['Test', 'Null hypothesis H0', 'Small p-value (below 0.05) means'], [
        ['<b>ADF</b> (Augmented Dickey-Fuller)', 'The series has a unit root: it is non-stationary', 'Reject H0: the series is stationary'],
        ['<b>KPSS</b>', 'The series is stationary', 'Reject H0: the series is non-stationary']]) +
        "<p>The two tests have <b>opposite</b> null hypotheses, so running both gives a firmer answer:</p>" + LMS.tbl(['ADF result', 'KPSS result', 'Conclusion', 'Action'], [
        ['Stationary', 'Stationary', 'Stationary', 'Model as it is (d = 0)'],
        ['Non-stationary', 'Non-stationary', 'Non-stationary', 'Difference the series'],
        ['Non-stationary', 'Stationary', 'Trend-stationary', 'Remove the trend (detrend)'],
        ['Stationary', 'Non-stationary', 'Difference-stationary', 'Difference the series']]) },
      { t: 'calc', title: 'Read the two tests together', help: 'Enter the p-values from adfuller and kpss in statsmodels. α = 0.05.', fields: [
        { id: 'a', label: 'ADF p-value', value: 0.62 }, { id: 'k', label: 'KPSS p-value', value: 0.01 }],
        outputs: [
          { label: 'ADF says', fn: function (v) { return v.a < 0.05 ? 'Stationary (reject unit root)' : 'Non-stationary (cannot reject unit root)'; } },
          { label: 'KPSS says', fn: function (v) { return v.k < 0.05 ? 'Non-stationary (reject stationarity)' : 'Stationary (cannot reject stationarity)'; } },
          { label: 'Conclusion', fn: function (v) { var A = v.a < 0.05, K = v.k >= 0.05; return A && K ? 'Stationary: use d = 0' : !A && !K ? 'Non-stationary: difference it' : !A && K ? 'Trend-stationary: detrend it' : 'Difference-stationary: difference it'; } }],
        takeaway: 'ADF p = 0.62 and KPSS p = 0.01 both point to non-stationary. Take the first difference and test again. Try ADF 0.01 with KPSS 0.20: both agree the series is stationary.' }
    ] },
    { title: 'Differencing', blocks: [
      { t: 'html', html: "<div class='formula'>First difference: ΔY<sub>t</sub> = Y<sub>t</sub> - Y<sub>t-1</sub><br>Seasonal difference: Y<sub>t</sub> - Y<sub>t-m</sub> (m = 12 for monthly data)</div>" +
        "<p>One difference usually removes a linear trend; a second difference handles a curving trend but is rarely needed. Each difference you take is one step of d in ARIMA. A seasonal difference is one step of D in SARIMA (Lesson 7). Do not over-difference: if the ACF at lag 1 goes strongly negative (around -0.5 or below), you have probably differenced too much.</p>" },
      { t: 'calc', title: 'Difference a short series', help: 'Monthly sales of a growing brand. Enter four values, oldest first.', fields: [
        { id: 'a', label: 'Month 1', value: 100 }, { id: 'b', label: 'Month 2', value: 108 }, { id: 'c', label: 'Month 3', value: 115 }, { id: 'd', label: 'Month 4', value: 124 }],
        outputs: [
          { label: 'Differences', fn: function (v) { return [v.b - v.a, v.c - v.b, v.d - v.c].join(', '); } },
          { label: 'Mean of differences', fn: function (v) { return (v.d - v.a) / 3; } },
          { label: 'Second differences', fn: function (v) { return [(v.c - v.b) - (v.b - v.a), (v.d - v.c) - (v.c - v.b)].join(', '); } }],
        takeaway: 'The levels climb from 100 to 124, but the first differences (8, 7, 9) hover around 8. The trend is gone and the differenced series has a steady mean.' }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'An ADF test gives p = 0.003. What do you conclude?', a: "<p>Reject the unit root null: the series is stationary at the 5% level.</p>" },
        { q: 'Why do analysts model stock returns instead of prices?', a: "<p>Prices behave like a random walk and are non-stationary. Returns are close to stationary, so ARIMA-type assumptions hold better.</p>" },
        { q: 'Explain stationarity, the ADF and KPSS tests, and differencing (8 to 10 marks).', a: "<p>Weak stationarity conditions, random walk example, both tests with their nulls, the four-case table, first and seasonal differencing, over-differencing warning.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p4-quiz', title: 'Lesson 4 quiz', questions: [
        { q: 'The null hypothesis of the ADF test is:', options: ['The series is stationary', 'The series has a unit root', 'Residuals are white noise', 'There is seasonality'], answer: 1, why: 'ADF tests for a unit root.' },
        { q: 'KPSS p-value is 0.01. The series is:', options: ['Stationary', 'Non-stationary', 'Seasonal', 'White noise'], answer: 1, why: 'KPSS rejects its stationary null.' },
        { type: 'num', q: 'Y is 50 then 56. First difference?', answer: 6, why: '56 - 50.' },
        { q: 'Weak stationarity does NOT require:', options: ['Constant mean', 'Constant variance', 'Autocovariance depending only on lag', 'A normal distribution'], answer: 3, why: 'Normality is not part of the definition.' },
        { q: 'For monthly data, a seasonal difference subtracts the value from:', options: ['1 month ago', '4 months ago', '12 months ago', '7 days ago'], answer: 2, why: 'm = 12.' }
      ] }
    ] }
  ]
});
