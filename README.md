# WildHacks 2026

A startup assessment and matching platform that estimates funding probability and failure risk from a venture rubric and connects founders with similar Y Combinator startups.

## Machine Learning Infrastructure

The platform uses random forest regression for venture assessment and a TF-IDF vector space for startup matching.

### 1. Funding and Risk Prediction

Two random forest regressors predict funding probability $\hat{y}_{\mathrm{fund}}$ and failure risk $\hat{y}_{\mathrm{risk}}$. Each model uses $K = 200$ trees and takes a 12-dimensional venture rubric vector $\mathbf{x} \in \mathbb{R}^{12}$ as input.

For a single tree $k$, the input space is partitioned into $M$ regions $R_m$. Each region predicts the mean target value of its $N_m$ training samples.

```math
f_k(\mathbf{x})
= \sum_{m=1}^{M} c_m\,\mathbf{1}\{\mathbf{x} \in R_m\},
\qquad
c_m = \frac{1}{N_m}\sum_{\mathbf{x}_i \in R_m} y_i
```

The forest averages the predictions across all $K$ trees to reduce variance.

```math
\hat{y}(\mathbf{x}) = \frac{1}{K}\sum_{k=1}^{K} f_k(\mathbf{x})
```

The models were trained on 5,000 startup records. Tree splits were selected based on reductions in mean squared error.

### 2. Startup Matching

The platform represents descriptions and status information from approximately 4,600 active or acquired Y Combinator startups using term frequency–inverse document frequency (TF-IDF). The weight for term $t$ in startup document $d$ is given by the standard TF-IDF formula, where $D$ is the collection of startup documents and $N = |D|$.

```math
w_{t,d}
= \operatorname{tf}(t,d)\,
  \log\left(\frac{N}{|\{d' \in D : t \in d'\}|}\right)
```

The platform represents the founder’s interview history in the same vector space. A nearest-neighbor search ranks alumni startup vectors by cosine similarity to the interview vector and returns the three highest-ranked matches. Here, $V$ is the vocabulary size.

```math
\begin{aligned}
\operatorname{sim}(\mathbf{x}_{\mathrm{user}}, \mathbf{x}_{\mathrm{alumni}})
&= \frac{\mathbf{x}_{\mathrm{user}} \cdot \mathbf{x}_{\mathrm{alumni}}}
        {\lVert\mathbf{x}_{\mathrm{user}}\rVert_2
         \lVert\mathbf{x}_{\mathrm{alumni}}\rVert_2} \\
&= \frac{\sum_{i=1}^{V} x_{\mathrm{user},i}\,x_{\mathrm{alumni},i}}
        {\sqrt{\sum_{i=1}^{V}x_{\mathrm{user},i}^{2}}\,
         \sqrt{\sum_{i=1}^{V}x_{\mathrm{alumni},i}^{2}}}.
\end{aligned}
```
