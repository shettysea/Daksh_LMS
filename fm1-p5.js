LMS.lesson('fm1', {
  id: 'p5', minutes: 45,
  title: 'Conjoint analysis and customer clustering',
  intro: "Two ways to understand customers beyond rules. Conjoint reveals what people trade off when they choose. Clustering lets the data find the natural groups.",
  sections: [
    { title: 'Conjoint analysis', blocks: [
      { t: 'html', html: "<p>Conjoint analysis asks customers to rate or choose among whole product profiles instead of asking what they value directly. People are poor at saying what they value in isolation (everyone wants low price and high quality), but their choices reveal trade-offs.</p>" + LMS.ul([
        "<b>Attribute:</b> a feature (price, battery, camera, brand).", "<b>Level:</b> a value an attribute can take (battery: 4000 mAh, 5000 mAh).", "<b>Profile:</b> one combination of levels, one hypothetical product.",
        "<b>Part-worth utility:</b> the utility a level adds, estimated by regression of ratings or choices on dummy variables.", "<b>Importance weight:</b> the share of total utility range an attribute contributes."]) +
        "<div class='formula'>Importance of attribute j = (max utility - min utility within j) / (sum of those ranges over all attributes) x 100%</div>" +
        LMS.tbl(['Type', 'How it works', 'Note'], [
          ['<b>Full-profile</b>', 'Respondents rate or rank complete profiles', 'Intuitive, but too many profiles as attributes grow (fractional designs reduce this)'],
          ['<b>Choice-based (CBC)</b>', 'Respondents pick the preferred profile from a set', 'Mimics real purchase, most widely used'],
          ['<b>Adaptive</b>', 'Questions adapt to earlier answers', 'Handles many attributes, shorter surveys']]) },
      { t: 'calc', title: 'Importance weights: mobile phone', help: 'Enter the utility range (max minus min part-worth) of each attribute.', fields: [
        { id: 'p', label: 'Price range', value: 40 }, { id: 'b', label: 'Battery range', value: 30 }, { id: 'c', label: 'Camera range', value: 20 }, { id: 'd', label: 'Brand range', value: 10 }],
        outputs: [{ label: 'Price importance', fn: function (v) { return v.p / (v.p + v.b + v.c + v.d); }, fmt: 'pct' }, { label: 'Battery importance', fn: function (v) { return v.b / (v.p + v.b + v.c + v.d); }, fmt: 'pct' },
          { label: 'Camera importance', fn: function (v) { return v.c / (v.p + v.b + v.c + v.d); }, fmt: 'pct' }, { label: 'Brand importance', fn: function (v) { return v.d / (v.p + v.b + v.c + v.d); }, fmt: 'pct' }],
        takeaway: 'Price drives choice most, so a discount may beat a camera upgrade.' },
      { t: 'html', html: "<p><b>Applications:</b> product design (which features to include), pricing research (willingness to pay for a feature), feature prioritisation (build what customers value per rupee of cost) and simulating market share for a new configuration.</p>" }
    ] },
    { title: 'Clustering: let the data find the groups', blocks: [
      { t: 'html', html: "<p>RFM uses rules you set. Clustering lets the data reveal the groups. <b>Always scale features first</b> (standardise), because distance-based methods are sensitive to units. Otherwise ₹ spend will swamp visit counts.</p><h4>K-means</h4>" },
      { t: 'stepper', title: 'K-means in four moves', steps: [
        { title: 'Choose k and place centroids', text: 'Pick the number of clusters and k starting centres. k-means++ gives better starts than random.', example: 'k = 3 on customers described by spend and visits.' },
        { title: 'Assign', text: 'Each customer joins the nearest centroid by Euclidean distance.', example: 'A high-spend, high-visit customer joins the Premium centroid.' },
        { title: 'Update', text: 'Move each centroid to the mean of its members.', example: 'Premium centroid shifts toward its members.' },
        { title: 'Repeat', text: 'Repeat assign and update until assignments stop changing.', example: 'After a few rounds nobody switches, so stop.' }
      ] },
      { t: 'html', html: "<p>Strengths: simple, fast, scalable. Weaknesses: you must choose k, it assumes roughly spherical clusters of similar size, and it is sensitive to outliers and initialisation.</p><h4>Choosing k</h4>" + LMS.ul([
        "<b>Elbow method:</b> plot within-cluster sum of squares (WCSS or inertia) against k. Pick k at the elbow where improvement flattens.",
        "<b>Silhouette score:</b> a = mean distance to your own cluster, b = mean distance to the nearest other cluster."]) +
        "<div class='formula'>s = (b - a) / max(a, b),   s between -1 and 1</div><p>Average s near 1 means tight, well separated clusters. Near 0 means overlapping. Negative means likely misassigned. Choose the k with the highest average silhouette.</p>" },
      { t: 'calc', title: 'Silhouette for one customer', fields: [{ id: 'a', label: 'a: mean distance to own cluster', value: 2 }, { id: 'b', label: 'b: mean distance to nearest other cluster', value: 6 }],
        outputs: [{ label: 'Silhouette s', fn: function (v) { return (v.b - v.a) / Math.max(v.a, v.b); }, note: 'closer to 1 is better' }],
        takeaway: '(6 - 2) / 6 = 0.67. This customer sits well inside its cluster. Try a = 5, b = 4 to see a negative value.' },
      { t: 'html', html: "<h4>Hierarchical clustering</h4>" + LMS.ul(["<b>Agglomerative (bottom-up):</b> start with each customer as a cluster and merge the closest pair repeatedly. The linkage rule (single, complete, average, Ward) decides closeness.", "<b>Dendrogram:</b> a tree of merges. Join height shows the distance at which clusters merged. Cut horizontally where the vertical gap is largest.", "No need to fix k upfront, but slow on very large data."]) +
        "<h4>DBSCAN (density-based)</h4>" + LMS.ul(["Parameters: <b>eps</b> (neighbourhood radius) and <b>minPts</b> (minimum points to form a dense region).", "<b>Core point:</b> at least minPts points within eps. <b>Border point:</b> within eps of a core point but not core itself. <b>Noise:</b> neither.", "Finds arbitrary shapes, needs no k and labels outliers explicitly, which helps spot unusual or fraudulent customers.", "Struggles when clusters have very different densities."]) +
        LMS.tbl(['Aspect', 'K-means', 'Hierarchical', 'DBSCAN'], [['Need k upfront', 'Yes', 'No (cut the dendrogram)', 'No'], ['Cluster shape', 'Spherical', 'Depends on linkage', 'Arbitrary'], ['Outliers', 'Distorts centroids', 'Sensitive', 'Detected as noise'], ['Scalability', 'High', 'Low', 'Medium']]) +
        "<p><b>Profiling and naming segments.</b> After clustering, summarise each cluster's mean of key variables (age, spend, frequency, channel), compare with the overall average, name it by what makes it distinct (\"Deal-hunting students\", \"Premium weekend shoppers\") and attach an action. A segment without a business action has no value.</p>" }
    ] },
    { title: 'Check yourself', blocks: [
      { t: 'reveal', title: 'Try it and cue questions', items: [
        { q: 'Why scale features before K-means?', a: "<p>Distance is computed across all features. A feature in large units (spend in rupees) would dominate one in small units (visits). Standardising gives each equal say.</p>" },
        { q: 'Compare K-means, hierarchical clustering and DBSCAN. How do you choose the number of clusters? (8 to 10 marks)', a: "<p>Use the comparison table. For k: elbow plot of WCSS, highest average silhouette, or the largest vertical gap in a dendrogram. DBSCAN needs no k.</p>" },
        { q: 'Explain conjoint analysis, its types and how part-worths and importance weights are computed.', a: "<p>Respondents rate or choose profiles. Regression on dummy variables gives part-worth utilities. Importance is each attribute's utility range divided by the total of all ranges.</p>" }
      ] },
      { t: 'quiz', id: 'fm1p5-quiz', title: 'Lesson 5 quiz', questions: [
        { type: 'num', q: 'Utility ranges: Price 40, Battery 30, Camera 20, Brand 10. Price importance as a percentage?', answer: 40, unit: '%', why: '40 / 100.' },
        { q: 'Which clustering method labels outliers as noise?', options: ['K-means', 'Hierarchical', 'DBSCAN', 'None'], answer: 2, why: 'Points outside any dense region are noise.' },
        { q: 'A silhouette score near 0 means:', options: ['Perfect clusters', 'Overlapping clusters', 'Many outliers only', 'Wrong k always'], answer: 1, why: 'The point is as close to another cluster as to its own.' },
        { q: 'Which conjoint type most closely mimics a real purchase?', options: ['Full-profile', 'Choice-based', 'Adaptive only', 'Ranking'], answer: 1, why: 'Respondents pick one option from a set, like shopping.' },
        { q: 'Where is k chosen on an elbow plot?', options: ['Highest point', 'Where improvement flattens', 'Last value', 'Lowest point'], answer: 1, why: 'More clusters beyond the elbow add little.' }
      ] }
    ] }
  ]
});
