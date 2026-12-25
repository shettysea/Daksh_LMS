LMS.lesson('fm3', {
  id: 'p7', minutes: 40,
  title: 'SARIMA and SARIMAX',
  intro: "Most business series have a season: festivals, weekends, financial year-ends. SARIMA adds seasonal terms to ARIMA, and SARIMAX adds outside drivers such as price, promotions and holidays.",
  sections: [
    { title: 'Reading the SARIMA notation', blocks: [
      { t: 'html', html: "<div class='formula'>SARIMA(p, d, q)(P, D, Q)<sub>m</sub></div>" + LMS.tbl(['Part', 'Meaning'], [
        ['(p, d, q)', 'The ordinary, non-seasonal ARIMA part, working on neighbouring periods'],
        ['P', 'Seasonal AR order: links this month to the same month last year (lag m, 2m ...)'],
        ['D', 'Seasonal differencing: Y(t) - Y(t - m), usually 0 or 1'],
        ['Q', 'Seasonal MA order: last year\'s surprise in the same month still matters'],
        ['m', 'The seasonal period: number of observations per season']]) +
        "<p>The seasonal orders are read from the ACF and PACF at the seasonal lags (12, 24, 36 for monthly data), in the same way as p and q are read at lags 1, 2, 3.</p>" },
      { t: 'classify', id: 'fm3p7-m', title: 'What is m?', prompt: 'The seasonal period m for this data is:', categories: ['4', '7', '12', '24', '52'], items: [
        { text: 'Monthly sales with a Diwali peak every year.', answer: 2, why: '12 months per year.' },
        { text: 'Daily food delivery orders that peak every weekend.', answer: 1, why: '7 days per week.' },
        { text: 'Quarterly bank deposits that jump every March quarter.', answer: 0, why: '4 quarters per year.' },
        { text: 'Hourly electricity demand that peaks every evening.', answer: 3, why: '24 hours per day.' },
        { text: 'Weekly sales of school stationery with a June peak.', answer: 4, why: 'About 52 weeks per year.' }
      ] }
    ] },
    { title: 'The airline model', blocks: [
      { t: 'html', html: "<p>The classic Box-Jenkins example is the monthly international airline passengers series (1949 to 1960). It has a rising trend and a summer peak that grows with the trend. The standard model is:</p><div class='formula'>log(passengers) ~ SARIMA(0, 1, 1)(0, 1, 1)<sub>12</sub></div>" + LMS.ol([
        "<b>Log:</b> turns the growing seasonal swing into a stable one (Lesson 2).",
        "<b>d = 1:</b> removes the trend.",
        "<b>D = 1, m = 12:</b> removes the repeating annual pattern.",
        "<b>q = 1 and Q = 1:</b> one short-term and one seasonal error term mop up what is left."]) +
        "<p>It is so common that it is called the <b>airline model</b>, and it is a good first try for any monthly series with trend and multiplicative seasonality, such as Indian domestic air traffic or retail footfall.</p>" }
    ] },
    { title: 'SARIMAX: adding outside drivers', blocks: [
      { t: 'html', html: "<p>The X stands for <b>exogenous</b> regressors: variables from outside the series that help explain it.</p>" + LMS.tbl(['Business', 'Series', 'Useful exogenous variables'], [
        ['Grocery retail', 'Daily store sales', 'Promotion flag, festival dummies, payday week, price index'],
        ['Telecom', 'Monthly data usage', 'Active subscribers, tariff change dummy, new phone launches'],
        ['Quick commerce', 'Hourly orders', 'Rain flag, cricket match flag, temperature'],
        ['Mutual funds', 'Monthly SIP inflows', 'Market return last month, salary month dummy']]) +
        "<p>Three rules: the exogenous variables must be <b>known in advance</b> or forecast separately (you cannot use next month's actual rainfall to forecast next month); keep them few and meaningful; and code festivals whose date moves, such as Diwali, as dummies on the actual dates, because a monthly season alone cannot know Diwali fell in October one year and November the next.</p>" },
      { t: 'stepper', title: 'Building a SARIMAX for weekly sales', steps: [
        { title: 'Prepare', text: 'Build a weekly series with no gaps, log it if the swings grow, and line up the exogenous columns on the same dates.', example: 'Columns: week, log_sales, promo (0 or 1), festival (0 or 1), avg_price.' },
        { title: 'Find the orders', text: 'Test stationarity, choose d and D, then read ACF and PACF at short and seasonal lags, or let auto_arima search with seasonal=True.', example: 'auto_arima suggests (1,1,1)(0,1,1)52.' },
        { title: 'Fit and check', text: 'Fit SARIMAX with exog, check that each driver\'s coefficient has a sensible sign and is significant, and run Ljung-Box on the residuals.', example: 'Promo coefficient 0.18 on log sales means about 20% higher sales in promo weeks.' },
        { title: 'Forecast', text: 'Supply future exog values (planned promos, known festival dates) and forecast with intervals. Compare against plain SARIMA on a test period.', example: 'MAPE falls from 11% without drivers to 7% with them.' }
      ] }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Interpret SARIMA(1, 1, 0)(0, 1, 1)12.', a: "<p>Monthly data; one regular difference and one seasonal difference at lag 12; one non-seasonal AR term; one seasonal MA term.</p>" },
        { q: 'Why must exogenous variables be known in advance?', a: "<p>The forecast needs their future values. If you only know them after the fact, the model cannot be used to forecast.</p>" },
        { q: 'Explain SARIMA and SARIMAX with a retail example (8 to 10 marks).', a: "<p>Notation, each parameter, the airline model, then SARIMAX with promotion and festival dummies, the advance-knowledge rule and a forecast workflow.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p7-quiz', title: 'Lesson 7 quiz', questions: [
        { q: 'In SARIMA(1,1,1)(1,1,1)12, the 12 is:', options: ['Number of lags', 'Seasonal period', 'Forecast horizon', 'Number of parameters'], answer: 1, why: 'm = 12 for monthly data.' },
        { q: 'The airline model is:', options: ['ARIMA(1,1,1)', 'SARIMA(0,1,1)(0,1,1)12 on logs', 'AR(12)', 'SARIMAX with price'], answer: 1, why: 'Box and Jenkins\' classic model.' },
        { q: 'D = 1 means:', options: ['One regular difference', 'One seasonal difference', 'One seasonal AR term', 'Daily data'], answer: 1, why: 'Seasonal differencing.' },
        { q: 'Which is a poor exogenous variable for forecasting next month\'s sales?', options: ['Planned promotion calendar', 'Festival dates', 'Next month\'s actual competitor sales', 'Announced price change'], answer: 2, why: 'You cannot know it in advance.' },
        { type: 'num', q: 'Daily data with a weekly pattern. Value of m?', answer: 7, why: '7 days per week.' }
      ] }
    ] }
  ]
});
