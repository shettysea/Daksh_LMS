LMS.lesson('fm3', {
  id: 'p11', minutes: 45,
  title: 'Practicals 10 to 12: time series in Python',
  intro: "Practicals 10 to 12 take one series from first plot to forecast: visualise and decompose it, test and transform it, then model it with ARIMA, SARIMA and SARIMAX. Run them in Jupyter or Google Colab.",
  sections: [
    { title: 'Map: practical to concept', blocks: [
      { t: 'html', html: LMS.tbl(['No.', 'Practical', 'Library', 'Concept it proves'], [
        ['10', 'Time series visualisation and decomposition', 'Pandas, Matplotlib, Plotly, statsmodels', 'Components, seasonal plots, additive vs multiplicative, STL'],
        ['11', 'Stationarity and correlation analysis', 'statsmodels', 'ADF, KPSS, differencing, ACF, PACF'],
        ['12', 'ARIMA, SARIMA and SARIMAX', 'statsmodels, pmdarima', 'Order selection, AIC, diagnostics, forecast accuracy']]) +
        "<p>Good datasets: the airline passengers series (built into many libraries), a retail store sales dataset from Kaggle, or a NIFTY 50 series from yfinance for returns. Keep one journal entry per practical with the aim, data, code, output and one line of interpretation.</p>" }
    ] },
    { title: 'The code, one practical at a time', blocks: [
      { t: 'tabs', title: 'Pick a practical', tabs: [
        { label: 'Practical 10', html: "<p><b>Practical 10: Visualisation and decomposition</b><br><small>Library: Pandas, statsmodels, Plotly.</small></p><pre class='out-pre'>import pandas as pd, numpy as np\nfrom statsmodels.tsa.seasonal import seasonal_decompose, STL\n\ny = df.set_index('Month')['Passengers'].asfreq('MS')   # monthly start frequency\ny.plot(title='Monthly passengers')\n\nadd = seasonal_decompose(y, model='additive', period=12)\nmul = seasonal_decompose(y, model='multiplicative', period=12)\nmul.plot()\n\nstl = STL(np.log(y), period=12, robust=True).fit()\nstl.plot()</pre><p>Compare the residuals of the additive and multiplicative fits: the better choice leaves residuals with no fanning pattern. STL is fitted on the log because it is additive only.</p>" },
        { label: 'Practical 11', html: "<p><b>Practical 11: Stationarity and correlation</b><br><small>Library: statsmodels.</small></p><pre class='out-pre'>from statsmodels.tsa.stattools import adfuller, kpss\nfrom statsmodels.graphics.tsaplots import plot_acf, plot_pacf\n\nly = np.log(y)\nprint('ADF p:', adfuller(ly)[1])\nprint('KPSS p:', kpss(ly, regression='c', nlags='auto')[1])\n\nd1 = ly.diff().dropna()\nd12 = d1.diff(12).dropna()          # regular + seasonal difference\nprint('ADF p after differencing:', adfuller(d12)[1])\n\nplot_acf(d12, lags=36); plot_pacf(d12, lags=36)</pre><p>Read the two tests together (Lesson 4). On the differenced series, look at lags 1 to 3 for p and q and at lags 12, 24 and 36 for P and Q.</p>" },
        { label: 'Practical 12', html: "<p><b>Practical 12: ARIMA, SARIMA and SARIMAX</b><br><small>Library: statsmodels, pmdarima.</small></p><pre class='out-pre'>from statsmodels.tsa.statespace.sarimax import SARIMAX\nfrom statsmodels.stats.diagnostic import acorr_ljungbox\nimport pmdarima as pm\n\ntrain, test = ly[:-24], ly[-24:]           # time-based split\nfit = SARIMAX(train, order=(0,1,1), seasonal_order=(0,1,1,12)).fit(disp=False)\nprint(fit.summary())                        # coefficients, AIC, BIC\nprint(acorr_ljungbox(fit.resid, lags=[12]))  # want p above 0.05\n\nfc = np.exp(fit.get_forecast(24).predicted_mean)\nmape = (abs(fc.values - np.exp(test.values)) / np.exp(test.values)).mean() * 100\nprint(f'MAPE: {mape:.2f}%')\n\nauto = pm.auto_arima(train, seasonal=True, m=12, stepwise=True)\nprint(auto.order, auto.seasonal_order)</pre><p>For SARIMAX, pass exog=X_train when fitting and exog=X_future when forecasting. Compare the hand-picked model and auto_arima on test MAPE, not just AIC.</p>" }
      ] },
      { t: 'callout', kind: 'tip', title: 'Run them yourself', html: "<p>pmdarima may need pip install pmdarima in Colab. If it clashes with the installed NumPy version, skip auto_arima and compare a few hand-picked orders by AIC instead; the learning is the same.</p>" }
    ] },
    { title: 'Viva readiness', blocks: [
      { t: 'checklist', id: 'fm3p11-viva', title: 'Can you answer these out loud?', items: [
        'Why did you use asfreq on the index?', 'How did you decide between additive and multiplicative?', 'Why log before STL?',
        'What are the null hypotheses of ADF and KPSS?', 'Why both a regular and a seasonal difference?', 'Which lags did you read for p, q, P and Q?',
        'What does each number in seasonal_order=(0,1,1,12) mean?', 'Why split by time, not randomly?', 'What does the Ljung-Box p-value tell you about your model?', 'What exogenous variable would you add and why?'] },
      { t: 'notepad', id: 'fm3p11-journal', title: 'Journal entry draft', help: 'Saved in this browser. Copy it into your journal.', placeholder: 'Practical number, aim, dataset, what I did, key output, interpretation in one line' },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'Why forecast on the log scale and then apply np.exp?', a: "<p>The log stabilises growing seasonal swings so the model fits better; exp brings the forecast back to passengers or rupees.</p>" },
        { q: 'auto_arima and your hand-picked model disagree. Which do you trust?', a: "<p>Neither by default. Compare residual diagnostics and test-set MAPE; prefer the simpler model if they are close.</p>" },
        { q: 'What goes wrong if you call kpss without regression=\'ct\' on a trending series?', a: "<p>With regression='c' it tests level stationarity, so a trend makes it reject. Use 'ct' to test stationarity around a trend.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p11-quiz', title: 'Lesson 11 quiz', questions: [
        { q: 'adfuller(series)[1] returns:', options: ['The test statistic', 'The p-value', 'The lag order', 'Critical values'], answer: 1, why: 'Index 1 is the p-value.' },
        { q: 'In seasonal_order=(0,1,1,12), the 12 is:', options: ['P', 'D', 'Q', 'm'], answer: 3, why: 'The order is (P, D, Q, m).' },
        { q: 'Which split is correct for forecasting?', options: ['Random 80/20', 'Last 24 months as the test set', 'Every other month', 'Test on the training data'], answer: 1, why: 'Keep the future for testing.' },
        { q: 'To use SARIMAX drivers in a forecast you must pass:', options: ['Nothing extra', 'Future values of the exog variables', 'Past residuals', 'A higher d'], answer: 1, why: 'The model needs the drivers for the forecast period.' },
        { q: 'You want the Ljung-Box p-value on residuals to be:', options: ['Below 0.05', 'Above 0.05', 'Exactly 0', 'Negative'], answer: 1, why: 'No evidence of pattern left in the residuals.' }
      ] }
    ] }
  ]
});
