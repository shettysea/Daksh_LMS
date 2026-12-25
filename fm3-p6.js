LMS.lesson('fm3', {
  id: 'p6', minutes: 45,
  title: 'AR, MA and ARIMA models',
  intro: "Put the pieces together. Learn what AR and MA models say in plain words, how ARIMA adds differencing, how to choose between candidate models with AIC and BIC, and how to check the result is trustworthy.",
  sections: [
    { title: 'The two building blocks', blocks: [
      { t: 'html', html: "<div class='formula'>AR(p): Y<sub>t</sub> = c + φ<sub>1</sub>Y<sub>t-1</sub> + ... + φ<sub>p</sub>Y<sub>t-p</sub> + ε<sub>t</sub><br>MA(q): Y<sub>t</sub> = μ + ε<sub>t</sub> + θ<sub>1</sub>ε<sub>t-1</sub> + ... + θ<sub>q</sub>ε<sub>t-q</sub></div>" + LMS.tbl(['', 'AR', 'MA'], [
        ['Plain words', 'Today is a weighted mix of the recent past', 'Today is the average plus the effect of recent surprises'],
        ['Memory', 'Long: effects fade gradually', 'Short: a shock is forgotten after q periods'],
        ['Example', 'Weekly demand that stays high for a while after a good week', 'A one-off promotion that lifts sales for a week and then is gone'],
        ['Stationarity condition (order 1)', '|φ| less than 1', 'Always stationary']]) },
      { t: 'calc', title: 'Forecast with an AR(1)', help: 'Y(t+1) = c + φ x Y(t). Defaults: weekly sales in hundreds of units.', fields: [
        { id: 'c', label: 'Constant c', value: 20 }, { id: 'p', label: 'φ (between 0 and 1)', value: 0.6 }, { id: 'y', label: 'Latest value', value: 80 }],
        outputs: [
          { label: 'Long-run mean c / (1 - φ)', fn: function (v) { return v.c / (1 - v.p); } },
          { label: 'Forecast 1 step ahead', fn: function (v) { return v.c + v.p * v.y; } },
          { label: 'Forecast 2 steps ahead', fn: function (v) { return v.c + v.p * (v.c + v.p * v.y); } },
          { label: 'Forecast 3 steps ahead', fn: function (v) { var a = v.c + v.p * v.y, b = v.c + v.p * a; return v.c + v.p * b; } }],
        takeaway: 'The forecasts 68, 60.8 and 56.48 slide back toward the mean of 50. An AR forecast always drifts to the long-run mean, faster when φ is small.' }
    ] },
    { title: 'ARIMA and the Box-Jenkins method', blocks: [
      { t: 'html', html: "<p><b>ARIMA(p, d, q)</b> differences the series d times, then fits an ARMA(p, q) to the result. ARIMA(0, 1, 0) is a random walk. ARIMA(1, 1, 0) is an AR(1) on the changes. ARIMA(0, 1, 1) is closely related to simple exponential smoothing.</p>" },
      { t: 'stepper', title: 'Box-Jenkins: four steps', steps: [
        { title: 'Identify', text: 'Plot the series, transform if needed (log), test stationarity and difference to find d, then read ACF and PACF for candidate p and q.', example: 'Log monthly revenue, one difference passes ADF, PACF cuts at lag 1: candidates ARIMA(1,1,0), (1,1,1), (0,1,1).' },
        { title: 'Estimate', text: 'Fit each candidate by maximum likelihood estimation (MLE), which picks the coefficients that make the observed data most likely.', example: 'statsmodels ARIMA(...).fit() reports φ, θ, the log-likelihood and AIC.' },
        { title: 'Diagnose', text: 'Check residuals: no pattern in their ACF, Ljung-Box p-value above 0.05, roughly normal, constant variance. Coefficients should be significant.', example: 'Ljung-Box p = 0.41, so residuals look like white noise.' },
        { title: 'Forecast', text: 'Forecast with intervals on a held-out test period, measure MAE, RMSE or MAPE, then refit on all data and forecast forward.', example: 'Train on 2021 to 2024, test on 2025, MAPE 6%.' }
      ] }
    ] },
    { title: 'Choosing between models', blocks: [
      { t: 'html', html: "<div class='formula'>AIC = 2k - 2 ln(L)<br>BIC = k ln(n) - 2 ln(L)<br>AICc = AIC + 2k(k + 1) / (n - k - 1)</div><p>k is the number of estimated parameters, L the maximised likelihood, n the number of observations. <b>Lower is better.</b> All three reward fit and penalise complexity. BIC penalises extra parameters harder, so it picks smaller models; AICc corrects AIC for small samples. Compare only models fitted to the same data with the same d.</p>" },
      { t: 'calc', title: 'AIC, BIC and AICc', help: 'Enter the log-likelihood as a positive number; it is usually negative, so -250 is entered as 250.', fields: [
        { id: 'k', label: 'Parameters k', value: 3 }, { id: 'l', label: 'Negative log-likelihood (- ln L)', value: 250 }, { id: 'n', label: 'Observations n', value: 120 }],
        outputs: [
          { label: 'AIC', fn: function (v) { return 2 * v.k + 2 * v.l; } },
          { label: 'BIC', fn: function (v) { return v.k * Math.log(v.n) + 2 * v.l; } },
          { label: 'AICc', fn: function (v) { return 2 * v.k + 2 * v.l + 2 * v.k * (v.k + 1) / (v.n - v.k - 1); } }],
        takeaway: 'AIC 506, BIC 514.36, AICc 506.21. Add a parameter that improves ln L by only 0.5 and AIC rises to 507: the extra complexity is not worth it.' },
      { t: 'callout', kind: 'tip', title: 'The Ljung-Box test', html: "<p>H0: the residuals are independent (white noise) up to lag h. You <b>want</b> a large p-value here. A p-value below 0.05 means pattern is left in the residuals, so try another p or q.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: AR(1) with c = 10, φ = 0.5, latest value 30. Find the mean and the one-step forecast.', a: "<p>Mean = 10 / 0.5 = 20. Forecast = 10 + 0.5 x 30 = 25.</p>" },
        { q: 'Model A: AIC 812, BIC 830. Model B: AIC 809, BIC 834. Which do you choose?', a: "<p>AIC prefers B, BIC prefers A. If the goal is forecasting, many analysts follow AIC; if they want the simplest adequate model, BIC. Check residual diagnostics and test-set error to break the tie.</p>" },
        { q: 'Explain the Box-Jenkins methodology for ARIMA (8 to 10 marks).', a: "<p>Four steps from the stepper with the tools used at each: plots, ADF and KPSS, ACF and PACF, MLE, AIC or BIC, Ljung-Box, forecast accuracy.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p6-quiz', title: 'Lesson 6 quiz', questions: [
        { type: 'num', q: 'AR(1) with c = 30 and φ = 0.4. Long-run mean?', answer: 50, why: '30 / 0.6.' },
        { type: 'num', q: 'k = 4 and ln L = -100. AIC?', answer: 208, why: '8 + 200.' },
        { q: 'ARIMA(0, 1, 0) is:', options: ['White noise', 'A random walk', 'An AR(1)', 'An MA(1)'], answer: 1, why: 'The differences are pure noise.' },
        { q: 'A Ljung-Box p-value of 0.01 on residuals means:', options: ['The model is good', 'Pattern is left in the residuals', 'The series is stationary', 'AIC is too high'], answer: 1, why: 'Reject the white noise null.' },
        { q: 'Compared with AIC, BIC tends to choose:', options: ['Larger models', 'Smaller models', 'The same models always', 'Models with more differencing'], answer: 1, why: 'Its penalty grows with ln(n).' }
      ] }
    ] }
  ]
});
