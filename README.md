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
