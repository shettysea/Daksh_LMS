LMS.lesson('fm3', {
  id: 'p1', minutes: 35,
  title: 'Time series components and plots',
  intro: "A time series is any measurement taken in order over time: monthly sales, daily closing prices, weekly app sign-ups. Before any model, learn to see the four forces inside a series and pick the plot that reveals them.",
  sections: [
    { title: 'The four components', blocks: [
      { t: 'html', html: LMS.tbl(['Component', 'What it is', 'Time scale', 'Example'], [
        ['<b>Trend (T)</b>', 'Long-run upward or downward direction', 'Years', 'Rising UPI transaction volumes year after year'],
        ['<b>Seasonality (S)</b>', 'A pattern that repeats at a fixed, known period', 'Within a year, week or day', 'Sales peaks every Diwali; higher food orders every weekend'],
        ['<b>Cyclical (C)</b>', 'Rises and falls with no fixed period, often tied to the economy', 'Usually 2 or more years', 'Car and housing sales over a business cycle'],
        ['<b>Irregular or residual (R)</b>', 'Random noise and one-off shocks left after the rest', 'Any', 'A sudden drop during a lockdown or a strike']]) +
        "<p>The key difference between seasonal and cyclical: seasonality has a <b>fixed calendar period</b> (12 months, 7 days); cycles do not, so they are much harder to forecast.</p>" },
      { t: 'chart', type: 'line', title: 'Monthly sales of a consumer electronics retailer (illustrative, ₹ lakh)', labels: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D', 'J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], series: [
        { name: 'Sales', values: [90, 87, 99, 101, 108, 99, 101, 114, 122, 159, 150, 122, 112, 107, 122, 124, 132, 121, 122, 138, 147, 192, 180, 146] },
        { name: 'Trend', values: [100, 102, 104, 106, 108, 110, 112, 114, 116, 118, 120, 122, 124, 126, 128, 130, 132, 134, 136, 138, 140, 142, 144, 146] }], xTitle: 'Month (two years)', yTitle: '₹ lakh', note: 'The trend climbs steadily. The October and November spikes repeat each year: that is seasonality around Diwali. Notice the spikes grow as the trend grows, a clue for Lesson 2.' },
      { t: 'classify', id: 'fm3p1-comp', title: 'Name the component', prompt: 'This movement is mainly:', categories: ['Trend', 'Seasonal', 'Cyclical', 'Irregular'], items: [
        { text: 'Ice cream sales rise every April to June.', answer: 1, why: 'Repeats every summer at a fixed period.' },
        { text: 'Mobile data use per user has grown every year for a decade.', answer: 0, why: 'A long-run direction.' },
        { text: 'Real estate sales slow for three years in a downturn, then recover.', answer: 2, why: 'Tied to the economy with no fixed period.' },
        { text: 'A warehouse fire halves one week of deliveries.', answer: 3, why: 'A one-off shock.' },
        { text: 'Restaurant orders peak every Friday and Saturday night.', answer: 1, why: 'A weekly seasonal pattern.' }
      ] }
    ] },
    { title: 'Pick the right plot', blocks: [
      { t: 'tabs', title: 'Four plots every analyst uses', tabs: [
        { label: 'Line plot', html: "<p>Time on the x-axis, value on the y-axis. Always the first plot. It shows trend, seasonality, outliers and structural breaks such as a new store opening or a pricing change.</p>" },
        { label: 'Seasonal subseries', html: "<p>One small panel per month (or weekday), each showing that month across years, with its average marked. It answers: is October always the peak, and is each month growing at the same rate?</p>" },
        { label: 'Lag plot', html: "<p>Plots each value against the value k periods earlier. Points along a diagonal mean strong autocorrelation: today depends on yesterday. A shapeless cloud means little memory. A lag of 12 on monthly data checks seasonality.</p>" },
        { label: 'Dual-axis plot', html: "<p>Two series with different units on two y-axes, such as ad spend and sales, or a stock price and trading volume. Useful for spotting co-movement, but easy to mislead with by stretching one axis. Label both axes clearly.</p>" }
      ] },
      { t: 'calc', title: 'Month-on-month or year-on-year?', help: 'Defaults: last October, this September and this October from the chart.', fields: [
        { id: 'ly', label: 'Same month last year', value: 159 }, { id: 'pm', label: 'Previous month this year', value: 147 }, { id: 'cm', label: 'Current month', value: 192 }],
        outputs: [
          { label: 'Month-on-month growth', fn: function (v) { return v.cm / v.pm - 1; }, fmt: 'pct' },
          { label: 'Year-on-year growth', fn: function (v) { return v.cm / v.ly - 1; }, fmt: 'pct' }],
        takeaway: 'October is up 30.61% on September, but most of that is the festival season. Year-on-year growth of 20.75% compares October with October, so seasonality cancels out. Seasonal businesses report YoY for this reason.' }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Distinguish seasonal and cyclical variation with one example each.', a: "<p>Seasonal repeats on a fixed calendar period, such as Diwali sales. Cyclical has no fixed period and follows the economy, such as a multi-year slowdown in car sales.</p>" },
        { q: 'Which plot would you use to check whether March is always a weak month?', a: "<p>A seasonal subseries plot, which puts every March side by side.</p>" },
        { q: 'Explain the components of a time series with examples from finance or marketing (5 marks).', a: "<p>Define T, S, C and R from the table, give one example each, and show them on a sketched line plot.</p>" }
      ] },
      { t: 'quiz', id: 'fm3p1-quiz', title: 'Lesson 1 quiz', questions: [
        { q: 'A pattern that repeats every 7 days in daily data is:', options: ['Trend', 'Seasonality', 'Cyclical', 'Irregular'], answer: 1, why: 'A fixed weekly period.' },
        { q: 'Which component has no fixed period and is linked to the business cycle?', options: ['Trend', 'Seasonal', 'Cyclical', 'Residual'], answer: 2, why: 'Cycles vary in length.' },
        { type: 'num', q: 'Sales were ₹200 lakh last March and ₹230 lakh this March. YoY growth in percent?', answer: 15, why: '230 / 200 - 1.' },
        { q: 'Points close to a diagonal line in a lag-1 plot show:', options: ['No pattern', 'Strong autocorrelation', 'A data error', 'Seasonality only'], answer: 1, why: 'Each value is close to the one before it.' },
        { q: 'Why do seasonal businesses prefer YoY growth to MoM growth?', options: ['It is bigger', 'Seasonal effects cancel out', 'It needs less data', 'Regulators require it'], answer: 1, why: 'Comparing the same month removes the season.' }
      ] }
    ] }
  ]
});
