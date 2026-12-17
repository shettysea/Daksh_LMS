LMS.lesson('m4', {
  id: 'p4', minutes: 40,
  title: 'Social listening and trend identification',
  intro: 'Analytics tell you what happened on your own channels. Social listening tells you what the public is saying everywhere, about you, your rivals and your topic.',
  sections: [
    { title: 'Monitoring vs listening', blocks: [
      { t: 'html', html: LMS.tbl(['', 'Monitoring', 'Listening'], [['Question', 'What is being said about us right now?', 'What does it mean and what should we do?'], ['Scope', 'Mentions, tags, comments, replies', 'Whole conversation: topic, category, competitors, culture'], ['Output', 'Alerts, replies, a mention count', 'Themes, sentiment, trends, opportunities'], ['Media use', 'Catching a complaint or a fake news claim fast', 'Finding what to cover next, what the audience feels about a show']]) +
        '<p><b>Tools.</b> Paid: Brandwatch, Sprinklr, Talkwalker, Meltwater, Hootsuite Insights. Mid-range: Sprout Social, Mention, Awario, BuzzSumo. Free or low-cost: Google Trends, Google Alerts, YouTube search suggestions, platform search (X advanced search), Reddit search, Exploding Topics. The method matters more than the tool.</p>' },
      { t: 'stepper', title: 'Set up a listening project', steps: [
        { title: 'Define the question', text: 'A tool without a question gives noise.', example: 'How do viewers feel about the finale of our series, and what do they want next?' },
        { title: 'Build the query', text: 'Keywords with AND, OR, NOT. Include spellings, hashtags, handles, local-language and Hinglish forms.', example: '("series name" OR #seriesname OR "S2") AND (finale OR ending) NOT giveaway' },
        { title: 'Collect and clean', text: 'Remove spam, bots, duplicates, off-topic matches (a word that also means something else).', example: 'Exclude posts that match a brand with the same name.' },
        { title: 'Classify', text: 'Tag by theme, sentiment, platform, language and influencer.', example: 'Themes: plot, acting, music, ending, pricing.' },
        { title: 'Read the numbers and sample the posts', text: 'Count volume and share of voice, and read at least 50 real posts. A chart without reading is risky.', example: 'The ending theme is 38% of volume and 70% negative.' },
        { title: 'Report and act', text: 'Insight, evidence, action, and what to watch next.', example: 'Address the ending in an AMA video, plan a spin-off poll.' }
      ] }
    ] },
    { title: 'Finding trends', blocks: [
      { t: 'html', html: '<p>A real trend grows over days, appears across communities and has staying power. A spike is a one-day burst. Test the shape.</p>' + LMS.tbl(['Pattern', 'Looks like', 'Meaning', 'What to do'], [['<b>Spike</b>', 'Sudden high then falls in 1 to 3 days', 'News event or viral post', 'Comment now or skip'], ['<b>Rising trend</b>', 'Steady climb over weeks', 'Growing interest', 'Build content and a series'], ['<b>Seasonal</b>', 'Repeats each year', 'Festival, exam, sport calendar', 'Plan ahead'], ['<b>Declining</b>', 'Steady fall', 'Fading interest', 'Do not invest']]) },
      { t: 'chart', type: 'line', title: 'Mentions per day of a topic: a spike and a trend (sample)', labels: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12'], series: [{ name: 'Spiky topic', values: [10, 12, 340, 120, 40, 20, 15, 12, 10, 12, 11, 10] }, { name: 'Rising topic', values: [20, 24, 30, 36, 45, 58, 70, 90, 115, 140, 170, 210] }], yTitle: 'Mentions', note: 'Both peak in numbers at some point, but only the second one is a trend worth building content around.' },
      { t: 'html', html: '<h4>Free trend tools and how to use them</h4>' + LMS.ul(['<b>Google Trends:</b> compare topics, set country to India and region to your state, read "Related queries" and "Rising". Values are an index (100 = peak), not counts.', '<b>YouTube and Instagram search suggestions:</b> type a keyword and note autofill suggestions.', '<b>Platform trending pages and audio libraries:</b> note format and sound trends. Check the licence for sounds in brand content.', '<b>Competitor top posts:</b> sort a rival\'s posts by engagement and identify the pattern.', '<b>Comments and questions:</b> the most repeated questions are the next content ideas.']) }
    ] },
    { title: 'Share of voice and influencers', blocks: [
      { t: 'calc', title: 'Share of voice', help: 'Mentions of you and rivals over the same period.', fields: [{ id: 'a', label: 'Our brand mentions', value: 4200 }, { id: 'b', label: 'Rival 1', value: 6800 }, { id: 'c', label: 'Rival 2', value: 3100 }, { id: 'd', label: 'Rival 3', value: 900 }],
        outputs: [{ label: 'Our share of voice', fn: function (v) { var t = v.a + v.b + v.c + v.d; return t ? v.a / t : 0; }, fmt: 'pct' }, { label: 'Rival 1 share', fn: function (v) { var t = v.a + v.b + v.c + v.d; return t ? v.b / t : 0; }, fmt: 'pct' }, { label: 'Total mentions', fn: function (v) { return v.a + v.b + v.c + v.d; } }],
        takeaway: 'We hold 30% of the conversation. Share of voice compares your volume with competitors, but it says nothing about whether the talk is positive.' },
      { t: 'html', html: '<h4>Who is driving the conversation?</h4>' + LMS.ul(['<b>Top authors:</b> are they fans, journalists, rivals or bots?', '<b>Reach of authors:</b> ten posts by a large account may beat 1,000 posts by small ones.', '<b>Bot signs:</b> new accounts, identical wording, bursts at the same minute, no profile picture.', '<b>Coordinated campaigns:</b> if many posts share the same phrase, label it as a campaign, not organic opinion.']) },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'A hashtag got 50,000 mentions in one day and 500 the next day. Trend or spike?', a: '<p>A spike. Check what caused it. Reply or comment if relevant, but do not build a series around it.</p>' },
        { q: 'Why read posts as well as look at charts?', a: '<p>Charts hide context, sarcasm and bots. Reading a sample reveals what the numbers really mean and catches wrong matches.</p>' }
      ] },
      { t: 'quiz', id: 'm4p4-quiz', title: 'Lesson 4 quiz', questions: [
        { q: 'Social listening goes beyond monitoring because it:', options: ['Only counts likes', 'Finds themes and meaning across the wider conversation', 'Replies automatically', 'Deletes comments'], answer: 1, why: 'It interprets the conversation.' },
        { type: 'num', q: 'You have 2,000 mentions and the total market is 10,000. Share of voice in percent?', answer: 20, tol: 0.01, unit: '%', why: '2000 / 10000.' },
        { q: 'Google Trends numbers are:', options: ['Exact counts', 'An index where 100 is the peak', 'Percentages of users', 'Revenue'], answer: 1, why: 'A relative index.' },
        { q: 'The first step in a listening project is to:', options: ['Buy a tool', 'Define the question', 'Pick colours', 'Post'], answer: 1, why: 'Question first.' },
        { q: 'A big one-day burst that vanishes is a:', options: ['Trend', 'Spike', 'Season', 'Decline'], answer: 1, why: 'Short and sharp.' }
      ] }
    ] }
  ]
});
