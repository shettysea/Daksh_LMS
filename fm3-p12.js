LMS.lesson('fm3', {
  id: 'p12', minutes: 30,
  title: 'Revision: formula sheet and exam practice',
  intro: "Module 3 on one page: every formula, the comparisons examiners like, likely questions with pointers to the lesson, and six numericals to test yourself.",
  sections: [
    { title: 'Formula sheet', blocks: [
      { t: 'filterTable', title: 'Formula finder', placeholder: 'Filter by topic, e.g. ADF or Sharpe', headers: ['Topic', 'Formula'], rows: [
        ['Additive model', 'Y = T + S + R'], ['Multiplicative model', 'Y = T x S x R'], ['Deseasonalised value', 'Actual / seasonal index'], ['Year-on-year growth', 'This month / same month last year - 1'],
        ['SMA', 'Mean of the last n values'], ['WMA', 'Sum of weight x value / sum of weights'], ['EMA', 'α x latest + (1 - α) x previous EMA, α = 2 / (n + 1)'],
        ['First difference', 'Y(t) - Y(t-1)'], ['Seasonal difference', 'Y(t) - Y(t-m)'], ['ADF', 'H0: unit root (non-stationary)'], ['KPSS', 'H0: stationary'], ['ACF band', '± 1.96 / √n'],
        ['AR(1) forecast', 'c + φ x Y(t), mean = c / (1 - φ)'], ['AIC', '2k - 2 ln L'], ['BIC', 'k ln n - 2 ln L'], ['Ljung-Box', 'H0: residuals are white noise'], ['SARIMA', '(p, d, q)(P, D, Q)m'],
        ['Simple return', 'P(t) / P(t-1) - 1'], ['Log return', 'ln(P(t) / P(t-1))'], ['Annual volatility', 'Daily σ x √252'], ['1-day 95% VaR', '1.645 x daily σ x value'],
        ['Beta', 'Cov(stock, market) / Var(market)'], ['Sharpe ratio', '(Return - risk-free) / volatility'],
        ['MACD', '12-day EMA - 26-day EMA; signal = 9-day EMA of MACD'], ['Bollinger Bands', '20-day SMA ± 2 standard deviations'],
        ['Users next period', 'Users x (1 - churn) + new users'], ['User ceiling', 'New users / churn'], ['Revenue (driver-based)', 'Active users x ARPU']] }
    ] },
    { title: 'Quick comparisons to memorise', blocks: [
      { t: 'html', html: LMS.tbl(['Pair', 'Key difference'], [
        ['Seasonal vs cyclical', 'Fixed calendar period vs no fixed period, tied to the economy'],
        ['Additive vs multiplicative', 'Constant seasonal swing vs swing that grows with the level'],
        ['Classical decomposition vs STL', 'Fixed moving averages, fixed season vs loess, season can change, robust'],
        ['SMA vs EMA', 'Equal weights, slower vs more weight on recent values, faster'],
        ['ADF vs KPSS', 'H0 non-stationary vs H0 stationary'],
        ['ACF vs PACF', 'Total correlation at lag k vs direct correlation after removing shorter lags'],
        ['AR vs MA', 'Depends on past values vs depends on past errors'],
        ['AIC vs BIC', 'Lighter penalty vs heavier penalty, picks smaller models'],
        ['SARIMA vs SARIMAX', 'Own past only vs own past plus exogenous drivers'],
        ['Simple vs log return', 'Adds across stocks vs adds across time'],
        ['Historical vs implied volatility', 'From past returns vs from option prices']]) }
    ] },
    { title: 'Likely exam questions', blocks: [
      { t: 'reveal', title: 'Short answer (2 to 5 marks)', items: [
        { q: 'Explain the components of a time series with examples.', a: "<p>Lesson 1.</p>" },
        { q: 'Differentiate additive and multiplicative models.', a: "<p>Lesson 2.</p>" },
        { q: 'Compute SMA, WMA and EMA for given data.', a: "<p>Lesson 3.</p>" },
        { q: 'State the hypotheses of the ADF and KPSS tests.', a: "<p>Lesson 4.</p>" },
        { q: 'How are ACF and PACF used to identify an AR model?', a: "<p>Lesson 5.</p>" },
        { q: 'Interpret SARIMA(1,1,1)(0,1,1)12.', a: "<p>Lesson 7.</p>" },
        { q: 'Define VaR, beta and the Sharpe ratio.', a: "<p>Lesson 8.</p>" }
      ] },
      { t: 'reveal', title: 'Long answer (8 to 10 marks)', items: [
        { q: 'Explain decomposition of a time series, including STL.', a: "<p>Lesson 2. Models, steps of classical decomposition, STL advantages, log transform.</p>" },
        { q: 'Explain stationarity and how to test and achieve it.', a: "<p>Lesson 4. Weak stationarity, random walk, ADF, KPSS, four-case table, differencing.</p>" },
        { q: 'Explain the Box-Jenkins methodology for ARIMA.', a: "<p>Lessons 5 and 6. Identify, estimate, diagnose, forecast, with AIC, BIC and Ljung-Box.</p>" },
        { q: 'Discuss SARIMA and SARIMAX with a business example.', a: "<p>Lesson 7. Notation, airline model, exogenous drivers and festival dummies.</p>" },
        { q: 'Explain stock returns, volatility and risk measures with GARCH.', a: "<p>Lesson 8.</p>" },
        { q: 'Explain the use of moving averages, MACD and Bollinger Bands in trading.', a: "<p>Lesson 9. Include their limits.</p>" },
        { q: 'Explain sales, demand and revenue forecasting with an Indian business example.', a: "<p>Lesson 10. Retail sales, telecom demand with drivers, driver-based SaaS revenue with scenarios.</p>" }
      ] }
    ] },
    { title: 'Six numericals', blocks: [
      { t: 'quiz', id: 'fm3p12-num', title: 'Numerical drill', questions: [
        { type: 'num', q: 'Actual sales 260 with a seasonal index of 1.3. Deseasonalised sales?', answer: 200, why: '260 / 1.3.' },
        { type: 'num', q: 'Previous EMA 50, new value 60, α = 0.3. New EMA?', answer: 53, why: '0.3 x 60 + 0.7 x 50.' },
        { type: 'num', q: 'n = 225. Half-width of the 95% ACF band (3 decimals)?', answer: 0.131, tol: 0.001, why: '1.96 / 15 = 0.1307.' },
        { type: 'num', q: 'AR(1) with c = 12, φ = 0.7 and latest value 50. One-step forecast?', answer: 47, why: '12 + 0.7 x 50.' },
        { type: 'num', q: 'Daily σ 1.2%. Annual volatility in percent (2 decimals)?', answer: 19.05, tol: 0.02, why: '1.2 x 15.875.' },
        { type: 'num', q: '5,000 users, 4% churn, 400 new. Users next month?', answer: 5200, why: '5,000 x 0.96 + 400.' }
      ] },
      { t: 'callout', kind: 'tip', title: 'Case-style prompt (CIA-2 or presentation)', html: "<p>Pick one series: monthly sales of a retail category, daily NIFTY 50 closes, or monthly users of an app. Plot and decompose it, test stationarity, fit an ARIMA or SARIMA, report test-set MAPE, and finish with one business use: a stock plan, a risk number or a revenue scenario.</p>" },
      { t: 'notepad', id: 'fm3p12-case', title: 'Case plan notes', help: 'Saved in this browser.', placeholder: 'Series, decomposition finding, stationarity result, model and orders, MAPE, business use' }
    ] }
  ]
});
