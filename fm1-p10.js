LMS.lesson('fm1', {
  id: 'p10', minutes: 45,
  title: 'Practicals 1 to 5: the Python behind the techniques',
  intro: "Practicals 1 to 5 apply this module directly in Python (Jupyter or Google Colab). Read each snippet as logic, not as text to copy. The viva tests whether you understand why each line is there.",
  sections: [
    { title: 'Map: practical to concept', blocks: [
      { t: 'html', html: LMS.tbl(['No.', 'Practical', 'Library', 'Concept it proves'], [
        ['1', 'Customer segmentation using RFM', 'Pandas, NumPy, Matplotlib, Seaborn', 'Quintile scoring, segment rules'],
        ['2', 'Basket analysis', 'mlxtend', 'Support, confidence, lift, Apriori'],
        ['3', 'Conjoint analysis', 'Scikit-learn, Pandas', 'Part-worths and importance via regression'],
        ['4', 'Demand and pricing analysis', 'Scikit-learn, Seaborn', 'Elasticity, demand regression, scenarios'],
        ['5', 'Recommendation system (basic)', 'Scikit-learn, Surprise', 'Similarity matrices, top-N, precision and recall']]) +
        "<p>Assessment: 40 marks practical, 5 viva and 5 journal. Keep a journal entry for each practical with the question, code, output screenshot and one line of interpretation.</p>" }
    ] },
    { title: 'The code, one practical at a time', blocks: [
      { t: 'tabs', title: 'Pick a practical', tabs: [{ label: "Practical 1", html: "<p><b>Practical 1: Customer segmentation using RFM</b><br><small>Library: Pandas, NumPy, Matplotlib, Seaborn. Concept: Quintile scoring and segment rules.</small></p><pre class='out-pre'>import pandas as pd\n\nsnap = df['InvoiceDate'].max() + pd.Timedelta(days=1)\nrfm = df.groupby('CustomerID').agg(\n    Recency=('InvoiceDate', lambda x: (snap - x.max()).days),\n    Frequency=('InvoiceNo', 'nunique'),\n    Monetary=('Amount', 'sum'))\n\nrfm['R'] = pd.qcut(rfm['Recency'], 5, labels=[5,4,3,2,1])\nrfm['F'] = pd.qcut(rfm['Frequency'].rank(method='first'), 5, labels=[1,2,3,4,5])\nrfm['M'] = pd.qcut(rfm['Monetary'], 5, labels=[1,2,3,4,5])\nrfm['Score'] = rfm[['R','F','M']].astype(int).sum(axis=1)</pre><p>Note the reversed labels for Recency and the rank trick for Frequency, which avoids duplicate-edge errors in qcut.</p>" },
        { label: "Practical 2", html: "<p><b>Practical 2: Basket analysis</b><br><small>Library: mlxtend. Concept: Support, confidence, lift, Apriori.</small></p><pre class='out-pre'>from mlxtend.frequent_patterns import apriori, association_rules\n\nbasket = (df.groupby(['InvoiceNo', 'Item'])['Qty'].sum()\n            .unstack().fillna(0).gt(0))        # one-hot, True/False\nfreq = apriori(basket, min_support=0.02, use_colnames=True)\nrules = association_rules(freq, metric='lift', min_threshold=1.0)\nrules = rules[rules['confidence'] &gt;= 0.4].sort_values('lift', ascending=False)</pre><p>Know why min_support is small on real retail data: with thousands of items, any single pair is rare.</p>" },
        { label: "Practical 3", html: "<p><b>Practical 3: Conjoint analysis</b><br><small>Library: Scikit-learn, Pandas. Concept: Part-worths and importance via regression.</small></p><pre class='out-pre'>import pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\nX = pd.get_dummies(profiles[['Price', 'Battery', 'Camera', 'Brand']], drop_first=True)\nmodel = LinearRegression().fit(X, profiles['Rating'])\npartworths = pd.Series(model.coef_, index=X.columns)   # utility of each level vs baseline</pre><p>Importance = range of part-worths within an attribute divided by the sum of all ranges. Baseline levels have utility 0.</p>" },
        { label: "Practical 4", html: "<p><b>Practical 4: Demand and pricing (elasticity)</b><br><small>Library: Scikit-learn, Seaborn, statsmodels. Concept: Elasticity, demand regression, scenarios.</small></p><pre class='out-pre'>import numpy as np, statsmodels.api as sm\n\nX = sm.add_constant(np.log(df[['Price', 'CompetitorPrice']]))\nfit = sm.OLS(np.log(df['Quantity']), X).fit()\nelasticity = fit.params['Price']        # log-log slope = price elasticity</pre><p>A coefficient of -1.5 on log price means a 1% price rise cuts quantity by about 1.5%.</p>" },
        { label: "Practical 5", html: "<p><b>Practical 5: Recommendation system (basic)</b><br><small>Library: Scikit-learn, Surprise. Concept: Similarity matrices, top-N, precision and recall.</small></p><pre class='out-pre'>from sklearn.metrics.pairwise import cosine_similarity\n\nuser_sim = cosine_similarity(ratings.fillna(0))          # user-based\nitem_sim = cosine_similarity(ratings.fillna(0).T)        # item-based</pre><p>For evaluation, hold out some interactions and compute Precision@K and Recall@K on them. Filling blanks with 0 is a simplification, and mean-centring is better.</p>" }
      ] },
      { t: 'callout', kind: 'tip', title: 'Run them yourself', html: "<p>Open Google Colab, upload any retail or e-commerce CSV from Kaggle (Online Retail works for Practicals 1 and 2) and run each snippet. Change one number, such as min_support, and watch what changes.</p>" }
    ] },
    { title: 'Viva readiness', blocks: [
      { t: 'checklist', id: 'fm1p10-viva', title: 'Can you answer these out loud?', items: [
        'Why did Recency get labels 5,4,3,2,1 in qcut?', 'Why is Frequency ranked before qcut?', 'What does min_support control and what happens if I lower it?',
        'Why is lift checked after confidence?', 'What is the baseline level in conjoint dummies and what is its utility?', 'Why is the log-log slope the elasticity?',
        'What is the difference between user_sim and item_sim?', 'Why is filling blanks with 0 a simplification?'] },
      { t: 'notepad', id: 'fm1p10-journal', title: 'Journal entry draft', help: 'Saved in this browser. Copy it into your journal.', placeholder: 'Practical number, aim, dataset, what I did, key output, interpretation in one line' },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'What does association_rules(metric="lift", min_threshold=1.0) keep?', a: "<p>Only rules with lift of at least 1, meaning a positive association between antecedent and consequent.</p>" },
        { q: 'How do you convert part-worths into importance?', a: "<p>Take the max minus min part-worth within each attribute, divide each range by the total of all ranges and multiply by 100.</p>" },
        { q: 'In Practical 5, how do you evaluate the recommender?', a: "<p>Hold out some known interactions, recommend top K, then compute Precision@K and Recall@K against the held-out items.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p10-quiz', title: 'Lesson 10 quiz', questions: [
        { q: 'Which library gives apriori and association_rules?', options: ['Surprise', 'mlxtend', 'Seaborn', 'NumPy'], answer: 1, why: 'mlxtend.frequent_patterns.' },
        { q: 'In RFM code, why use labels=[5,4,3,2,1] for Recency?', options: ['Bug', 'Fewer days should score higher', 'qcut requires it', 'To sort'], answer: 1, why: 'Recent customers are the best.' },
        { q: 'The coefficient on log(Price) in a log-log demand regression is:', options: ['Revenue', 'Markup', 'Price elasticity', 'Lift'], answer: 2, why: 'It is the percent change in quantity per percent change in price.' },
        { q: 'Conjoint part-worths come from:', options: ['K-means', 'Regression on dummy variables', 'Apriori', 'Cosine similarity'], answer: 1, why: 'Ratings regressed on level dummies.' },
        { q: 'cosine_similarity(ratings.T) gives:', options: ['User similarity', 'Item similarity', 'Rule lift', 'Elasticity'], answer: 1, why: 'Transposing swaps rows to items.' }
      ] }
    ] }
  ]
});
