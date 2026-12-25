LMS.lesson('fm2', {
  id: 'p9', minutes: 45,
  title: 'Practicals 6 to 9: churn, CLV, A/B testing and funnels in Python',
  intro: "Practicals 6 to 9 turn this module into code you can run in Jupyter or Google Colab. Read each snippet for its logic. The viva checks whether you can explain why each line is there.",
  sections: [
    { title: 'Map: practical to concept', blocks: [
      { t: 'html', html: LMS.tbl(['No.', 'Practical', 'Library', 'Concept it proves'], [
        ['6', 'Churn prediction', 'Pandas, Scikit-learn, imbalanced-learn', 'Classification, confusion matrix, recall, ROC-AUC, SMOTE'],
        ['7', 'Customer lifetime value', 'Pandas, NumPy', 'AOV, frequency, lifespan, margin CLV, CLV to CAC'],
        ['8', 'A/B testing', 'SciPy, statsmodels', 'Two-proportion z-test, p-value, sample size'],
        ['9', 'Sales funnel analysis', 'Pandas, Plotly', 'Step conversion, drop-off, funnel chart by segment']]) +
        "<p>Assessment: 40 marks practical, 5 viva and 5 journal. For each practical, keep the aim, dataset, code, a screenshot of the output and one line of interpretation. The Telco Customer Churn dataset on Kaggle works well for Practical 6.</p>" }
    ] },
    { title: 'The code, one practical at a time', blocks: [
      { t: 'tabs', title: 'Pick a practical', tabs: [
        { label: 'Practical 6', html: "<p><b>Practical 6: Churn prediction</b><br><small>Library: Pandas, Scikit-learn, imbalanced-learn. Concept: classification on imbalanced data.</small></p><pre class='out-pre'>from sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import classification_report, roc_auc_score\nfrom imblearn.over_sampling import SMOTE\n\nX = pd.get_dummies(df.drop(columns=['customerID', 'Churn']), drop_first=True)\ny = (df['Churn'] == 'Yes').astype(int)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)\n\nX_bal, y_bal = SMOTE(random_state=42).fit_resample(X_tr, y_tr)   # training data only\nrf = RandomForestClassifier(n_estimators=300, random_state=42).fit(X_bal, y_bal)\n\nprint(classification_report(y_te, rf.predict(X_te)))\nprint('ROC-AUC:', roc_auc_score(y_te, rf.predict_proba(X_te)[:, 1]))</pre><p>Fit a LogisticRegression(class_weight='balanced') first as the baseline. Check that TotalCharges is numeric before training: in the Telco data it loads as text with blanks.</p>" },
        { label: 'Practical 7', html: "<p><b>Practical 7: Customer lifetime value</b><br><small>Library: Pandas, NumPy. Concept: CLV from transaction history.</small></p><pre class='out-pre'>cust = df.groupby('CustomerID').agg(\n    orders=('InvoiceNo', 'nunique'),\n    revenue=('Amount', 'sum'),\n    first=('InvoiceDate', 'min'),\n    last=('InvoiceDate', 'max'))\n\ncust['aov'] = cust['revenue'] / cust['orders']\nyears = df['InvoiceDate'].dt.year.nunique()\ncust['freq'] = cust['orders'] / years                 # orders per year\nlifespan, margin, cac = 3, 0.30, 1500\ncust['clv'] = cust['aov'] * cust['freq'] * lifespan * margin\ncust['clv_cac'] = cust['clv'] / cac\nprint(cust['clv'].describe())</pre><p>Then bucket customers into CLV tiers with pd.qcut and compare their RFM segments from Module 1. The lifespan and margin here are assumptions: state them in your journal.</p>" },
        { label: 'Practical 8', html: "<p><b>Practical 8: A/B testing</b><br><small>Library: statsmodels, SciPy. Concept: significance of a conversion difference.</small></p><pre class='out-pre'>from statsmodels.stats.proportion import proportions_ztest\nfrom statsmodels.stats.power import NormalIndPower\nfrom statsmodels.stats.proportion import proportion_effectsize\n\nconv = [248, 200]          # B, A\nusers = [4000, 4000]\nz, p = proportions_ztest(conv, users)\nprint(f'z = {z:.2f}, p = {p:.4f}')   # z = 2.33, p = 0.0196\n\nes = proportion_effectsize(0.06, 0.05)\nn = NormalIndPower().solve_power(effect_size=es, alpha=0.05, power=0.8)\nprint('users per group:', round(n))</pre><p>The power function uses Cohen's h, so its sample size differs slightly from the hand formula in Lesson 6. Both are fine; say which you used.</p>" },
        { label: 'Practical 9', html: "<p><b>Practical 9: Sales funnel analysis</b><br><small>Library: Pandas, Plotly. Concept: step conversion and drop-off by segment.</small></p><pre class='out-pre'>import plotly.express as px\n\nsteps = ['visit', 'view_item', 'add_to_cart', 'begin_checkout', 'purchase']\nusers = [events.loc[events['event'] == s, 'user_id'].nunique() for s in steps]\nf = pd.DataFrame({'step': steps, 'users': users})\nf['step_conv'] = f['users'] / f['users'].shift(1)\nf['overall'] = f['users'] / f['users'].iloc[0]\nprint(f)\n\npx.funnel(f, x='users', y='step').show()</pre><p>Repeat by device or source with a groupby to find where each segment leaks. A strict funnel counts only users who did every earlier step; this simple version counts each step on its own, so say which you built.</p>" }
      ] },
      { t: 'callout', kind: 'tip', title: 'Run them yourself', html: "<p>Open Google Colab, install imbalanced-learn with pip if needed, and run each snippet on a Kaggle dataset. Change one setting, such as removing SMOTE or moving the threshold, and record how recall changes.</p>" }
    ] },
    { title: 'Viva readiness', blocks: [
      { t: 'checklist', id: 'fm2p9-viva', title: 'Can you answer these out loud?', items: [
        'Why stratify the train-test split for churn?', 'Why apply SMOTE after the split and only to training data?', 'Why is accuracy not enough for churn?',
        'What does ROC-AUC of 0.85 mean in words?', 'Why is margin CLV better than revenue CLV for budget decisions?', 'What assumptions sit inside your CLV number?',
        'What are H0 and H1 in your A/B test?', 'What would make you distrust a significant A/B result?', 'Where is the biggest drop in your funnel and who owns that step?'] },
      { t: 'notepad', id: 'fm2p9-journal', title: 'Journal entry draft', help: 'Saved in this browser. Copy it into your journal.', placeholder: 'Practical number, aim, dataset, what I did, key output, interpretation in one line' },
      { t: 'reveal', title: 'Cue questions', items: [
        { q: 'What does class_weight=\'balanced\' do?', a: "<p>It weights each class inversely to its frequency, so errors on the rare churn class cost more during training.</p>" },
        { q: 'In Practical 8, what does p = 0.0196 mean?', a: "<p>If the two versions truly converted equally, a gap this large would appear about 2% of the time by chance. Below 5%, so reject H0.</p>" },
        { q: 'Why might your funnel show more purchases than checkouts?', a: "<p>Counting each step independently lets users skip tracked steps, for example a one-click buy. A strict funnel requires each earlier step.</p>" }
      ] },
      { t: 'quiz', id: 'fm2p9-quiz', title: 'Lesson 9 quiz', questions: [
        { q: 'Which function runs the two-proportion z-test in statsmodels?', options: ['ttest_ind', 'proportions_ztest', 'chi2_contingency', 'f_oneway'], answer: 1, why: 'It takes counts and sample sizes.' },
        { q: 'SMOTE should be fitted on:', options: ['The whole dataset', 'Training data only', 'Test data only', 'Neither'], answer: 1, why: 'Keep the test set real.' },
        { q: 'stratify=y in train_test_split ensures:', options: ['Equal train and test sizes', 'The same churn share in both sets', 'No missing values', 'Balanced classes'], answer: 1, why: 'It preserves the class ratio.' },
        { q: 'In the CLV practical, freq is:', options: ['Orders per year', 'Revenue per order', 'Years as a customer', 'Margin'], answer: 0, why: 'Orders divided by years of data.' },
        { q: 'px.funnel draws:', options: ['A pie chart', 'A funnel chart of users by step', 'A heatmap', 'A ROC curve'], answer: 1, why: 'One bar per step, shrinking down the funnel.' }
      ] }
    ] }
  ]
});
