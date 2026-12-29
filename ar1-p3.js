LMS.lesson('ar1', {
  id: 'p3', minutes: 30,
  title: 'Read the structure of your collection',
  intro: "Most people ask NotebookLM about the content of their papers. Few ask about the structure of the collection: which paper is the outlier, which papers a reviewer would connect, and how thinking on the topic has moved over time. Those three questions give you a research direction and the skeleton of a review.",
  sections: [
    { title: 'Every paper sits somewhere in a conversation', blocks: [
      { t: 'html', html: "<p>Each paper you upload takes a position in the field's conversation: it answers earlier work, uses a method others question, or opens a new line. NotebookLM can see that placement across all your sources at once. Three structural questions bring it out.</p>" },
      { t: 'tabs', title: 'Three structural prompts', tabs: [
        { label: '1. The outlier', html: "<pre class='out-pre'>Which paper in this collection takes the most different approach\nfrom the others?\nWhat is different about it, and does that difference make it\nmore or less reliable for my topic?</pre><p><b>Why it helps:</b> the outlier often points to a new direction, or to a weak study you should not lean on. Either way you need to know.</p>" },
        { label: '2. What a reviewer would link', html: "<pre class='out-pre'>If a reviewer at a leading journal in my field read these papers together,\nwhich two would they most likely link to each other,\nand what connection would they draw?</pre><p><b>Why it helps:</b> it shows you how your own paper will be read, and which comparison a reviewer will expect you to have made.</p>" },
        { label: '3. How the work progressed', html: "<pre class='out-pre'>Arrange these papers in the order that shows how thinking\non this topic has progressed.\nWhat changed between the earliest and the latest?</pre><p><b>Why it helps:</b> the progression is the skeleton of a literature review before you write a single sentence.</p>" }
      ] },
      { t: 'callout', kind: 'tip', title: 'Example: adolescent screen time and sleep', html: "<p>Suppose your notebook holds twelve studies. The <b>outlier</b> prompt finds the only one that measured sleep with wrist devices instead of questionnaires. The <b>reviewer</b> prompt links two studies with opposite results that used different age groups. The <b>progression</b> prompt shows the field moving from total screen hours to what is done on screens and at what time of night. That last shift is a ready-made structure for your review.</p>" }
    ] },
    { title: 'Hands-on activity 2: run all three', blocks: [
      { t: 'checklist', id: 'ar1p3-act', title: 'Do this in your notebook', items: [
        'Run the three structural prompts on your own notebook.',
        'For each answer, note one thing you had not noticed yourself.',
        'Pick the most useful of the three and write one sentence on how it changes the way you will plan your literature review.'] },
      { t: 'notepad', id: 'ar1p3-log', title: 'My research log: structure notes', text: 'Outlier paper and why:\nTwo papers a reviewer would link:\nHow thinking has progressed:\nThe one that changes my plan, and how:' }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'What is the difference between asking about content and asking about structure?', a: "<p>Content questions ask what the papers say. Structure questions ask how the papers relate: who stands apart, who connects to whom, and how the work changed over time.</p>" },
        { q: 'Why might the outlier paper matter more than the typical paper?', a: "<p>It may point to a new direction worth pursuing, or it may be a weak study that would undermine your argument if you relied on it.</p>" }
      ] },
      { t: 'quiz', id: 'ar1p3-quiz', title: 'Lesson 3 quiz', questions: [
        { q: 'Which prompt gives you the skeleton of a literature review?', options: ['The outlier prompt', 'The reviewer link prompt', 'The progression prompt', 'A summary prompt'], answer: 2, why: 'Ordering the work by how thinking changed gives the sequence of a review.' },
        { q: 'The reviewer link prompt mainly helps you:', options: ['Find new papers', 'See how your own paper will be read', 'Shorten your abstract', 'Pick a journal'], answer: 1, why: 'It shows the comparison a reviewer expects you to have made.' },
        { q: 'NotebookLM can answer structural questions because:', options: ['It searches the internet', 'It sees all your sources at once', 'It knows every journal', 'It reads only abstracts'], answer: 1, why: 'It reads the whole collection you uploaded, so it can compare placement.' }
      ] }
    ] }
  ]
});
