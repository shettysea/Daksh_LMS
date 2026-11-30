LMS.lesson('fm1', {
  id: 'p6', minutes: 40,
  title: 'Demand forecasting and forecast accuracy',
  intro: "How much will customers buy? Learn the drivers of demand, the qualitative and quantitative forecasting methods, and how to measure whether a forecast is any good.",
  sections: [
    { title: 'What drives demand', blocks: [
      { t: 'html', html: "<p>Demand is the quantity customers are willing and able to buy at a given price in a given period.</p>" + LMS.ul([
        "<b>Price</b> of the product (usually inverse: higher price, lower quantity).", "<b>Income</b> of customers (normal goods rise with income, inferior goods fall).",
        "<b>Competition</b> (rival prices, substitutes, complements).", "<b>Seasonality</b> (festivals, weather, weekdays) and trend."]) },
      { t: 'tabs', title: 'Choose a method', tabs: [
        { label: 'Qualitative', html: "<p>Use when data is scarce or the product is new.</p>" + LMS.tbl(['Method', 'How it works', 'Best for'], [
          ['<b>Expert opinion</b>', 'Sales heads and executives estimate demand', 'Quick, early-stage estimates'],
          ['<b>Delphi method</b>', 'Anonymous experts answer in several rounds with feedback until opinions converge', 'Avoiding dominance by one loud voice'],
          ['<b>Market survey</b>', 'Ask a sample of customers about purchase intent', 'New products, scaled up to the market']]) },
        { label: 'Quantitative', html: "<p>Use when history exists.</p>" + LMS.ul([
          "<b>Moving average:</b> forecast = average of the last n periods. Smooths noise but lags turning points. Jan to Apr sales 100, 110, 120, 130 give a 3-month forecast for May of (110 + 120 + 130) / 3 = 120.",
          "<b>Simple linear regression:</b> Demand = a + b x Price (or time). The slope b is the change in quantity per unit change in the driver.",
          "<b>Time series decomposition:</b> split history into trend, seasonality and residual (Module 3), forecast each part and recombine."]) }
      ] },
      { t: 'calc', title: 'Moving average forecaster', fields: [{ id: 'a', label: 'Month 1 sales', value: 110 }, { id: 'b', label: 'Month 2 sales', value: 120 }, { id: 'c', label: 'Month 3 sales', value: 130 }],
        outputs: [{ label: '3-month moving average forecast', fn: function (v) { return (v.a + v.b + v.c) / 3; } }],
        takeaway: 'Sales are rising by 10 a month but the forecast is 120. That is the lag: averages trail a trend.' }
    ] },
    { title: 'Measuring forecast error', blocks: [
      { t: 'html', html: "<p>Let A be actual and F forecast over n periods.</p><div class='formula'>MAE  = average of |A - F|\nRMSE = square root of average of (A - F)^2\nMAPE = average of |A - F| / A x 100</div>" + LMS.tbl(['Metric', 'Reads as', 'Notes'], [
        ['<b>MAE</b>', 'Average miss in the units of demand', 'Easy to explain, treats all errors equally'],
        ['<b>RMSE</b>', 'Typical miss, big misses penalised', 'Sensitive to outliers'],
        ['<b>MAPE</b>', 'Average percentage miss', 'Scale free, but undefined when actual is 0 and biased for small actuals']]) },
      { t: 'calc', title: 'Error calculator (3 periods)', help: 'Defaults match the worked example: actual 100, 120, 110 and forecast 90, 125, 100.', fields: [
        { id: 'a1', label: 'Actual 1', value: 100 }, { id: 'f1', label: 'Forecast 1', value: 90 }, { id: 'a2', label: 'Actual 2', value: 120 }, { id: 'f2', label: 'Forecast 2', value: 125 }, { id: 'a3', label: 'Actual 3', value: 110 }, { id: 'f3', label: 'Forecast 3', value: 100 }],
        outputs: [
          { label: 'MAE', fn: function (v) { return (Math.abs(v.a1 - v.f1) + Math.abs(v.a2 - v.f2) + Math.abs(v.a3 - v.f3)) / 3; } },
          { label: 'RMSE', fn: function (v) { return Math.sqrt((Math.pow(v.a1 - v.f1, 2) + Math.pow(v.a2 - v.f2, 2) + Math.pow(v.a3 - v.f3, 2)) / 3); } },
          { label: 'MAPE (%)', fn: function (v) { return (Math.abs(v.a1 - v.f1) / v.a1 + Math.abs(v.a2 - v.f2) / v.a2 + Math.abs(v.a3 - v.f3) / v.a3) / 3 * 100; } }],
        takeaway: 'MAE 8.33, RMSE 8.66, MAPE 7.75%. RMSE is higher than MAE because the two 10-unit misses are punished more.' },
      { t: 'callout', kind: 'tip', title: 'Use case: Jio network capacity planning', html: "<p>Forecasting data demand by tower, hour and festival (IPL, Diwali) tells the planner where to add capacity before congestion hits. Under-forecasting means dropped calls and churn. Over-forecasting wastes capital.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: actual 200, 220, 210, 230 and forecast 190, 225, 215, 220. Find MAE, RMSE and MAPE.', a: "<p>Errors 10, -5, -5, 10. MAE = 7.5. RMSE = square root of (100 + 25 + 25 + 100) / 4 = 7.91. MAPE about 3.5%.</p>" },
        { q: 'Distinguish MAE, RMSE and MAPE.', a: "<p>MAE is the average absolute miss in units. RMSE squares errors so big misses count more. MAPE is a percentage, scale free but breaks near zero actuals.</p>" },
        { q: 'When would you use the Delphi method?', a: "<p>For a new product or scarce data, when you want expert views without one dominant voice.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p6-quiz', title: 'Lesson 6 quiz', questions: [
        { type: 'num', q: 'Sales were 100, 110, 120. What is the 3-period moving average forecast?', answer: 110, why: '(100 + 110 + 120) / 3 = 110.' },
        { type: 'num', q: 'Actual 100, forecast 90. What is the percentage error for this period?', answer: 10, unit: '%', why: '10 / 100.' },
        { q: 'Which metric punishes large errors most?', options: ['MAE', 'RMSE', 'MAPE', 'Mean'], answer: 1, why: 'Squaring errors weights big misses.' },
        { q: 'Which method uses anonymous expert rounds with feedback?', options: ['Survey', 'Moving average', 'Delphi', 'Regression'], answer: 2, why: 'Delphi converges opinions over rounds.' },
        { q: 'MAPE is unreliable when:', options: ['Actuals are near zero', 'Errors are small', 'Data is monthly', 'Forecasts are high'], answer: 0, why: 'Dividing by a tiny actual blows the percentage up.' }
      ] }
    ] }
  ]
});
