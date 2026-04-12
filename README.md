\section*{Machine Learning Infrastructure}
Our platform utilizes a hybrid machine learning backend, combining ensemble regression for predictive analytics and algebraic vector-space models for semantic startup matching.

\subsection*{1. Predictive Oracle: Random Forest Regressor}
To predict both the continuous funding probability $\hat{y}_{\text{fund}}$ and discrete failure risk magnitude $\hat{y}_{\text{risk}}$, we trained two separate Random Forest Regressors ($K=200$ trees each) mapping the 12-dimensional venture rubric vector $\mathbf{x} \in \mathbb{R}^{12}$ to empirical outcomes.

For a single decision tree $k$, the space is partitioned into $M$ regions $R_m$, and the prediction is the mean response $c_m$:
\begin{equation}
    f_k(\mathbf{x}) = \sum_{m=1}^{M} c_m \mathbb{I}(\mathbf{x} \in R_m), \quad \text{where } c_m = \frac{1}{N_m}\sum_{\mathbf{x}_i \in R_m} y_i
\end{equation}

The ensemble prediction aggregates all $K$ trees to prevent variance overfitting:
\begin{equation}
    \hat{y}(\mathbf{x}) = \frac{1}{K} \sum_{k=1}^{K} f_k(\mathbf{x})
\end{equation}
Splits were optimized iteratively using Mean Squared Error (MSE) reduction over the $N=5,000$ real startup training corpus.

\subsection*{2. Semantic Matching: TF-IDF Vector Space \& Cosine Similarity}
To algorithmically match founders with successful YCombinator alumni, we utilized a high-dimensional text retrieval space. The raw text data (descriptions and active status properties) was tokenized and weighted using Term Frequency-Inverse Document Frequency (TF-IDF):
\begin{equation}
    w_{t,d} = \text{tf}(t, d) \times \log\left(\frac{N}{|\{d \in D : t \in d\}|}\right)
\end{equation}
where $t$ is the term, $d$ is the startup document, and $N \approx 4,600$ is the total number of Active/Acquired YC startups.

Once vectorized into sparse arrays, the $k$-Nearest Neighbors algorithm indexes the matrix and queries the user's interview history vector $\mathbf{x}_{user}$ against all alumni vectors $\mathbf{x}_{alumni}$ using Cosine Similarity:
\begin{equation}
    \text{sim}(\mathbf{x}_{user}, \mathbf{x}_{alumni}) = \frac{\mathbf{x}_{user} \cdot \mathbf{x}_{alumni}}{\|\mathbf{x}_{user}\| \|\mathbf{x}_{alumni}\|} = \frac{\sum_{i=1}^{V} x_{user,i} \cdot x_{alumni,i}}{\sqrt{\sum_{i=1}^{V} x_{user,i}^2} \sqrt{\sum_{i=1}^{V} x_{alumni,i}^2}}
\end{equation}
The algorithm returns the 3 startups that maximize this objective threshold.
