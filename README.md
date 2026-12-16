# WildHacks 2026

A startup assessment and matching platform that estimates funding probability and failure risk from a venture rubric and matches founders with similar Y Combinator startups.

## Machine Learning Infrastructure

The platform uses random forest regression for venture assessment and TF-IDF with cosine similarity for startup matching.

### 1. Funding and Risk Prediction

Two random forest regressors estimate funding probability and failure risk. Each model uses 200 trees and takes a 12-dimensional venture rubric vector as input.

A single tree partitions the input space into regions. For each region, the tree predicts the mean target value of the training samples in that region. In the equation, Nₘ is the number of training samples in region Rₘ.

$$
f_k(\mathbf{x}) = c_m,\qquad c_m = \frac{\sum_{\mathbf{x}_i \in R_m} y_i}{N_m}
$$

The forest averages the predictions across all K trees to reduce variance.

$$
\hat{y}(\mathbf{x}) = \frac{1}{K}\sum_{k=1}^{K} f_k(\mathbf{x})
$$

The models were trained on 5,000 startup records. Tree splits were selected based on reductions in mean squared error.

### 2. Startup Matching

The platform represents descriptions and status information from approximately 4,600 active or acquired Y Combinator startups using term frequency–inverse document frequency (TF-IDF). Here, N is the total number of startup documents and df(t) is the number of documents containing term t.

$$
w_{t,d} = \mathrm{tf}(t,d) \times \log\left(\frac{N}{\mathrm{df}(t)}\right)
$$

The platform represents the founder’s interview history in the same vector space. A nearest-neighbor search ranks the startup vectors by cosine similarity and returns the three closest matches. In the formula below, uᵢ is the interview vector’s weight for term $i$, aᵢ is the startup vector’s weight for that term, and V is the vocabulary size.

$$
\mathrm{sim}(\mathbf{u}, \mathbf{a}) =
\frac{\sum_{i=1}^{V} u_i a_i}{\sqrt{\sum_{i=1}^{V} u_i^2}\sqrt{\sum_{i=1}^{V} a_i^2}}
$$
