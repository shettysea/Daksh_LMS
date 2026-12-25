LMS.lesson('fm3', {
  id: 'p2', minutes: 35,
  title: 'Additive versus multiplicative, and decomposition',
  intro: "Decomposition splits a series into trend, seasonal and residual parts so you can study each one. The first decision is how those parts combine: by adding or by multiplying.",
  sections: [
    { title: 'Two ways the parts combine', blocks: [
      { t: 'html', html: "<div class='formula'>Additive: Y = T + S + R<br>Multiplicative: Y = T x S x R</div>" + LMS.tbl(['', 'Additive', 'Multiplicative'], [
        ['Seasonal swing', 'Same size in rupees every year', 'Grows in proportion to the trend'],
        ['Seasonal effect read as', '+₹30 lakh in October', '1.35 times the trend in October (35% above)'],
        ['Seasonal values', 'Sum to about 0 over a year', 'Average to about 1 over a year'],
        ['Typical data', 'Stable mature series, temperatures', 'Growing sales, revenue, passenger numbers, prices']]) +
        "<p><b>How to choose:</b> look at the line plot. If the peaks and troughs fan out as the series rises, as in the chart in Lesson 1, use multiplicative. If the band stays the same width, use additive.</p>" },
      { t: 'calc', title: 'Seasonal index and deseasonalising', help: 'A seasonal index of 1.35 means the month is usually 35% above trend. Defaults: October of a retailer.', fields: [
        { id: 'y', label: 'Actual sales this month (₹ lakh)', value: 192 }, { id: 's', label: 'Seasonal index for the month', value: 1.35 }],
        outputs: [
          { label: 'Deseasonalised sales', fn: function (v) { return v.y / v.s; }, note: 'Actual / seasonal index' },
          { label: 'Part due to the season', fn: function (v) { return v.y - v.y / v.s; } }],
        takeaway: '192 / 1.35 = 142.22, close to the trend of 142. October looks like a record, but after removing the festival effect it is a normal month. That is why analysts compare deseasonalised numbers.' }
    ] },
    { title: 'The log transform', blocks: [
      { t: 'html', html: "<p>Taking logs turns multiplication into addition: log(T x S x R) = log T + log S + log R. So a multiplicative series becomes additive on the log scale, which most models handle better. Logs also steady a variance that grows with the level, which helps the stationarity tests in Lesson 4. After forecasting on the log scale, transform back with the exponential.</p><p>Logs need positive values. Sales, prices and passenger counts qualify; profit, which can be negative, does not.</p>" }
    ] },
    { title: 'Classical decomposition and STL', blocks: [
      { t: 'stepper', title: 'Classical decomposition, step by step', help: 'This is what seasonal_decompose in statsmodels does.', steps: [
        { title: 'Estimate the trend', text: 'Take a centred moving average over one full season (12 months). It smooths away the season and leaves the trend.', example: 'The 12-month centred average for October year 2 is about 142.' },
        { title: 'Remove the trend', text: 'Additive: Y - T. Multiplicative: Y / T. What is left is season plus noise.', example: '192 / 142 = 1.35.' },
        { title: 'Average by month', text: 'Average the detrended values for each calendar month across years to get the seasonal index, then adjust so the indices average to 1 (or sum to 0).', example: 'October averages about 1.35 across years.' },
        { title: 'Get the residual', text: 'Residual = Y / (T x S), or Y - T - S. It should look like random noise. A pattern left in it means the model missed something.', example: 'A big residual in one April points to a one-off event worth investigating.' }
      ] },
      { t: 'html', html: "<p><b>STL</b> (Seasonal and Trend decomposition using Loess) is the modern choice. It fits local smooth curves instead of fixed averages, so:</p>" + LMS.ul([
        "the seasonal pattern can change slowly over the years, for example as online sales shift the festival peak earlier;",
        "it is robust to outliers when you set robust=True, so one bad month does not distort the pattern;",
        "it handles any seasonal period, not just monthly or quarterly.",
        "It is additive only, so log the series first if the seasonality is multiplicative."]) }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: trend 500, seasonal index 0.8, residual factor 1.02. Multiplicative value of Y?', a: "<p>500 x 0.8 x 1.02 = 408.</p>" },
        { q: 'Numerical: December sales ₹330 lakh with a seasonal index of 1.1. Deseasonalised sales?', a: "<p>330 / 1.1 = ₹300 lakh.</p>" },
        { q: 'Compare additive and multiplicative models and explain how a log transform links them (5 marks).', a: "<p>Formulas, the table rows, the visual test, then log(T x S x R) = log T + log S + log R.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p2-quiz', title: 'Lesson 2 quiz', questions: [
        { q: 'Seasonal swings that grow as sales grow suggest:', options: ['Additive model', 'Multiplicative model', 'No seasonality', 'A random walk'], answer: 1, why: 'The swing is proportional to the level.' },
        { type: 'num', q: 'Trend 200 and seasonal index 1.25. Expected value before noise?', answer: 250, why: '200 x 1.25.' },
        { type: 'num', q: 'Actual 90 with seasonal index 0.9. Deseasonalised value?', answer: 100, why: '90 / 0.9.' },
        { q: 'In a multiplicative model the seasonal indices over a year average to about:', options: ['0', '1', '12', '100'], answer: 1, why: 'Above-1 months balance below-1 months.' },
        { q: 'A key advantage of STL over classical decomposition is:', options: ['It needs no data', 'The seasonal pattern can change over time', 'It is multiplicative only', 'It forecasts automatically'], answer: 1, why: 'Loess lets the season evolve.' }
      ] }
    ] }
  ]
});
