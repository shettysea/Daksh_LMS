LMS.lesson('fm1', {
  id: 'p9', minutes: 45,
  title: 'Recommender systems and collaborative filtering',
  intro: "What should each user see next? Learn the three types of recommender, the cold start problem, how to measure a recommender, and how collaborative filtering and matrix factorisation fill the blanks.",
  sections: [
    { title: 'Types of recommender', blocks: [
      { t: 'html', html: "<p>A recommender predicts what a user will prefer and suggests items to raise engagement, conversion and basket size. Netflix, Amazon, Spotify and Zomato all rely on them.</p>" + LMS.tbl(['Type', 'Idea', 'Data used', 'Strength', 'Weakness'], [
        ['<b>Content-based</b>', 'Recommend items similar to those the user liked, using item features', 'Item attributes, user profile', 'Works for new items, needs no other users', 'Limited novelty, needs good features'],
        ['<b>Collaborative</b>', 'Recommend what similar users liked, using behaviour only', 'User-item interactions', 'Finds surprising items, no features needed', 'Cold start, sparse data'],
        ['<b>Hybrid</b>', 'Combine both (weighted, switching or one feeding the other)', 'Both', 'Covers each other\'s gaps', 'More complex to build']]) +
        "<p><b>Cold start problem.</b> The system cannot recommend well when it lacks data. Three forms: new user, new item, new system. Fixes: ask onboarding preferences (Netflix asks you to pick titles), use content features for new items, fall back to popular or trending items, and use hybrid models.</p>" },
      { t: 'classify', id: 'fm1p9-type', title: 'Which recommender approach?', prompt: 'Which type?', categories: ['Content-based', 'Collaborative', 'Hybrid'], items: [
        { text: 'You liked a thriller, so the app suggests other thrillers with similar tags.', answer: 0, why: 'It uses item features, not other users.' },
        { text: 'People with watch histories like yours also watched this series.', answer: 1, why: 'It uses behaviour of similar users.' },
        { text: 'The app blends tag similarity with what similar users watched.', answer: 2, why: 'It combines both signals.' },
        { text: 'A brand new film with no ratings is recommended using its genre and cast.', answer: 0, why: 'Features solve the new item cold start.' }
      ] }
    ] },
    { title: 'Measuring a recommender', blocks: [
      { t: 'html', html: LMS.tbl(['Metric', 'Measures', 'Formula or idea'], [
        ['<b>Precision@K</b>', 'Share of the K recommended items that are relevant', 'Relevant in top K / K'], ['<b>Recall@K</b>', 'Share of all relevant items that appear in top K', 'Relevant in top K / Total relevant'],
        ['<b>NDCG</b>', 'Ranking quality, rewarding relevant items placed higher', 'DCG / ideal DCG, DCG = sum of rel(i) / log2(i + 1)'], ['<b>RMSE</b>', 'Error of predicted ratings', 'Square root of mean squared difference']]) +
        "<p>Use RMSE when you predict ratings. Use Precision@K, Recall@K and NDCG when you produce ranked lists, which is what users actually see.</p>" },
      { t: 'calc', title: 'Precision and Recall @K', help: 'Defaults: 5 items shown, 3 relevant among them, 6 relevant items in total.', fields: [{ id: 'k', label: 'K (items shown)', value: 5 }, { id: 'h', label: 'Relevant in top K', value: 3 }, { id: 't', label: 'Total relevant items', value: 6 }],
        outputs: [{ label: 'Precision@K', fn: function (v) { return v.h / v.k; } }, { label: 'Recall@K', fn: function (v) { return v.h / v.t; } }],
        takeaway: 'Precision@5 = 0.60 and Recall@5 = 0.50. Show more items and recall rises while precision usually falls.' }
    ] },
    { title: 'Collaborative filtering', blocks: [
      { t: 'html', html: "<p>CF builds a <b>user-item interaction matrix</b>: rows are users, columns are items, cells hold the interaction. Most cells are empty, so the matrix is sparse. CF fills in the blanks.</p>" + LMS.tbl(['Feedback', 'Examples', 'Note'], [
        ['<b>Explicit</b>', 'Star ratings, likes, thumbs', 'Clear signal but scarce'], ['<b>Implicit</b>', 'Clicks, views, purchases, watch time', 'Plentiful but ambiguous, no negative signal']]) +
        LMS.tbl(['Aspect', 'Memory-based', 'Model-based'], [['Idea', 'Use the stored matrix directly, find similar users or items', 'Learn a compact model of preferences'], ['Examples', 'User-based, item-based', 'SVD, ALS, neural models'], ['Sparsity', 'Struggles', 'Handles better'], ['Scalability', 'Slower at prediction', 'Faster at prediction, training cost upfront'], ['Interpretability', 'High ("people like you")', 'Lower (abstract factors)']]) +
        "<ul><li><b>User-based:</b> find users most similar to the target, then predict the rating as the similarity-weighted average of their ratings.</li><li><b>Item-based:</b> find items similar to those the user rated highly. Item similarities change slowly, so they can be precomputed. Amazon-style systems favour it when users outnumber items.</li></ul>" +
        "<p>Similarity measures: cosine, Pearson correlation (centres each user's ratings, handling harsh and generous raters) and Jaccard for binary data.</p><div class='formula'>cos(u,v) = sum(r_ui x r_vi) / ( sqrt(sum r_ui^2) x sqrt(sum r_vi^2) )\nPredicted rating = sum(sim(u,v) x r_vi) / sum(|sim(u,v)|)</div>" },
      { t: 'html', html: "<p><b>Worked example.</b> Predict User 1's rating for Movie 4.</p>" + LMS.tbl(['User', 'M1', 'M2', 'M3', 'M4'], [['U1', '5', '3', '4', '?'], ['U2', '4', '3', '5', '4'], ['U3', '1', '5', '2', '2']]) },
      { t: 'calc', title: 'User-based prediction', help: 'Defaults are the worked example. Cosine similarity is calculated for you from U1 against U2 and U3 on the three movies both rated.', fields: [
        { id: 'a1', label: 'U1 M1', value: 5 }, { id: 'a2', label: 'U1 M2', value: 3 }, { id: 'a3', label: 'U1 M3', value: 4 },
        { id: 'b1', label: 'U2 M1', value: 4 }, { id: 'b2', label: 'U2 M2', value: 3 }, { id: 'b3', label: 'U2 M3', value: 5 }, { id: 'rb', label: 'U2 rating of M4', value: 4 },
        { id: 'c1', label: 'U3 M1', value: 1 }, { id: 'c2', label: 'U3 M2', value: 5 }, { id: 'c3', label: 'U3 M3', value: 2 }, { id: 'rc', label: 'U3 rating of M4', value: 2 }],
        outputs: [
          { label: 'cos(U1, U2)', fn: function (v) { return (v.a1 * v.b1 + v.a2 * v.b2 + v.a3 * v.b3) / (Math.sqrt(v.a1 * v.a1 + v.a2 * v.a2 + v.a3 * v.a3) * Math.sqrt(v.b1 * v.b1 + v.b2 * v.b2 + v.b3 * v.b3)); } },
          { label: 'cos(U1, U3)', fn: function (v) { return (v.a1 * v.c1 + v.a2 * v.c2 + v.a3 * v.c3) / (Math.sqrt(v.a1 * v.a1 + v.a2 * v.a2 + v.a3 * v.a3) * Math.sqrt(v.c1 * v.c1 + v.c2 * v.c2 + v.c3 * v.c3)); } },
          { label: 'Predicted U1 rating for M4', fn: function (v) {
            var n = Math.sqrt(v.a1 * v.a1 + v.a2 * v.a2 + v.a3 * v.a3);
            var s2 = (v.a1 * v.b1 + v.a2 * v.b2 + v.a3 * v.b3) / (n * Math.sqrt(v.b1 * v.b1 + v.b2 * v.b2 + v.b3 * v.b3));
            var s3 = (v.a1 * v.c1 + v.a2 * v.c2 + v.a3 * v.c3) / (n * Math.sqrt(v.c1 * v.c1 + v.c2 * v.c2 + v.c3 * v.c3));
            return (s2 * v.rb + s3 * v.rc) / (Math.abs(s2) + Math.abs(s3)); } }],
        takeaway: 'U2 is far more similar (0.98 against 0.72), so the prediction of about 3.15 leans toward U2 rating of 4, but U3 pulls it down.' }
    ] },
    { title: 'Matrix factorisation', blocks: [
      { t: 'html', html: "<p>Decompose the sparse rating matrix R (users by items) into two thin matrices of latent factors: <b>R is approximately P x Q<sup>T</sup></b>. Each user and item becomes a short vector of k hidden factors (think \"likes action\" or \"prefers light comedy\", though factors are not labelled). A predicted rating is the dot product of the user vector and the item vector.</p>" + LMS.tbl(['Method', 'How it works', 'Best for'], [
        ['<b>SVD</b>', 'Decomposes R as U Σ V<sup>T</sup> and keeps the top k singular values. On recommender data the practical version (funk-style SVD) fits only observed ratings by gradient descent, since classic SVD needs a full matrix', 'Explicit ratings, dimensionality reduction'],
        ['<b>ALS</b>', 'Fix item factors and solve for user factors by least squares, then fix user factors and solve for items. Alternate until convergence', 'Large sparse data, implicit feedback, parallel computing (used in Spark)']]) +
        "<p><b>Neighbourhood vs latent factor:</b> neighbourhood methods are simple and explainable but weak on sparse data. Latent factor models compress the data, generalise to unseen pairs and usually give lower RMSE, at the cost of tuning (k, lambda) and less transparency.</p><p><b>Limits of CF:</b> cold start, sparsity, popularity bias (popular items dominate), filter bubbles and privacy concerns around behavioural data.</p>" },
      { t: 'tabs', title: 'Real-world examples', tabs: [
        { label: 'Netflix', html: "<p>Titles and personalised artwork. Signals: watch history, completion, ratings, time of day.</p>" }, { label: 'Amazon', html: "<p>\"Customers who bought this also bought\". Signals: purchases, views, item-to-item similarity.</p>" },
        { label: 'Spotify', html: "<p>Discover Weekly and daily mixes. Signals: listening behaviour, playlists, audio features.</p>" }, { label: 'Zomato', html: "<p>Restaurants and dishes. Signals: order history, cuisine, location, time, ratings.</p>" }
      ] }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'What is the cold start problem? Suggest two solutions.', a: "<p>The system lacks data for a new user, item or platform. Fixes: onboarding preference questions and content-based features or popular items as fallback.</p>" },
        { q: 'Numerical: a recommender shows 10 items, 4 relevant. The user has 8 relevant items overall. Find Precision@10 and Recall@10.', a: "<p>Precision 4/10 = 0.40. Recall 4/8 = 0.50.</p>" },
        { q: 'Explain collaborative filtering and matrix factorisation (SVD and ALS) (8 to 10 marks).', a: "<p>Describe the user-item matrix, user-based and item-based neighbourhood methods with cosine similarity and the weighted-average prediction. Then explain latent factors, R = P x Q^T, SVD by gradient descent on observed ratings and ALS alternating least squares. Close with limits.</p>" },
        { q: 'Why do item-based systems suit Amazon?', a: "<p>Item similarities are stable and can be precomputed, and there are far more users than items.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p9-quiz', title: 'Lesson 10 quiz', questions: [
        { type: 'num', q: '10 items shown, 4 relevant, 8 relevant overall. Precision@10?', answer: 0.4, tol: 0.01, why: '4 / 10.' },
        { type: 'num', q: '10 items shown, 4 relevant, 8 relevant overall. Recall@10?', answer: 0.5, tol: 0.01, why: '4 / 8.' },
        { q: 'Which fixes the new item cold start best?', options: ['User-based CF', 'Content-based features', 'More ratings later only', 'Higher K'], answer: 1, why: 'Features exist before any rating does.' },
        { q: 'ALS works by:', options: ['Clustering users', 'Alternately solving for user and item factors', 'Counting itemsets', 'Averaging ratings'], answer: 1, why: 'Fix one side, solve the other, repeat.' },
        { q: 'Which metric suits a ranked list the user actually sees?', options: ['RMSE only', 'Precision@K, Recall@K, NDCG', 'MAPE', 'Silhouette'], answer: 1, why: 'RMSE is for predicted ratings.' }
      ] }
    ] }
  ]
});
