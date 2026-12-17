LMS.lesson('m4', {
  id: 'p2', minutes: 40,
  title: 'Web, TV and radio audience measurement: Google Analytics, Nielsen and BARC',
  intro: 'Different media measure audiences differently. Learn what each system counts so that you do not compare apples with oranges.',
  sections: [
    { title: 'Google Analytics 4 (websites and apps)', blocks: [
      { t: 'html', html: '<p>Google Analytics 4 (GA4) records events (page views, scrolls, clicks, video plays) from a website or app and groups them into users and sessions.</p>' + LMS.tbl(['Term', 'Meaning', 'Careful'], [
        ['<b>Users and Active users</b>', 'People (devices) who engaged in the period', 'One person on two devices counts as two'],
        ['<b>New users</b>', 'First time on the site', ''],
        ['<b>Sessions</b>', 'A visit. Ends after 30 minutes of inactivity', 'One user, many sessions'],
        ['<b>Engaged sessions and Engagement rate</b>', 'Sessions lasting 10+ seconds, with a conversion or 2+ page views', 'GA4 engagement rate is not a social media engagement rate'],
        ['<b>Average engagement time</b>', 'Time the page was in focus', 'Not the same as old "time on page"'],
        ['<b>Events and Conversions</b>', 'Actions, and the ones you mark as goals', 'Newsletter sign-up, subscription click'],
        ['<b>Traffic acquisition</b>', 'Source and medium: Organic Search, Direct, Social, Referral, Email', 'Use UTM tags so campaigns appear']]) +
        '<p><b>Where to look:</b> Reports, Acquisition (where from), Engagement, Pages and screens (what read), Demographics (who), Tech (which device).</p>' },
      { t: 'html', html: '<h4>UTM tags: label your links</h4><p>Add tracking labels to a link so that Analytics can say which campaign brought the visitor. Example: <code>https://site.com/story?utm_source=instagram&amp;utm_medium=social&amp;utm_campaign=election_explainer</code>. Use lowercase and the same spelling every time (a cleaning problem avoided at the source).</p>' },
      { t: 'calc', title: 'Web metrics', fields: [{ id: 'sess', label: 'Sessions', value: 18500 }, { id: 'eng', label: 'Engaged sessions', value: 11100 }, { id: 'conv', label: 'Newsletter sign-ups (conversions)', value: 370 }, { id: 'users', label: 'Users', value: 12400 }],
        outputs: [{ label: 'Engagement rate (GA4 style)', fn: function (v) { return v.sess ? v.eng / v.sess : 0; }, fmt: 'pct' }, { label: 'Conversion rate (per session)', fn: function (v) { return v.sess ? v.conv / v.sess : 0; }, fmt: 'pct' }, { label: 'Sessions per user', fn: function (v) { return v.users ? v.sess / v.users : 0; } }],
        takeaway: 'Six in ten sessions were engaged, and two in a hundred became sign-ups.' }
    ] },
    { title: 'Television and radio: panels and ratings', blocks: [
      { t: 'html', html: '<p>TV and radio cannot count every viewer, so they use <b>panels</b>: a representative sample of homes with meters, scaled up to the population.</p>' + LMS.tbl(['Measure', 'Meaning', 'Formula or idea'], [
        ['<b>TVR (Television Rating)</b>', 'Average % of the target population watching a programme', 'viewers of programme / target population x 100'],
        ['<b>Reach (cume)</b>', 'Number or % of different people who watched at least once', 'Unduplicated'],
        ['<b>Share</b>', '% of people watching TV at that time who were watching your channel', 'channel viewers / all TV viewers at that time x 100'],
        ['<b>AMA (Average Minute Audience)</b>', 'Average people watching in a typical minute', 'Used in India for impressions'],
        ['<b>GRP (Gross Rating Points)</b>', 'Total weight of an ad plan', 'Reach % x average frequency'],
        ['<b>Frequency</b>', 'Average times a person saw the ad', 'impressions / reach'],
        ['<b>CPRP</b>', 'Cost per rating point', 'spend / GRPs']]) +
        '<p><b>In India:</b> <b>BARC</b> (Broadcast Audience Research Council) measures television using meters in sample homes and publishes weekly ratings, usually reported as impressions in thousands. Streaming platforms mostly use their own data, which is not comparable with BARC unless stated. <b>Nielsen</b> measures audiences in many countries, and runs measurement for digital in India. Radio uses diary and meter methods and listener surveys. For print, <b>IRS</b> (Indian Readership Survey) and <b>ABC</b> (Audit Bureau of Circulations) report readership and circulation.</p>' },
      { t: 'calc', title: 'GRP, reach and frequency', fields: [{ id: 'reach', label: 'Reach (% of target)', value: 40 }, { id: 'freq', label: 'Average frequency', value: 3.5 }, { id: 'spend', label: 'Spend (Rs)', value: 2800000 }],
        outputs: [{ label: 'GRP', fn: function (v) { return v.reach * v.freq; } }, { label: 'Cost per rating point (Rs)', fn: function (v) { var g = v.reach * v.freq; return g ? v.spend / g : 0; }, fmt: 'inr' }],
        takeaway: '40% reach seen 3.5 times each gives 140 GRPs.' },
      { t: 'html', html: '<h4>Panel limits</h4>' + LMS.ul(['A sample has a margin of error, so a rating of 1.2 and 1.3 may not be a real difference.', 'Out-of-home and mobile viewing are harder to capture.', 'Different systems define viewing differently. A "view" on YouTube may be 30 seconds. A TV minute is a full minute.', 'Always state source, period, target group and definition when you quote a rating.']) }
    ] },
    { title: 'Comparing across systems', blocks: [
      { t: 'html', html: LMS.tbl(['Medium', 'Typical source', 'Counts', 'Does not give you'], [['Website, app', 'GA4, server logs', 'Events, sessions, users', 'Who people really are'], ['Social platform', 'Native insights', 'Reach, views, interactions', 'Cross-platform unique people'], ['Television', 'BARC panel', 'Estimated viewers', 'Individual-level data'], ['OTT', 'Platform analytics', 'Streams, completion', 'Independent verification'], ['Radio', 'Surveys and meters', 'Estimated listeners', 'Real time precision'], ['Print', 'IRS, ABC', 'Readers, copies', 'Attention']]) +
        '<p>The honest line in a report: "Reach is not additive across platforms. 100,000 on Instagram and 80,000 on YouTube do not make 180,000 people, because some people are on both."</p>' },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'A channel has a rating of 1.2 in one week and 1.3 the next. Is it growing?', a: '<p>Not necessarily. Panel ratings carry a margin of error, so a 0.1 difference may be noise. Look for a trend across several weeks before claiming growth.</p>' },
        { q: 'What is the difference between users and sessions in GA4?', a: '<p>A user is a person or device. A session is one visit. One user can have many sessions.</p>' }
      ] },
      { t: 'quiz', id: 'm4p2-quiz', title: 'Lesson 2 quiz', questions: [
        { q: 'BARC in India measures:', options: ['Newspaper circulation', 'Television audiences', 'Radio reach', 'Website traffic'], answer: 1, why: 'Broadcast Audience Research Council.' },
        { type: 'num', q: 'Reach 30% with average frequency 4. GRP?', answer: 120, tol: 0.01, why: '30 x 4.' },
        { q: 'A session in GA4 is:', options: ['A person', 'A visit', 'A page', 'An ad'], answer: 1, why: 'A visit ending after 30 minutes inactivity.' },
        { q: 'Why use UTM tags?', options: ['To style links', 'To identify the campaign that brought a visit', 'To shorten links', 'To hide traffic'], answer: 1, why: 'They label source, medium and campaign.' },
        { q: 'Social reach added across platforms is:', options: ['Always unique people', 'Not unique, people overlap', 'Equal to TVR', 'Equal to GRP'], answer: 1, why: 'Overlap means you cannot add.' }
      ] }
    ] }
  ]
});
