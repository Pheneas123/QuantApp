import type { KnowledgeObject } from './schema';

export default [
  {
    "id": "result-density-branches",
    "name": "Density of a many-to-one transformation",
    "type": "key_result",
    "category": "Probability",
    "subcategory": "Random variables",
    "statement": "Let X have density $f_X$ and let $Y=g(X)$, where the support of X splits, up to a null set, into finitely many open intervals on which g is continuously differentiable with nonzero derivative. Then Y has density $f_Y(y)=\\sum_{x:\\,g(x)=y}\\frac{f_X(x)}{|g'(x)|}$, summing only over preimages x in those intervals. For $g(x)=x^2$ the terms are $f_X(\\sqrt y)/(2\\sqrt y)$ and $f_X(-\\sqrt y)/(2\\sqrt y)$ for $y>0$.",
    "assumptions": "Finitely many smooth strictly monotone branches. The number of admissible preimages can change with y. A map that is constant on a set of positive probability creates an atom instead.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-geometric-competition",
    "name": "Independent geometric times: minimum and ties",
    "type": "key_result",
    "category": "Probability",
    "subcategory": "Common distributions",
    "statement": "Let X and Y be independent with $P(X=k)=(1-p)^{k-1}p$ and $P(Y=k)=(1-q)^{k-1}q$ for $k\\ge1$. Then $P(\\min(X,Y)>k)=((1-p)(1-q))^k$, so the minimum is geometric with success probability $r=1-(1-p)(1-q)$. Summing the joint masses on the diagonal gives $P(X=Y)=pq/r$.",
    "assumptions": "Independent variables; support begins at 1; $0<p,q\\le1$. Independent continuous variables have tie probability zero instead.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-uniform-order-statistics",
    "name": "Order statistics of independent uniforms",
    "type": "key_result",
    "category": "Probability",
    "subcategory": "Common distributions",
    "statement": "Let $U_{(k)}$ be the kth smallest of n independent uniform variables on (0,1). Then $U_{(k)}\\le x$ exactly when at least k observations are at most x, so $P(U_{(k)}\\le x)=\\sum_{j=k}^n\\binom njx^j(1-x)^{n-j}$ for $0\\le x\\le1$. This is the Beta$(k,n-k+1)$ law, with mean $k/(n+1)$.",
    "assumptions": "Independent uniform observations and $1\\le k\\le n$. For another continuous CDF F, replace x by F(x) in the probability formula.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-tail-integral",
    "name": "Moments from tail probabilities",
    "type": "key_result",
    "category": "Probability",
    "subcategory": "Expectation",
    "statement": "For $X\\ge0$, $E[X]=\\int_0^\\infty P(X>x)\\,dx$, and for $r>0$, $E[X^r]=\\int_0^\\infty rx^{r-1}P(X>x)\\,dx$. Both sides may be infinite. For a nonnegative integer-valued N, $E[N]=\\sum_{k\\ge1}P(N\\ge k)$. The formulas follow from Tonelli’s theorem applied to $X^r=\\int_0^\\infty rx^{r-1}1_{\\{X>x\\}}\\,dx$.",
    "assumptions": "X is nonnegative; no integrability assumption is needed. Signed variables require separate positive and negative parts.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-exchangeable-shares",
    "name": "Expected shares of an exchangeable total",
    "type": "key_result",
    "category": "Probability",
    "subcategory": "Expectation",
    "statement": "If strictly positive $X_1,\\ldots,X_n$ have a joint law unchanged by permutations, the shares $X_i/(X_1+\\cdots+X_n)$ have equal expectations and sum to one. Hence each has expectation $1/n$, and the first k have expected total share $k/n$. The shares lie in (0,1], so no moment of $X_i$ is required.",
    "assumptions": "Strictly positive exchangeable variables, including i.i.d. positive variables. This does not make the expectation of a general ratio equal to the ratio of expectations.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-moment-generating-function",
    "name": "Moment generating functions and finite moments",
    "type": "key_result",
    "category": "Probability",
    "subcategory": "Generating functions",
    "statement": "The moment generating function $M_X(t)=E[e^{tX}]$ takes values in $(0,\\infty]$. If it is finite on an open interval containing zero, then every moment is finite, $E[X^n]=M_X^{(n)}(0)$, and M determines the law. The converse fails: for $Z\\sim N(0,1)$, $E[e^{sZ}]=e^{s^2/2}$, so $X=e^Z$ has $E[X^n]=e^{n^2/2}$, while $M_X(t)=\\infty$ for every $t>0$.",
    "assumptions": "Real-valued X and real t. The derivative and uniqueness statements require finiteness on a neighbourhood of zero, not merely at zero.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-rare-event-poisson",
    "name": "Poisson limit for rare independent events",
    "type": "key_result",
    "category": "Probability",
    "subcategory": "Central limit theorem",
    "statement": "If $np_n\\to\\lambda\\in[0,\\infty)$, then Binomial$(n,p_n)$ converges in distribution to Poisson(λ): its PGF $(1+p_n(s-1))^n$ converges to $e^{\\lambda(s-1)}$ for $0\\le s\\le1$. The limit is not normal, because a single success has size one, which is not negligible relative to the bounded standard deviation. For λ>0 the centred row array fails Lindeberg’s condition.",
    "assumptions": "Independent identically distributed indicators within each row and $np_n\\to\\lambda$. Convergence of PGFs on [0,1] to a probability PGF gives convergence in law on the nonnegative integers.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-markov-type-bounds",
    "name": "Markov, Chernoff and one-sided variance bounds",
    "type": "key_result",
    "category": "Probability",
    "subcategory": "Concentration inequalities",
    "statement": "For $Y\\ge0$ and $a>0$, Markov’s inequality is $P(Y\\ge a)\\le E[Y]/a$. Applying it to $e^{\\lambda X}$ gives the Chernoff bound $P(X\\ge a)\\le\\inf_{\\lambda>0}e^{-\\lambda a}E[e^{\\lambda X}]$. For mean μ, variance σ² and $a>0$, applying it to $(X-\\mu+b)^2$ and optimising over $b\\ge0$ gives Cantelli’s inequality $P(X-\\mu\\ge a)\\le\\sigma^2/(\\sigma^2+a^2)$.",
    "assumptions": "Markov’s inequality requires a nonnegative variable. The Chernoff bound is informative only where the moment generating function is finite. Cantelli’s inequality requires finite variance and concerns one tail.",
    "tags": [
      "stage-3b"
    ]
  }
] satisfies KnowledgeObject[];
