LMS.lesson('ar2', {
  id: 'p5', minutes: 35,
  title: 'Sampling: who or what you study, and how many',
  intro: "Decide what is in your study, how many cases you need and how you will choose them. Depending on your field, a case may be a person, a school, a firm, a document, a village or a test run. Learn the vocabulary, a standard starting point for survey size, and how to get an LLM to help without trusting its numbers blindly.",
  sections: [
    { title: 'Step 7: population and sample', blocks: [
      { t: 'html', html: LMS.tbl(['Term', 'Meaning', 'Example'], [
        ['<b>Population</b>', 'Everyone or everything your question is about', 'All first-year statistics students in Mumbai colleges'],
        ['<b>Sampling frame</b>', 'The list you actually draw from', 'Enrolment lists from the 12 colleges that agreed to take part'],
        ['<b>Sample</b>', 'The cases you study', '360 students from those lists'],
        ['<b>Unit of analysis</b>', 'What one row of data is', 'One student, one school, one article, one test run']]) +
        "<h4>Ways to select</h4>" + LMS.tbl(['Method', 'How', 'Good for'], [
        ['<b>Simple random</b>', 'Every case has an equal chance', 'Surveys where you can list everyone'],
        ['<b>Stratified</b>', 'Random within groups (urban and rural, year 1 and year 2)', 'Making sure small groups are represented'],
        ['<b>Cluster</b>', 'Randomly pick whole groups (schools, villages)', 'Fieldwork where people are spread out'],
        ['<b>Purposive</b>', 'Choose information-rich cases on purpose', 'Interviews and case studies'],
        ['<b>Convenience</b>', 'Whoever is easy to reach', 'Pilots only. Results do not generalise']]) +
        "<p>In qualitative work, sample size is usually set by <b>saturation</b>: you stop when new interviews stop adding new themes. In simulations and lab work, the question becomes how many runs and which conditions cover the parameter space.</p>" }
    ] },
    { title: 'A starting sample size for a survey', blocks: [
      { t: 'calc', title: 'Survey sample size (Cochran formula)', help: 'For a survey that estimates a proportion, such as the share of merchants who use UPI. Use 1.96 for 95% confidence. If you have no idea of the proportion, keep 50%, which gives the largest, safest number.', fields: [
        { id: 'z', label: 'z value (1.96 for 95% confidence)', value: 1.96 }, { id: 'e', label: 'Margin of error (%)', value: 5 },
        { id: 'p', label: 'Expected proportion (%)', value: 50 }, { id: 'N', label: 'Population size (0 if very large)', value: 2000 }],
        outputs: [
          { label: 'Sample size, very large population', fn: function (v) { var p = v.p / 100, e = v.e / 100; return Math.ceil(v.z * v.z * p * (1 - p) / (e * e)); }, note: 'n0 = z² × p × (1 - p) / e²' },
          { label: 'Sample size for your population', fn: function (v) { var p = v.p / 100, e = v.e / 100, n0 = v.z * v.z * p * (1 - p) / (e * e); return v.N > 0 ? Math.ceil(n0 / (1 + (n0 - 1) / v.N)) : Math.ceil(n0); }, note: 'n = n0 / (1 + (n0 - 1) / N)' }],
        takeaway: 'At 95% confidence, a 5% margin and p = 50%, you need 385 responses from a very large population, or 323 from a population of 2,000. Add extra for people who will not respond.' },
      { t: 'callout', kind: 'warn', title: 'This is a starting point, not the final word', html: "<p>Experiments, comparisons between groups and regression models need a power analysis, which depends on the effect size you expect. Check your number against a standard reference in your field or with a statistician before you commit time and money.</p>" }
    ] },
    { title: 'Get help from an LLM', blocks: [
      { t: 'notepad', id: 'ar2p5-llm', rows: 9, title: 'LLM prompt: plan the sample', text: "I am conducting a [survey / experiment / interview / case study /\nsimulation / document analysis] study on [your topic].\nMy population is [describe it] and I can reach [describe your access].\nRecommend an appropriate sample size or number of cases or runs,\nand a selection method, so that the results are reliable.\nSuggest how I should vary conditions or groups to cover the\nimportant differences.\nShow how you calculated any number.\nWrite this in formal research language I can use in my methodology section." },
      { t: 'html', html: "<p>Asking the LLM to show its calculation lets you check it with the calculator above or a standard table.</p>" },
      { t: 'notepad', id: 'ar2p5-mine', title: 'My sampling plan', text: 'Population:\nSampling frame:\nUnit of analysis:\nSelection method:\nSample size and how I got it:\nWho I will check it with:' }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'quiz', id: 'ar2p5-quiz', title: 'Lesson 5 quiz', questions: [
        { q: 'Picking whole villages at random, then surveying everyone in them, is:', options: ['Stratified sampling', 'Cluster sampling', 'Purposive sampling', 'Convenience sampling'], answer: 1, why: 'Whole groups are the units picked.' },
        { type: 'num', q: 'Using the Cochran formula with z = 1.96, e = 5% and p = 50%, how many responses do you need from a very large population?', answer: 385, why: '1.96² × 0.25 / 0.0025 = 384.16, rounded up to 385.' },
        { q: 'In interview studies, you usually stop when:', options: ['You reach 385', 'New interviews stop adding new themes', 'The budget ends', 'The LLM says so'], answer: 1, why: 'That point is called saturation.' },
        { q: 'Which method lets small groups be fairly represented?', options: ['Simple random', 'Stratified', 'Convenience', 'Snowball'], answer: 1, why: 'You sample within each group.' }
      ] }
    ] }
  ]
});
