LMS.lesson('fm3', {
  id: 'p3', minutes: 35,
  title: 'Moving averages and the building blocks of ARIMA',
  intro: "Moving averages are the simplest way to smooth noise and see the direction of a series. They also lead straight into the three numbers p, d and q that define every ARIMA model.",
  sections: [
    { title: 'Three moving averages', blocks: [
      { t: 'html', html: LMS.tbl(['Type', 'Formula', 'Weights', 'Reacts to new data'], [
        ['<b>Simple (SMA)</b>', 'Average of the last n values', 'Equal', 'Slowly'],
        ['<b>Weighted (WMA)</b>', 'Sum of weight x value / sum of weights', 'Linear: newest gets n, oldest gets 1', 'Faster'],
        ['<b>Exponential (EMA)</b>', 'α x latest value + (1 - α) x previous EMA', 'Decay geometrically, never reach zero', 'Fastest for the same span']]) +
        "<p>For an EMA quoted as an n-period span, α = 2 / (n + 1). A 12-day EMA uses α = 2 / 13 = 0.154. A larger α reacts faster but is noisier. Exponential smoothing for forecasting (simple, Holt and Holt-Winters) builds on the same idea.</p>" },
      { t: 'calc', title: 'SMA, WMA and EMA', help: 'Enter the last three values, oldest first. Defaults: weekly orders of a cloud kitchen.', fields: [
        { id: 'a', label: 'Value 3 weeks ago', value: 100 }, { id: 'b', label: 'Value 2 weeks ago', value: 110 }, { id: 'c', label: 'Latest value', value: 120 },
        { id: 'al', label: 'EMA smoothing α (0 to 1)', value: 0.5 }, { id: 'pe', label: 'Previous EMA', value: 105 }],
        outputs: [
          { label: '3-period SMA', fn: function (v) { return (v.a + v.b + v.c) / 3; } },
          { label: '3-period WMA (weights 1, 2, 3)', fn: function (v) { return (v.a + 2 * v.b + 3 * v.c) / 6; } },
          { label: 'New EMA', fn: function (v) { return v.al * v.c + (1 - v.al) * v.pe; } }],
        takeaway: 'SMA 110, WMA 113.33, EMA 112.5. In a rising series the SMA lags most, because it gives the oldest value as much say as the newest.' },
      { t: 'callout', kind: 'warn', title: 'Moving averages lag', html: "<p>Every trailing moving average sits behind a turning point. A 12-month SMA of a series that peaks today will keep rising for months. That is the price of smoothness, and it matters in the trading signals of Lesson 9.</p>" }
    ] },
    { title: 'From smoothing to modelling: p, d and q', blocks: [
      { t: 'html', html: "<p>ARIMA stands for AutoRegressive Integrated Moving Average. It is written ARIMA(p, d, q):</p>" + LMS.tbl(['Letter', 'Name', 'Meaning', 'Read it from'], [
        ['<b>p</b>', 'Autoregressive order', 'How many past values of the series enter the model', 'PACF plot (Lesson 5)'],
        ['<b>d</b>', 'Order of differencing', 'How many times you difference to make the series stationary', 'ADF and KPSS tests (Lesson 4)'],
        ['<b>q</b>', 'Moving average order', 'How many past forecast errors enter the model', 'ACF plot (Lesson 5)']]) +
        "<p>Careful: the <b>MA in ARIMA</b> is not a moving average of the data. It is a weighted sum of past forecast errors (shocks). The shared name confuses many students.</p>" },
      { t: 'html', html: "<p><b>Exogenous variables</b> are outside drivers you also know, such as price, promotions, holidays, rainfall or ad spend. Adding them turns ARIMA into ARIMAX, or SARIMAX with seasonality (Lesson 7). You must know or forecast their future values too, otherwise the model cannot forecast.</p>" },
      { t: 'classify', id: 'fm3p3-pdq', title: 'p, d or q?', prompt: 'This describes:', categories: ['p', 'd', 'q'], items: [
        { text: 'Today\'s sales depend on sales one and two days ago.', answer: 0, why: 'Past values: autoregressive.' },
        { text: 'The series has a trend, so you take the first difference.', answer: 1, why: 'Differencing order.' },
        { text: 'Yesterday\'s surprise (forecast error) still affects today.', answer: 2, why: 'Past errors: moving average part.' },
        { text: 'The ADF test fails until the series is differenced twice.', answer: 1, why: 'd = 2.' }
      ] }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: values 40, 44, 50 (oldest first). Find the 3-period SMA and WMA.', a: "<p>SMA = 134 / 3 = 44.67. WMA = (40 + 88 + 150) / 6 = 46.33.</p>" },
        { q: 'Numerical: previous EMA 200, new value 230, α = 0.2. New EMA?', a: "<p>0.2 x 230 + 0.8 x 200 = 206.</p>" },
        { q: 'Explain p, d and q of ARIMA and how each is chosen.', a: "<p>p from PACF, d from stationarity tests, q from ACF, as in the table.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p3-quiz', title: 'Lesson 3 quiz', questions: [
        { type: 'num', q: 'Values 10, 20, 30. 3-period SMA?', answer: 20, why: '60 / 3.' },
        { type: 'num', q: 'EMA span 9 days. α (3 decimals)?', answer: 0.2, tol: 0.001, why: '2 / (9 + 1).' },
        { q: 'Which moving average reacts fastest to a new value?', options: ['SMA', 'WMA', 'EMA', 'All the same'], answer: 2, why: 'EMA puts the most weight on the latest value.' },
        { q: 'In ARIMA, the MA term uses:', options: ['A moving average of the data', 'Past forecast errors', 'Future values', 'Seasonal dummies'], answer: 1, why: 'MA terms model past shocks.' },
        { q: 'In ARIMA(2, 1, 0), d = 1 means:', options: ['Two lags', 'One difference', 'One error term', 'No model'], answer: 1, why: 'The series was differenced once.' }
      ] }
    ] }
  ]
});
