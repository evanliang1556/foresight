# WildHacks 2026

A startup assessment and matching platform that estimates funding probability and failure risk from a venture rubric and matches founders with similar Y Combinator startups.

## Machine Learning Infrastructure

The platform uses random forest regression for venture assessment and TF-IDF with cosine similarity for startup matching.

### 1. Funding and Risk Prediction

Two random forest regressors estimate funding probability $\hat{y}_{\mathrm{fund}}$ and failure risk $\hat{y}_{\mathrm{risk}}$. Each model uses $K = 200$ trees and takes a 12-dimensional venture rubric vector $\mathbf{x} \in \mathbb{R}^{12}$ as input.

A single tree $k$ partitions the input space into $M$ regions. Its prediction for an input in region $R_m$ is the mean target value of the $N_m$ training samples in that region.

```math
f_k(\mathbf{x}) = c_m \quad \text{for } \mathbf{x} \in R_m,
\qquad
c_m = \frac{1}{N_m}\sum_{\mathbf{x}_i \in R_m} y_i
```

The forest averages the predictions across all $K$ trees to reduce variance.

```math
\hat{y}(\mathbf{x}) = \frac{1}{K}\sum_{k=1}^{K} f_k(\mathbf{x})
```

The models were trained on 5,000 startup records. Tree splits were selected based on reductions in mean squared error.

### 2. Startup Matching

The platform represents descriptions and status information from approximately 4,600 active or acquired Y Combinator startups using term frequency–inverse document frequency (TF-IDF). Here, $N$ is the total number of startup documents and $\mathrm{df}(t)$ is the number of documents containing term $t$.

```math
w_{t,d} = \mathrm{tf}(t,d) \times \log\left(\frac{N}{\mathrm{df}(t)}\right)
```

The platform represents the founder’s interview history in the same vector space. A nearest-neighbor search ranks the startup vectors by cosine similarity and returns the three closest matches. In the formula below, $u_i$ is the interview vector’s weight for term $i$, $a_i$ is the startup vector’s weight for that term, and $V$ is the vocabulary size.

```math
\mathrm{sim}(\mathbf{u}, \mathbf{a}) =
\frac{\sum_{i=1}^{V} u_i a_i}
     {\sqrt{\sum_{i=1}^{V} u_i^2} \sqrt{\sum_{i=1}^{V} a_i^2}}
```# WildHacks 2026

A startup assessment and matching platform that estimates funding probability and failure risk from a venture rubric and matches founders with similar Y Combinator startups.

## Machine Learning Infrastructure

The platform uses random forest regression for venture assessment and TF-IDF with cosine similarity for startup matching.

### 1. Funding and Risk Prediction

Two random forest regressors estimate funding probability $\hat{y}_{\mathrm{fund}}$ and failure risk $\hat{y}_{\mathrm{risk}}$. Each model uses $K = 200$ trees and takes a 12-dimensional venture rubric vector $\mathbf{x} \in \mathbb{R}^{12}$ as input.

A single tree $k$ partitions the input space into $M$ regions. Its prediction for an input in region $R_m$ is the mean target value of the $N_m$ training samples in that region.

```math
f_k(\mathbf{x}) = c_m \quad \text{for } \mathbf{x} \in R_m,
\qquad
c_m = \frac{1}{N_m}\sum_{\mathbf{x}_i \in R_m} y_i
```

The forest averages the predictions across all $K$ trees to reduce variance.

```math
\hat{y}(\mathbf{x}) = \frac{1}{K}\sum_{k=1}^{K} f_k(\mathbf{x})
```

The models were trained on 5,000 startup records. Tree splits were selected based on reductions in mean squared error.

### 2. Startup Matching

The platform represents descriptions and status information from approximately 4,600 active or acquired Y Combinator startups using term frequency–inverse document frequency (TF-IDF). Here, $N$ is the total number of startup documents and $\mathrm{df}(t)$ is the number of documents containing term $t$.

```math
w_{t,d} = \mathrm{tf}(t,d) \times \log\left(\frac{N}{\mathrm{df}(t)}\right)
```

The platform represents the founder’s interview history in the same vector space. A nearest-neighbor search ranks the startup vectors by cosine similarity and returns the three closest matches. In the formula below, $u_i$ is the interview vector’s weight for term $i$, $a_i$ is the startup vector’s weight for that term, and $V$ is the vocabulary size.

```math
\mathrm{sim}(\mathbf{u}, \mathbf{a}) =
\frac{\sum_{i=1}^{V} u_i a_i}
     {\sqrt{\sum_{i=1}^{V} u_i^2} \sqrt{\sum_{i=1}^{V} a_i^2}}
```
