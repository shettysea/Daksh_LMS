LMS.lesson('fm3', {
  id: 'p9', minutes: 35,
  title: 'Moving averages in trading: crossovers, MACD and Bollinger Bands',
  intro: "Traders turn the moving averages of Lesson 3 into signals. Learn how golden and death crosses, MACD and Bollinger Bands are built, what they say, and why they often fail. Illustrative numbers, for learning only, not investment advice.",
  sections: [
    { title: 'Crossovers', blocks: [
      { t: 'html', html: LMS.tbl(['Signal', 'Definition', 'Usual reading'], [
        ['<b>Golden cross</b>', 'The 50-day moving average crosses above the 200-day', 'Medium-term trend turning up'],
        ['<b>Death cross</b>', 'The 50-day moving average crosses below the 200-day', 'Medium-term trend turning down'],
        ['<b>Price above MA</b>', 'Close is above its 20 or 50-day average', 'Short-term strength'],
        ['<b>EMA crossover</b>', 'A short EMA crosses a long EMA, such as 12 and 26-day', 'Faster signal than SMA crossovers']]) +
        "<p>Because moving averages lag (Lesson 3), crossovers confirm a trend after it has started. In sideways markets they flip back and forth and produce false signals called <b>whipsaws</b>.</p>" },
      { t: 'chart', type: 'line', title: 'Price with a 5-day SMA (illustrative)', labels: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12'], series: [
        { name: 'Close', values: [100, 102, 101, 104, 106, 108, 107, 110, 109, 105, 102, 100] },
        { name: '5-day SMA', values: [100, 101, 101, 101.75, 102.6, 104.2, 105.2, 107, 108, 107.8, 106.6, 105.2] }], yTitle: '₹', note: 'The SMA (first four days averaged over the days available) follows the rise late and is still above the price days after the price has turned down. That lag is why crossover signals arrive late.' }
    ] },
    { title: 'MACD', blocks: [
      { t: 'html', html: "<div class='formula'>MACD line = 12-day EMA - 26-day EMA<br>Signal line = 9-day EMA of the MACD line<br>Histogram = MACD line - signal line</div><p>A MACD line crossing above its signal line, with the histogram turning positive, is read as rising momentum; crossing below as falling momentum. MACD above zero means the short EMA is above the long one.</p>" },
      { t: 'calc', title: 'MACD reading', help: 'Illustrative values for one stock on one day.', fields: [
        { id: 'a', label: '12-day EMA (₹)', value: 1520 }, { id: 'b', label: '26-day EMA (₹)', value: 1500 }, { id: 's', label: 'Signal line (9-day EMA of MACD)', value: 15 }],
        outputs: [
          { label: 'MACD line', fn: function (v) { return v.a - v.b; } },
          { label: 'Histogram', fn: function (v) { return v.a - v.b - v.s; } },
          { label: 'Reading', fn: function (v) { var m = v.a - v.b; return (m > v.s ? 'Momentum rising (MACD above signal)' : m < v.s ? 'Momentum falling (MACD below signal)' : 'Neutral') + (m > 0 ? ', short EMA above long' : m < 0 ? ', short EMA below long' : ''); } }],
        takeaway: 'MACD 20 is above the signal line of 15, so the histogram is +5 and momentum is rising.' }
    ] },
    { title: 'Bollinger Bands', blocks: [
      { t: 'html', html: "<div class='formula'>Middle band = 20-day SMA<br>Upper band = SMA + 2 x 20-day standard deviation<br>Lower band = SMA - 2 x 20-day standard deviation<br>%B = (price - lower) / (upper - lower)</div><p>Bands widen when volatility rises and narrow when it falls. A narrow <b>squeeze</b> often comes before a big move, though not its direction. A price near the upper band (%B near 1) is stretched relative to its recent range; in a strong trend it can stay there for a long time.</p>" },
      { t: 'calc', title: 'Bollinger calculator', help: 'Illustrative values.', fields: [
        { id: 'm', label: '20-day SMA (₹)', value: 1500 }, { id: 's', label: '20-day standard deviation (₹)', value: 30 }, { id: 'p', label: 'Today\'s price (₹)', value: 1550 }],
        outputs: [
          { label: 'Upper band', fn: function (v) { return v.m + 2 * v.s; }, fmt: 'inr' },
          { label: 'Lower band', fn: function (v) { return v.m - 2 * v.s; }, fmt: 'inr' },
          { label: 'Band width', fn: function (v) { return 4 * v.s / v.m; }, fmt: 'pct', note: '(upper - lower) / middle' },
          { label: '%B', fn: function (v) { return (v.p - (v.m - 2 * v.s)) / (4 * v.s); } }],
        takeaway: 'Bands at ₹1,440 and ₹1,560, a width of 8%. At ₹1,550 the price sits at %B 0.92, near the top of its recent range.' },
      { t: 'classify', id: 'fm3p9-sig', title: 'Name the signal', prompt: 'This is:', categories: ['Golden cross', 'Death cross', 'Bullish MACD crossover', 'Bollinger squeeze'], items: [
        { text: 'The 50-day SMA falls below the 200-day SMA.', answer: 1, why: 'Short below long on the classic pair.' },
        { text: 'The bands narrow to their tightest in six months.', answer: 3, why: 'Low volatility, a squeeze.' },
        { text: 'The MACD line crosses above its 9-day signal line.', answer: 2, why: 'Momentum turning up.' },
        { text: 'The 50-day SMA rises above the 200-day SMA.', answer: 0, why: 'The classic upturn signal.' }
      ] }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Numerical: 20-day SMA ₹800, standard deviation ₹25. Find the bands and band width.', a: "<p>Upper ₹850, lower ₹750, width 100 / 800 = 12.5%.</p>" },
        { q: 'Why do crossover systems lose money in sideways markets?', a: "<p>The averages keep crossing back and forth (whipsaws), so each signal is reversed soon after, while every trade has costs.</p>" },
        { q: 'Explain MACD and Bollinger Bands with formulas and interpretation (8 to 10 marks).', a: "<p>Both sets of formulas, what each crossing or band touch suggests, a worked numerical, and the limits: lag, whipsaws and no guarantee of direction.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p9-quiz', title: 'Lesson 9 quiz', questions: [
        { q: '12-day EMA ₹640 and 26-day EMA ₹655. The MACD line is:', options: ['+15', '-15', '+1,295', '0'], answer: 1, why: '640 - 655 = -15, so the short EMA is below the long one.' },
        { type: 'num', q: 'SMA ₹2,000 and standard deviation ₹50. Upper Bollinger band in rupees?', answer: 2100, why: '2,000 + 2 x 50.' },
        { q: 'A golden cross is:', options: ['50-day MA crossing above the 200-day', '200-day crossing above the 50-day', 'Price touching the upper band', 'MACD below zero'], answer: 0, why: 'Short-term average moves above long-term.' },
        { q: 'A Bollinger squeeze tells you:', options: ['Price will rise', 'Price will fall', 'Volatility is low and a big move may follow', 'The stock is overvalued'], answer: 2, why: 'It signals low volatility, not direction.' },
        { q: 'The main weakness of moving-average signals is:', options: ['They need option data', 'They lag the price', 'They ignore closing prices', 'They only work for indices'], answer: 1, why: 'Averages are built from past prices.' }
      ] }
    ] }
  ]
});
