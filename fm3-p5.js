LMS.lesson('fm3', {
  id: 'p5', minutes: 35,
  title: 'ACF and PACF: reading a series\' memory',
  intro: "How strongly does today depend on yesterday, last week or last year? The ACF and PACF plots answer that, and their shapes tell you the p and q of your model.",
  sections: [
    { title: 'Two correlation plots', blocks: [
      { t: 'html', html: LMS.tbl(['Plot', 'Measures', 'Analogy'], [
        ['<b>ACF</b> (autocorrelation function)', 'Correlation between the series and itself k periods earlier, including effects passed through the lags in between', 'Total effect of last week on today'],
        ['<b>PACF</b> (partial autocorrelation function)', 'Correlation at lag k after removing the effect of lags 1 to k - 1', 'Direct effect of last week on today, holding the days in between fixed']]) +
        "<p>Both plots show a bar per lag and a shaded <b>confidence band</b>. A bar outside the band is significant; a bar inside it could be chance.</p><div class='formula'>Approximate 95% band = ± 1.96 / √n</div>" },
      { t: 'calc', title: 'Is this autocorrelation significant?', help: 'n is the number of observations used.', fields: [{ id: 'n', label: 'Number of observations (n)', value: 100 }, { id: 'r', label: 'Autocorrelation at the lag (enter as positive)', value: 0.25 }],
        outputs: [
          { label: 'Band', fn: function (v) { return '± ' + (1.96 / Math.sqrt(v.n)).toFixed(3); } },
          { label: 'Verdict', fn: function (v) { return v.r > 1.96 / Math.sqrt(v.n) ? 'Significant: outside the band' : 'Not significant: inside the band'; } }],
        takeaway: 'With 100 points the band is ±0.196, so 0.25 is significant. With only 36 points the band widens to ±0.327 and the same 0.25 is not.' },
      { t: 'chart', type: 'bar', title: 'ACF of an AR(1) series with φ = 0.7 (theory)', labels: ['Lag 1', 'Lag 2', 'Lag 3', 'Lag 4', 'Lag 5', 'Lag 6'], series: [{ name: 'ACF', values: [0.7, 0.49, 0.343, 0.24, 0.168, 0.118] }], yTitle: 'Autocorrelation', note: 'The ACF decays gradually (0.7, 0.49, 0.34 ...), each bar φ times the one before. The PACF of the same series has one spike at lag 1 and nothing after. That pairing is the AR(1) signature.' }
    ] },
    { title: 'Identifying the model', blocks: [
      { t: 'html', html: LMS.tbl(['Model', 'ACF', 'PACF'], [
        ['<b>AR(p)</b>', 'Decays gradually (tails off)', 'Cuts off after lag p'],
        ['<b>MA(q)</b>', 'Cuts off after lag q', 'Decays gradually (tails off)'],
        ['<b>ARMA(p, q)</b>', 'Tails off', 'Tails off'],
        ['<b>White noise</b>', 'No significant bars', 'No significant bars'],
        ['<b>Non-stationary</b>', 'Decays very slowly from near 1', 'Big spike at lag 1'],
        ['<b>Seasonal (monthly)</b>', 'Spikes at lags 12, 24, 36', 'Spike at lag 12']]) +
        "<p>Memory aid: <b>PACF picks p</b>, ACF gives q. Always check stationarity first: on a trending series the ACF decays slowly whatever the true model, so difference before you read it. Real data is messy, so use the plots for candidates and let AIC pick between them (Lesson 6).</p>" },
      { t: 'classify', id: 'fm3p5-id', title: 'Identify the model', prompt: 'These plots suggest:', categories: ['AR(1)', 'AR(2)', 'MA(1)', 'ARMA', 'Needs differencing'], items: [
        { text: 'ACF tails off; PACF has significant spikes at lags 1 and 2, then nothing.', answer: 1, why: 'PACF cuts off after lag 2.' },
        { text: 'ACF has one significant spike at lag 1; PACF tails off.', answer: 2, why: 'ACF cuts off after lag 1.' },
        { text: 'ACF starts near 0.98 and falls very slowly over 30 lags.', answer: 4, why: 'Classic sign of a trend or unit root.' },
        { text: 'Both ACF and PACF tail off gradually.', answer: 3, why: 'Neither cuts off.' },
        { text: 'ACF tails off; PACF has a single spike at lag 1.', answer: 0, why: 'PACF cuts off after lag 1.' }
      ] }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: 144 monthly observations. What is the 95% band?', a: "<p>1.96 / 12 = ±0.163.</p>" },
        { q: 'Differentiate ACF and PACF.', a: "<p>ACF includes indirect effects through intermediate lags; PACF measures only the direct effect at lag k after removing the lags between.</p>" },
        { q: 'Explain how ACF and PACF are used to identify AR and MA orders (5 marks).', a: "<p>Use the identification table, add the stationarity check first and the seasonal spikes case.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p5-quiz', title: 'Lesson 5 quiz', questions: [
        { type: 'num', q: 'n = 400. Half-width of the 95% band (3 decimals)?', answer: 0.098, tol: 0.001, why: '1.96 / 20.' },
        { q: 'PACF cuts off after lag 3 and ACF tails off. The model is:', options: ['MA(3)', 'AR(3)', 'ARMA(3, 3)', 'White noise'], answer: 1, why: 'PACF picks p.' },
        { q: 'ACF spikes at lags 12 and 24 in monthly data indicate:', options: ['A trend', 'Annual seasonality', 'White noise', 'An MA(1)'], answer: 1, why: 'Repeats every 12 months.' },
        { q: 'For an AR(1) with φ = 0.5, the theoretical ACF at lag 2 is:', options: ['0.5', '0.25', '1', '0'], answer: 1, why: 'φ squared.' },
        { q: 'Why test stationarity before reading the ACF?', options: ['ACF needs normal data', 'A trend makes the ACF decay slowly and hide the true order', 'It is faster', 'PACF requires it but ACF does not'], answer: 1, why: 'Non-stationarity swamps the pattern.' }
      ] }
    ] }
  ]
});
