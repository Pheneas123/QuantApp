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
  },
  {
    "id": "result-method-of-moments",
    "name": "Method of moments and support constraints",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Estimation",
    "statement": "The method of moments sets population moments, written as functions of the parameters, equal to sample moments and solves for the parameters. For a uniform law on $(0,\\theta)$, $E[X]=\\theta/2$ gives $\\hat\\theta=2\\bar X$. This estimator is unbiased and consistent, but it can be smaller than the largest observation, in which case the fitted model assigns the data zero likelihood.",
    "assumptions": "The matched moments exist and the moment equations identify the parameters. Matching moments does not enforce parameter-dependent support.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-inverse-variance-weights",
    "name": "Inverse-variance weighting",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Estimation",
    "statement": "For independent unbiased estimators $T_i$ of a common θ with variances $v_i>0$, the minimum-variance combination $\\sum_iw_iT_i$ with $\\sum_iw_i=1$ has $w_i=v_i^{-1}/\\sum_jv_j^{-1}$ and variance $1/\\sum_jv_j^{-1}$. This is below every individual variance when at least two estimators are combined.",
    "assumptions": "Independent (or at least uncorrelated) estimators with known finite positive variances. Correlation changes the optimal weights.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-censored-exponential",
    "name": "Exponential likelihood with right censoring",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Maximum likelihood",
    "statement": "For independent exponential lifetimes of rate λ, an observed failure at time t contributes $\\lambda e^{-\\lambda t}$ and a unit still working at a fixed time c contributes $P(X>c)=e^{-\\lambda c}$. With d failures and total observed time T, including the censored units, the likelihood is $\\lambda^de^{-\\lambda T}$ and, for $d\\ge1$, its maximiser is $d/T$.",
    "assumptions": "Independent units, and censoring that carries no information about λ beyond survival to the censoring time. With d=0 the supremum is approached as λ tends to zero and is not attained for λ>0.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-simultaneous-inference",
    "name": "Simultaneous coverage and family-wise error",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Hypothesis testing",
    "statement": "If m procedures have individual error probabilities at most $\\alpha_i$, the probability of at least one error is at most $\\sum_i\\alpha_i$ under any dependence. Using $\\alpha/m$ for each therefore guarantees simultaneous error at most α, for tests with true nulls and for confidence intervals. If the procedures are independent with exact error α each, the probability of at least one error is $1-(1-\\alpha)^m$.",
    "assumptions": "The union bound needs no independence. Exact formulas require the stated joint assumptions.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-normal-sample-size",
    "name": "Sample size for a normal mean",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Confidence intervals",
    "statement": "With known standard deviation σ, the half-width $z_{1-\\alpha/2}\\sigma/\\sqrt n$ is at most h when $n\\ge(z_{1-\\alpha/2}\\sigma/h)^2$. For a one-sided level-α test of $\\mu=0$ rejecting when $\\sqrt n\\bar X/\\sigma>z_{1-\\alpha}$, the power at $\\mu=\\delta>0$ is $\\Phi(\\delta\\sqrt n/\\sigma-z_{1-\\alpha})$, so power at least $1-\\beta$ requires $n\\ge((z_{1-\\alpha}+z_{1-\\beta})\\sigma/\\delta)^2$. Round up in both cases.",
    "assumptions": "I.i.d. normal observations with known σ>0. Here z_p is the standard normal p-quantile. Estimating σ requires a different calculation.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-regression-prediction-variance",
    "name": "Fitted-mean and prediction variance",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Regression",
    "statement": "For simple linear regression with intercept and $S_{xx}=\\sum_i(x_i-\\bar x)^2>0$, the fitted mean at $x_0$ has variance $\\sigma^2[1/n+(x_0-\\bar x)^2/S_{xx}]$. The error in predicting an independent new response at $x_0$ has variance $\\sigma^2[1+1/n+(x_0-\\bar x)^2/S_{xx}]$. More data can remove the estimation part but not the leading σ².",
    "assumptions": "Correct linear mean, fixed design, uncorrelated errors with common variance σ², and a new error uncorrelated with the sample.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-measurement-error",
    "name": "Attenuation from a noisy predictor",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Regression",
    "statement": "If $Y=\\alpha+\\beta X+\\varepsilon$ and only $W=X+U$ is observed, the population least-squares slope of Y on W is $\\beta\\operatorname{Var}(X)/(\\operatorname{Var}(X)+\\operatorname{Var}(U))$. For β nonzero and $\\operatorname{Var}(U)>0$ this is closer to zero than β, and increasing the sample size does not remove the bias.",
    "assumptions": "Var(X)>0, finite variances, and U uncorrelated with X and with ε, and ε uncorrelated with X. Other error structures can bias the slope in either direction.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-rank-deficient-least-squares",
    "name": "Least squares without full column rank",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Regression",
    "statement": "The least-squares fitted vector is the orthogonal projection of y onto the column space of X, so it exists and is unique for every real design matrix. The coefficient vector is unique exactly when X has full column rank; otherwise any null vector of X can be added without changing the fit. An intercept together with indicators for every group is rank deficient, because the indicators sum to the intercept column.",
    "assumptions": "Finite-dimensional real design and ordinary squared-error loss with no penalty. A penalty or an added constraint can select one coefficient vector.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-bayes-quantile-loss",
    "name": "Asymmetric linear loss and posterior quantiles",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Bayesian inference",
    "statement": "For loss $c_u(\\theta-a)$ when $\\theta>a$ and $c_o(a-\\theta)$ when $\\theta\\le a$, with $c_u,c_o>0$, a posterior quantile of order $c_u/(c_u+c_o)$ minimises posterior expected loss. Equal costs give a posterior median.",
    "assumptions": "The posterior has a finite mean. For a continuous strictly increasing posterior CDF the minimiser is unique.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-improper-prior",
    "name": "Improper priors and posterior propriety",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Bayesian inference",
    "statement": "An improper prior density π, with infinite total mass, may be used formally only if $\\int\\pi(\\theta)f_\\theta(x)\\,d\\theta$ is finite and positive for the observed x. For Bernoulli data with $\\pi(p)=p^{-1}(1-p)^{-1}$, s successes in n trials give a kernel $p^{s-1}(1-p)^{n-s-1}$, which is integrable exactly when $0<s<n$; the posterior is then Beta$(s,n-s)$.",
    "assumptions": "Propriety must be checked for the observed data. A proper prior always gives a proper posterior for almost every observation under its marginal law.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-sample-median",
    "name": "Limiting law of the sample median",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Asymptotic statistics",
    "statement": "If i.i.d. observations have a unique median m and a density f that is continuous and positive at m, then $\\sqrt n(\\operatorname{med}_n-m)\\Rightarrow N(0,1/(4f(m)^2))$. For normal data with variance σ² the limiting variance is $\\pi\\sigma^2/2$, larger than σ² for the mean. For the density $\\frac12e^{-|x-\\theta|}$ it is 1, smaller than 2 for the mean.",
    "assumptions": "The density is continuous and positive at the median. No finite variance is needed for the median; the comparison with the mean requires one.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-wilks",
    "name": "Likelihood-ratio limit for nested regular models",
    "type": "key_result",
    "category": "Statistics",
    "subcategory": "Asymptotic statistics",
    "statement": "For nested regular parametric models with k and r free parameters, $r<k$, twice the log-likelihood ratio $2[\\ell(\\hat\\theta)-\\ell(\\hat\\theta_0)]$ converges under the null to $\\chi^2_{k-r}$. The degrees of freedom count the independent constraints imposed by the null.",
    "assumptions": "Regular identifiable models, true null parameter in the interior, and increasing information for every parameter. Boundary parameters can give mixture limits.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-countable-cocountable",
    "name": "Countable and co-countable sets",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Sigma-algebras",
    "statement": "On an uncountable set S, the sets that are countable or have countable complement form a sigma-algebra. It is the sigma-algebra generated by the singletons. On the real line it is strictly smaller than the Borel sigma-algebra, since an interval such as [0,1] and its complement are both uncountable.",
    "assumptions": "Countable includes finite. On a countable set the same construction gives all subsets.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-increasing-union-algebra",
    "name": "Union of an increasing sequence of sigma-algebras",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Sigma-algebras",
    "statement": "If $\\mathcal F_1\\subseteq\\mathcal F_2\\subseteq\\cdots$ are sigma-algebras on one set, then $\\bigcup_n\\mathcal F_n$ is an algebra, because finitely many members lie in one $\\mathcal F_n$. It need not be a sigma-algebra: an event determined only by infinitely many levels can be missing. The generated sigma-algebra $\\sigma(\\bigcup_n\\mathcal F_n)$ contains such limits.",
    "assumptions": "Nested sequence on a common base set. Without nesting, even finite unions or intersections can fail.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-convergence-set",
    "name": "Measurability of the set of convergence",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Measurable functions",
    "statement": "For real measurable functions $f_n$, the set where $f_n(x)$ converges to a finite limit is $\\bigcap_{k\\ge1}\\bigcup_{N\\ge1}\\bigcap_{m,n\\ge N}\\{|f_m-f_n|\\le1/k\\}$. This is the Cauchy criterion written with countable operations, so the set is measurable.",
    "assumptions": "Real-valued measurable functions. Convergence to an infinite limit is described separately.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-factor-measurability",
    "name": "Functions measurable with respect to a generated sigma-algebra",
    "type": "proposition",
    "category": "Measure Theory",
    "subcategory": "Measurable functions",
    "statement": "For a measurable map $T:\\Omega\\to(S,\\mathcal B)$, a real function f is $\\sigma(T)$-measurable if and only if $f=g(T)$ for some measurable $g:S\\to\\mathbb R$. In particular f must take the same value at any two points that T does not distinguish.",
    "assumptions": "Real-valued f, with sigma(T) the collection of inverse images under T. The function g need be determined only on the range of T.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-positive-length-cantor",
    "name": "Nowhere dense sets of positive length",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Measures",
    "statement": "Removing disjoint open intervals of total length $r<1$ from [0,1] leaves a closed set of Lebesgue measure $1-r$. If the closed intervals remaining at each stage shrink in length to zero, the final set contains no interval. Removing $2^{n-1}$ middle intervals of length $4^{-n}$ at stage n leaves measure $1/2$, whereas the standard middle-thirds construction removes total length one and leaves a null set.",
    "assumptions": "The removed intervals are pairwise disjoint and each middle interval fits inside the closed interval from which it is removed.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-lebesgue-affine",
    "name": "Lebesgue measure under affine maps",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Measures",
    "statement": "For a Borel set $A\\subseteq\\mathbb R$ and constants $c\\ne0$, b, $\\lambda(cA+b)=|c|\\lambda(A)$. Translation and reflection preserve Lebesgue measure. In d dimensions an invertible matrix M gives $\\lambda^d(MA+b)=|\\det M|\\lambda^d(A)$.",
    "assumptions": "Borel sets and invertible affine maps; infinite measure is allowed.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-almost-everywhere-continuity",
    "name": "Null sets, continuity and Riemann integrability",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Almost sure / almost everywhere concepts",
    "statement": "A bounded function on a compact interval is Riemann integrable exactly when its discontinuities form a Lebesgue-null set, and then its Riemann and Lebesgue integrals agree. Being continuous almost everywhere differs from being equal almost everywhere to a continuous function: the indicator of the rationals has only the second property, and a step function with one jump has only the first. Two continuous functions equal Lebesgue-a.e. on an interval are equal everywhere, because nonempty open sets have positive length.",
    "assumptions": "Lebesgue measure on an interval of positive length. The last statement can fail for measures that give some nonempty open set zero mass.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-integral-small-sets",
    "name": "Uniform smallness of an integral on small sets",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Lebesgue integration",
    "statement": "If $f\\in L^1(\\mu)$, then for every $\\varepsilon>0$ there is $\\delta>0$ such that $\\mu(A)<\\delta$ implies $\\int_A|f|\\,d\\mu<\\varepsilon$. The function may be unbounded. For $f(x)=1/(2\\sqrt x)$ on (0,1), the largest integral over sets of measure δ is $\\sqrt\\delta$, attained on $(0,\\delta)$.",
    "assumptions": "f is integrable. The conclusion can fail for nonintegrable functions such as 1/x on (0,1).",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-convergence-in-measure",
    "name": "Convergence in measure and almost everywhere",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Almost sure / almost everywhere concepts",
    "statement": "Measurable $f_n\\to f$ in measure if $\\mu(\\{|f_n-f|>\\varepsilon\\})\\to0$ for every $\\varepsilon>0$. Such a sequence has a subsequence converging almost everywhere, but the whole sequence need not converge at any point: indicators of successive dyadic intervals sweeping [0,1) are an example. If $\\varepsilon_n\\to0$ and $\\sum_n\\mu(\\{|f_n-f|>\\varepsilon_n\\})<\\infty$, then $f_n\\to f$ almost everywhere.",
    "assumptions": "Real measurable functions. These statements allow infinite total mass; almost everywhere convergence implies convergence in measure only under extra conditions such as finite total mass.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-lebesgue-decomposition",
    "name": "Lebesgue decomposition of a measure",
    "type": "theorem",
    "category": "Measure Theory",
    "subcategory": "Radon-Nikodym theorem",
    "statement": "For sigma-finite measures ν and μ on one measurable space there are unique measures $\\nu_a\\ll\\mu$ and $\\nu_s\\perp\\mu$ with $\\nu=\\nu_a+\\nu_s$. The first part has a density with respect to μ. At a point x with $0<\\mu(\\{x\\})<\\infty$, that density equals $\\nu(\\{x\\})/\\mu(\\{x\\})$; an atom of ν at a point of zero μ-mass belongs to the singular part.",
    "assumptions": "Sigma-finite positive measures; the pointwise statements require singletons to be measurable.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-distribution-function-law",
    "name": "Reading a law from its distribution function",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Probability measures",
    "statement": "For a probability law on the real line with $F(x)=P((-\\infty,x])$ and left limit $F(x-)$, $P(\\{x\\})=F(x)-F(x-)$, $P((a,b])=F(b)-F(a)$ and $P((a,b))=F(b-)-F(a)$ for $a<b$. The function F determines the law, because half-lines form a generating pi-system.",
    "assumptions": "F is the right-continuous distribution function. Endpoint conventions matter exactly when there are atoms.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-singular-continuous-law",
    "name": "A singular law without atoms",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Probability measures",
    "statement": "If $\\xi_k$ are independent fair bits, the law of $X=\\sum_k2\\xi_k3^{-k}$ is carried by the middle-thirds Cantor set, which is covered by $2^n$ intervals of total length $(2/3)^n$ and is therefore Lebesgue null. Each value has probability at most $2^{-n}$ for every n, hence zero. The law is singular to Lebesgue measure and has no atoms, although its distribution function is continuous.",
    "assumptions": "Independent fair bits; ternary expansions using only the digits 0 and 2 are unique.",
    "tags": [
      "stage-3b"
    ]
  }
] satisfies KnowledgeObject[];
