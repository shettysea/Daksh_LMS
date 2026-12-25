LMS.lesson('fm3', {
  id: 'p8', minutes: 45,
  title: 'Stock prices: returns, volatility and risk',
  intro: "Finance applies time series tools every day. Learn to read price data, turn prices into returns, measure volatility, and summarise risk with VaR, beta and the Sharpe ratio. All numbers here are illustrative and for learning only, not investment advice.",
  sections: [
    { title: 'Price data and returns', blocks: [
      { t: 'html', html: "<p>Daily stock data comes as <b>OHLC</b>: open, high, low and close prices, plus volume. A <b>candlestick</b> draws one day as a box from open to close (often green if close is above open, red if below) with thin wicks to the high and low. NSE and BSE data for NIFTY 50, Sensex and stocks such as Reliance, TCS or HDFC Bank can be downloaded in Python with the yfinance library (tickers such as ^NSEI and RELIANCE.NS).</p><div class='formula'>Simple return R<sub>t</sub> = P<sub>t</sub> / P<sub>t-1</sub> - 1<br>Log return r<sub>t</sub> = ln(P<sub>t</sub> / P<sub>t-1</sub>)</div>" + LMS.tbl(['', 'Simple return', 'Log return'], [
        ['Adds across time?', 'No, compound them by multiplying', 'Yes, daily log returns sum to the period log return'],
        ['Adds across stocks in a portfolio?', 'Yes, as a weighted average', 'No'],
        ['Used for', 'Reporting, portfolio returns', 'Modelling, volatility, statistics']]) +
        "<p>For small moves the two are almost equal. Prices are non-stationary (Lesson 4); returns are close to stationary, which is why analysis starts from returns. Analysts also overlay 20-day and 50-day moving averages on the price to see short and medium-term direction (Lesson 9).</p>" },
      { t: 'calc', title: 'Returns calculator', help: 'Illustrative prices.', fields: [{ id: 'a', label: 'Yesterday\'s close (₹)', value: 100 }, { id: 'b', label: 'Today\'s close (₹)', value: 105 }],
        outputs: [
          { label: 'Simple return', fn: function (v) { return v.b / v.a - 1; }, fmt: 'pct' },
          { label: 'Log return', fn: function (v) { return Math.log(v.b / v.a); }, fmt: 'pct' }],
        takeaway: 'A 5% simple return is a 4.88% log return. A fall from 105 back to 100 is a -4.76% simple return but -4.88% in logs, so the two log returns cancel exactly while the simple returns do not.' }
    ] },
    { title: 'Volatility', blocks: [
      { t: 'html', html: "<p><b>Volatility</b> is the standard deviation of returns. Daily volatility is scaled up with the square root of time, using about 252 trading days a year:</p><div class='formula'>Annual volatility = daily standard deviation x √252</div>" + LMS.tbl(['Kind', 'Comes from', 'Example'], [
        ['<b>Historical</b>', 'Past returns', 'Standard deviation of the last 60 daily returns'],
        ['<b>Implied</b>', 'Option prices: the volatility the market is pricing in', 'India VIX is computed from NIFTY option prices']]) +
        "<p><b>Volatility clustering:</b> calm days follow calm days and wild days follow wild days, as during March 2020. A <b>GARCH</b> model captures this: tomorrow's variance depends on today's squared surprise and today's variance. GARCH(1,1) is the standard starting point, fitted in Python with the arch library.</p>" }
    ] },
    { title: 'Risk measures', blocks: [
      { t: 'html', html: LMS.tbl(['Measure', 'Formula', 'Reads as'], [
        ['<b>Value at Risk (VaR), 1-day 95%</b>', '1.645 x daily σ x portfolio value (parametric, mean taken as 0)', 'On 95% of days, the loss should not exceed this amount'],
        ['<b>Beta (β)</b>', 'Covariance(stock, market) / variance(market)', 'β = 1.2 means the stock tends to move 1.2% when the market moves 1%'],
        ['<b>Sharpe ratio</b>', '(Portfolio return - risk-free rate) / portfolio volatility', 'Extra return per unit of risk; higher is better']]) +
        "<p>VaR says nothing about how bad the worst 5% of days can be. Expected shortfall (the average loss beyond VaR) fills that gap.</p>" },
      { t: 'calc', title: 'Risk dashboard', help: 'Illustrative values for a portfolio.', fields: [
        { id: 's', label: 'Daily volatility (%)', value: 1.5 }, { id: 'v', label: 'Portfolio value (₹)', value: 1000000 }, { id: 'r', label: 'Expected annual return (%)', value: 14 }, { id: 'f', label: 'Risk-free rate (%)', value: 7 }],
        outputs: [
          { label: 'Annual volatility', fn: function (v) { return v.s / 100 * Math.sqrt(252); }, fmt: 'pct' },
          { label: '1-day 95% VaR', fn: function (v) { return 1.645 * v.s / 100 * v.v; }, fmt: 'inr' },
          { label: '10-day 95% VaR', fn: function (v) { return 1.645 * v.s / 100 * Math.sqrt(10) * v.v; }, fmt: 'inr', note: 'Square-root-of-time scaling' },
          { label: 'Sharpe ratio', fn: function (v) { return (v.r - v.f) / 100 / (v.s / 100 * Math.sqrt(252)); } }],
        takeaway: '1.5% a day is 23.81% a year. On 95% of days the ₹10 lakh portfolio should not lose more than ₹24,675. A Sharpe of 0.29 means the portfolio earns little extra return for the risk it takes.' },
      { t: 'callout', kind: 'warn', title: 'Learning only', html: "<p>These tools describe past behaviour and rely on assumptions such as normal returns that real markets break, especially in crashes. Nothing in this lesson is a recommendation to buy or sell any security.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: a share closes at ₹200 and then ₹210. Simple and log return?', a: "<p>Simple 5%. Log ln(1.05) = 4.88%.</p>" },
        { q: 'Numerical: daily σ 2%. Annual volatility?', a: "<p>2% x √252 = 2% x 15.87 = 31.75%.</p>" },
        { q: 'Explain historical versus implied volatility, and why GARCH is used (5 marks).', a: "<p>Historical from past returns, implied from option prices (India VIX); volatility clustering, and GARCH models today's variance from yesterday's surprise and variance.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p8-quiz', title: 'Lesson 8 quiz', questions: [
        { type: 'num', q: 'Price moves from ₹400 to ₹420. Simple return in percent?', answer: 5, why: '420 / 400 - 1.' },
        { type: 'num', q: 'Portfolio return 12%, risk-free 6%, volatility 20%. Sharpe ratio?', answer: 0.3, why: '(12 - 6) / 20.' },
        { type: 'num', q: 'Daily σ 1% on ₹5,00,000. 1-day 95% VaR in rupees?', answer: 8225, tol: 1, why: '1.645 x 0.01 x 5,00,000.' },
        { q: 'A beta of 0.6 means the stock tends to:', options: ['Move more than the market', 'Move less than the market', 'Move opposite to the market', 'Not move'], answer: 1, why: '0.6% for each 1% market move.' },
        { q: 'Which returns add up across days?', options: ['Simple returns', 'Log returns', 'Both', 'Neither'], answer: 1, why: 'Logs turn products into sums.' }
      ] }
    ] }
  ]
});
