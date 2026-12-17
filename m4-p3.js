LMS.lesson('m4', {
  id: 'p3', minutes: 45,
  title: 'Core social media metrics and platform insights',
  intro: 'Impressions, reach, engagement, CTR: the same words mean slightly different things on each platform. Learn the definitions, the formulas and where to find the numbers in Instagram, YouTube and X.',
  sections: [
    { title: 'The core metrics', blocks: [
      { t: 'html', html: LMS.tbl(['Metric', 'Definition', 'Formula', 'Tells you'], [
        ['<b>Impressions (views)</b>', 'Times content was displayed (one person can add many)', 'count', 'Total exposure'],
        ['<b>Reach</b>', 'Unique accounts that saw it', 'count', 'Size of audience touched'],
        ['<b>Frequency</b>', 'Average times each person saw it', 'impressions / reach', 'Repetition'],
        ['<b>Engagement</b>', 'Likes, comments, shares, saves, clicks', 'sum', 'Response'],
        ['<b>Engagement rate (ER)</b>', 'Share of the audience who responded', 'engagements / reach x 100 (or / followers, or / impressions)', 'Quality of content'],
        ['<b>CTR (click-through rate)</b>', 'Share of impressions that led to a click', 'clicks / impressions x 100', 'Appeal of the headline, thumbnail, button'],
        ['<b>Video view rate and completion rate</b>', 'Share of impressions that started and that finished', 'views / impressions; finished / views', 'Hook and pacing'],
        ['<b>Average view duration and % viewed</b>', 'How long people stayed', 'total watch time / views', 'Retention'],
        ['<b>Follower growth rate</b>', 'Change in followers', '(end - start) / start x 100', 'Audience growth'],
        ['<b>Share and save rate</b>', 'Shares or saves per reach', 'shares / reach x 100', 'Value and virality. Often the best quality signals'],
        ['<b>Conversion rate</b>', 'Share who did the goal action', 'conversions / clicks (or visitors)', 'Business result'],
        ['<b>CPM, CPC, CPV, CPA</b>', 'Cost per 1,000 impressions, click, view, action', 'spend / count (x 1000 for CPM)', 'Efficiency of paid content']]) },
      { t: 'calc', title: 'Social metrics calculator', help: 'One paid video campaign. Fill in and read all the rates.', fields: [{ id: 'spend', label: 'Spend (Rs)', value: 25000 }, { id: 'imp', label: 'Impressions', value: 400000 }, { id: 'reach', label: 'Reach', value: 160000 }, { id: 'views', label: 'Video views (3s+)', value: 120000 }, { id: 'done', label: 'Completed views', value: 24000 }, { id: 'clicks', label: 'Link clicks', value: 3200 }, { id: 'eng', label: 'Engagements (all)', value: 9600 }, { id: 'conv', label: 'Conversions', value: 160 }],
        outputs: [{ label: 'Frequency', fn: function (v) { return v.reach ? v.imp / v.reach : 0; } }, { label: 'Engagement rate by reach', fn: function (v) { return v.reach ? v.eng / v.reach : 0; }, fmt: 'pct' }, { label: 'CTR', fn: function (v) { return v.imp ? v.clicks / v.imp : 0; }, fmt: 'pct' }, { label: 'View rate', fn: function (v) { return v.imp ? v.views / v.imp : 0; }, fmt: 'pct' }, { label: 'Completion rate', fn: function (v) { return v.views ? v.done / v.views : 0; }, fmt: 'pct' }, { label: 'CPM (Rs)', fn: function (v) { return v.imp ? v.spend / v.imp * 1000 : 0; }, fmt: 'inr' }, { label: 'CPC (Rs)', fn: function (v) { return v.clicks ? v.spend / v.clicks : 0; }, fmt: 'inr' }, { label: 'Cost per conversion (Rs)', fn: function (v) { return v.conv ? v.spend / v.conv : 0; }, fmt: 'inr' }, { label: 'Conversion rate of clicks', fn: function (v) { return v.clicks ? v.conv / v.clicks : 0; }, fmt: 'pct' }],
        takeaway: 'Frequency 2.5, CTR 0.8%, completion 20%, CPC Rs 7.81, cost per conversion Rs 156. One campaign, nine numbers, nine different questions.' },
      { t: 'callout', kind: 'warn', title: 'Vanity vs action metrics', html: '<p><b>Vanity:</b> follower count, total impressions, likes alone. They feel good and decide nothing. <b>Action:</b> saves, shares, completion, CTR, conversions, cost per result. Report both, but judge by the second group.</p>' }
    ] },
    { title: 'Reading platform insights', blocks: [
      { t: 'tabs', title: 'Pick a platform', tabs: [
        { label: 'Instagram', html: LMS.ul(['<b>Where:</b> a professional (creator or business) account, then Professional dashboard, Insights, or the Insights button under a post.', '<b>Overview:</b> accounts reached, accounts engaged, total followers, and a split by content type (posts, stories, reels).', '<b>Audience:</b> top locations, age range, gender, most active times (hourly and by day).', '<b>Per Reel:</b> plays, reach, likes, comments, shares, saves, average watch time, skip rate. Watch average watch time and skip rate.', '<b>Follower vs non-follower:</b> what share of reach came from outside your followers. This is the growth signal.', '<b>Export:</b> no direct CSV for everything. Use Meta Business Suite, Insights, Export data to get a file for analysis.', '<b>Limit:</b> data window is limited (often 90 days), so save a monthly export.']) },
        { label: 'YouTube', html: LMS.ul(['<b>Where:</b> YouTube Studio, Analytics.', '<b>Tabs:</b> Overview, Content, Audience, Revenue, Research.', '<b>Key metrics:</b> views, watch time (hours), average view duration, average percentage viewed, impressions, <b>impressions click-through rate</b> (thumbnail and title quality), subscribers gained and lost.', '<b>Audience retention graph:</b> shows the exact second people leave. Fix the first 30 seconds first.', '<b>Traffic sources:</b> browse features, suggested videos, search, external.', '<b>Audience:</b> age, gender, geography, new vs returning viewers, when your viewers are on YouTube.', '<b>Export:</b> Advanced mode, Export current view to Google Sheets or CSV.', '<b>Benchmark:</b> impressions CTR of 4% to 10% is common. Compare your own videos, not strangers.']) },
        { label: 'X (Twitter)', html: LMS.ul(['<b>Where:</b> Analytics (for Premium or business accounts), and the analytics icon under each post.', '<b>Per post:</b> impressions, engagements, likes, reposts, replies, profile visits, link clicks, detail expands.', '<b>Account:</b> impressions, engagement rate, followers trend, top posts.', '<b>Engagement rate on X</b> is engagements / impressions, which is a different denominator from Instagram. Do not compare the two numbers directly.', '<b>Limits:</b> features and access change often, and the free tier has little analytics. Check what your account can see.', '<b>Use:</b> topical timing, thread performance, reply vs repost behaviour.']) },
        { label: 'Facebook and LinkedIn', html: LMS.ul(['<b>Facebook:</b> Meta Business Suite, Insights: reach, content interactions, link clicks, audience, and video retention.', '<b>LinkedIn:</b> Page analytics and post analytics: impressions, unique impressions, clicks, reactions, comments, shares, follower demographics (industry, seniority, location).', '<b>Rule:</b> read the definition page of each tool. The same word means different things.']) }
      ] },
      { t: 'html', html: '<h4>Same word, different meaning</h4>' + LMS.tbl(['Word', 'Instagram', 'X', 'YouTube', 'GA4'], [['Engagement rate', 'Often interactions / reach', 'engagements / impressions', 'not shown directly', 'engaged sessions / sessions'], ['View', '3 seconds or more (Reels)', 'Displayed on screen', '30 seconds (counted view)', 'not used'], ['Impression', 'Times shown', 'Times shown', 'Times thumbnail shown', 'not used']]) +
        '<p>Write the definition and denominator next to every number in a report.</p>' }
    ] },
    { title: 'Practise with a dataset', blocks: [
      { t: 'pivotLab', title: 'Pivot lab: which format earns the best engagement?', help: 'Rows = format, Values = engagements. Total vs Average. Then create your own rate by hand: engagements / reach.', csv: 'post,platform,format,reach,engagements,saves,shares\n1,Instagram,Reel,48000,3400,410,520\n2,Instagram,Reel,52000,3900,460,610\n3,Instagram,Carousel,21000,2300,520,240\n4,Instagram,Static,14000,900,90,60\n5,YouTube,Short,66000,3100,120,380\n6,YouTube,Short,58000,2800,100,330\n7,YouTube,Video,29000,1900,210,150\n8,Facebook,Video,17000,640,40,90\n9,Facebook,Static,9000,260,20,35\n10,Instagram,Carousel,25000,2700,610,260', row: 'format', val: 'engagements' },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'A Reel has huge views but a skip rate of 75%. What does that tell you?', a: '<p>The hook is working to start the view but the content does not hold: three quarters leave early. Fix the first seconds and the pacing.</p>' },
        { q: 'Why can a carousel with low reach beat a Reel on engagement rate?', a: '<p>Carousels are saved and swiped by people who are already interested, so the rate per person reached is high. Reels reach more strangers who respond less. Compare rates and absolute reach together.</p>' }
      ] },
      { t: 'quiz', id: 'm4p3-quiz', title: 'Lesson 3 quiz', questions: [
        { type: 'num', q: '500 clicks on 40,000 impressions. CTR in percent?', answer: 1.25, tol: 0.01, unit: '%', why: '500 / 40000.' },
        { type: 'num', q: 'Spend Rs 10,000 for 250,000 impressions. CPM in rupees?', answer: 40, tol: 0.01, why: '10000 / 250000 x 1000.' },
        { q: 'Reach vs impressions: which counts unique people?', options: ['Impressions', 'Reach', 'Frequency', 'CTR'], answer: 1, why: 'Reach is unique accounts.' },
        { q: 'Which is a vanity metric?', options: ['Saves per reach', 'Total followers', 'Cost per conversion', 'Completion rate'], answer: 1, why: 'Followers alone decide nothing.' },
        { type: 'num', q: '240,000 impressions and 80,000 reach. Frequency?', answer: 3, tol: 0.01, why: '240000 / 80000.' }
      ] }
    ] }
  ]
});
