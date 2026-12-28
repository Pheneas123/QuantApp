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
  },
  {
    "id": "result-gambler-ruin",
    "name": "Exit from an interval by a simple random walk",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Random walks",
    "statement": "For independent steps +1 with probability p and −1 with probability $q=1-p$, a walk from i with absorbing barriers 0 and N reaches N first with probability $(1-r^i)/(1-r^N)$, $r=q/p$, if $p\\ne q$, and $i/N$ if $p=q$. For the fair walk the expected number of steps is $i(N-i)$. These follow from first-step equations with boundary values.",
    "assumptions": "Integers $0\\le i\\le N$ with N≥1 and $0<p<1$. With only one barrier the fair walk has infinite expected hitting time.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-walk-reflection",
    "name": "Maximum of a simple symmetric random walk",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Random walks",
    "statement": "For a simple symmetric walk from 0 and an integer $a\\ge1$, $P(\\max_{k\\le n}S_k\\ge a)=P(S_n\\ge a)+P(S_n>a)$. Reflecting after the first visit to a pairs paths ending below a with paths ending above a; paths ending exactly at a are counted once.",
    "assumptions": "Fair independent ±1 steps and an integer level. For Brownian motion the endpoint has zero probability of equalling the level, so the two terms coincide.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-brownian-scaling",
    "name": "Brownian scaling",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Brownian motion",
    "statement": "For $c>0$, $B_s=c^{-1}W_{c^2s}$ is a standard Brownian motion whenever W is. Consequently the first hitting time $T_a$ of level $a>0$ has the law of $a^2T_1$, and $\\max_{s\\le t}W_s$ has the law of $\\sqrt t\\max_{s\\le1}W_s$.",
    "assumptions": "Standard Brownian motion started at zero. The equalities are in law, not for each path.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-brownian-bridge",
    "name": "Brownian values conditioned on an endpoint",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Brownian motion",
    "statement": "For $0<s<T$, $W_s$ given $W_T=x$ is normal with mean $sx/T$ and variance $s(T-s)/T$. On [0,1], the bridge $B_t=W_t-tW_1$ is centred Gaussian with $\\operatorname{Cov}(B_s,B_t)=\\min(s,t)-st$ and is independent of $W_1$.",
    "assumptions": "Standard Brownian motion from zero; joint Gaussianity converts zero covariance into independence.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-brownian-exit",
    "name": "Exit of Brownian motion from an interval",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Brownian motion",
    "statement": "Let W start at 0 and τ be its first exit time from $(-a,b)$ with $a,b>0$. Then $P(W_\\tau=b)=a/(a+b)$ and $E[\\tau]=ab$. The first identity uses the bounded stopped martingale $W_{t\\wedge\\tau}$; the second uses $W_t^2-t$ at bounded times followed by monotone and bounded convergence.",
    "assumptions": "Finite a and b. The hitting time of a single level is finite almost surely but has infinite mean.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-gaussian-process-regression",
    "name": "Conditional means in a Gaussian process",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Gaussian processes",
    "statement": "For a centred Gaussian process, the conditional mean of $X_t$ given finitely many values is the linear combination whose error is uncorrelated with each of them. The error is then independent of the observations. For covariance $e^{-|t-s|}$ and times $r<s<t$, $E[X_t\\mid X_r,X_s]=e^{-(t-s)}X_s$, so the older value adds nothing.",
    "assumptions": "Joint Gaussianity and a nonsingular observation covariance for uniqueness of coefficients. For other covariances older values generally matter.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-birth-death-hitting",
    "name": "Descent times and extinction in birth–death chains",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Birth-death processes",
    "statement": "With constant birth rate λ and death rate $\\mu>\\lambda$, the expected time to descend one level is $1/(\\mu-\\lambda)$, from the first-jump equation $h=\\frac1{\\lambda+\\mu}+\\frac\\lambda{\\lambda+\\mu}2h$. If each of n individuals independently splits at rate λ and dies at rate μ, the extinction probability is 1 when $\\lambda\\le\\mu$ and $(\\mu/\\lambda)^n$ when $\\lambda>\\mu$.",
    "assumptions": "λ,μ>0 and independent exponential clocks. The first formula requires level-independent rates; the second requires independent individuals.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-levy-sums",
    "name": "Sums of independent Lévy processes",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Levy processes",
    "statement": "A sum of independent Lévy processes is a Lévy process. With drift b, Brownian coefficient σ and an independent Poisson process N of rate λ, $X_t=bt+\\sigma W_t+N_t$ has mean $(b+\\lambda)t$ and variance $(\\sigma^2+\\lambda)t$. For any Lévy process with finite variance, mean and variance are proportional to t.",
    "assumptions": "Independent components started at zero with finite second moments for the moment formulas.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-infinite-divisibility",
    "name": "Laws of a Lévy process at a fixed time",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Levy processes",
    "statement": "If X is a Lévy process with $X_0=0$, then for every n, $X_1$ is a sum of n independent identically distributed increments. Its law is therefore infinitely divisible. A bounded nonconstant random variable is never infinitely divisible: if $X_1$ lies in an interval of length L, each of n increments lies in an interval of length $L/n$, so $\\operatorname{Var}(X_1)\\le L^2/(4n)$ for every n.",
    "assumptions": "Stationary independent increments. Normal, Poisson, compound Poisson and gamma laws are infinitely divisible.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-poisson-superposition",
    "name": "Merging and marking Poisson processes",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Poisson processes",
    "statement": "The sum of independent Poisson processes with rates $\\lambda_1,\\ldots,\\lambda_m$ is Poisson with rate $\\lambda=\\sum_i\\lambda_i$. Successive events of the merged process are independently of type i with probability $\\lambda_i/\\lambda$, independently of the event times. The order of types can thus be studied as independent trials.",
    "assumptions": "Independent homogeneous Poisson processes with total positive rate.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-poisson-inspection",
    "name": "Gap around a fixed time in a Poisson process",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Poisson processes",
    "statement": "For a rate-λ Poisson process and fixed t, the time to the next event is Exp(λ), and the time back to the last event, or to 0 if there is none, has mean $(1-e^{-\\lambda t})/\\lambda$; the two are independent. The mean length of the interval covering t is therefore $(2-e^{-\\lambda t})/\\lambda$, which tends to $2/\\lambda$, twice the mean of a typical gap.",
    "assumptions": "Homogeneous process and a fixed inspection time. Longer gaps are more likely to cover a given time.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-inhomogeneous-poisson",
    "name": "Poisson processes with a time-varying rate",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Poisson processes",
    "statement": "An inhomogeneous Poisson process with locally integrable rate $\\lambda(t)\\ge0$ has independent increments, and its count in (s,t] is Poisson with mean $\\int_s^t\\lambda(u)\\,du$. In particular the probability of no event in (s,t] is $\\exp(-\\int_s^t\\lambda(u)\\,du)$.",
    "assumptions": "Deterministic locally integrable rate. Increments are independent but need not be stationary.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-graph-walk-return",
    "name": "Random walk on a graph and return times",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Markov chains",
    "statement": "The simple random walk on a finite connected undirected graph satisfies detailed balance with weights equal to the vertex degrees, so $\\pi_v=\\deg(v)/\\sum_u\\deg(u)$. For any finite irreducible chain, the expected return time to a state v is $1/\\pi_v$.",
    "assumptions": "Finite connected graph, moves to uniformly chosen neighbours. Aperiodicity is not needed for these two statements.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-jump-chain-time-average",
    "name": "Time averages and visit averages",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Continuous-time Markov chains",
    "statement": "For a finite irreducible continuous-time chain with exit rates $q_i>0$, let ν be the stationary law of its jump chain. The long-run fraction of visits to i is $\\nu_i$, while the long-run fraction of time in i is $\\pi_i=(\\nu_i/q_i)/\\sum_j\\nu_j/q_j$. The two laws agree exactly when all exit rates are equal.",
    "assumptions": "Finite state space, irreducibility and positive exit rates.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-brownian-conditional-functionals",
    "name": "Conditional moments of Brownian functionals",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Brownian motion properties",
    "statement": "For $s\\le t$, writing $W_t=W_s+(W_t-W_s)$ with an independent $N(0,t-s)$ increment gives $E[W_t^2\\mid\\mathcal F_s]=W_s^2+(t-s)$ and $E[e^{aW_t}\\mid\\mathcal F_s]=e^{aW_s+a^2(t-s)/2}$. Consequently $W_t^2-t$ and $e^{aW_t-a^2t/2}$ are martingales.",
    "assumptions": "Standard Brownian motion relative to the filtration; real constant a.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-sde-lipschitz-failure",
    "name": "Uniqueness without Lipschitz coefficients",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Existence and uniqueness",
    "statement": "Lipschitz coefficients are sufficient, not necessary, for pathwise uniqueness. For a one-dimensional equation with Lipschitz drift, the Yamada–Watanabe criterion requires only $|\\sigma(x)-\\sigma(y)|\\le h(|x-y|)$ with h increasing, $h(0)=0$ and $\\int_{0+}h(u)^{-2}\\,du=\\infty$; $h(u)=C\\sqrt u$ qualifies. Without noise, a drift that is merely Hölder continuous can give several solutions: $dX=3X^{2/3}\\,dt$ from 0 has solutions 0 and $t^3$.",
    "assumptions": "The diffusion criterion is one-dimensional. Existence and absence of explosion are separate questions.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-feynman-kac-extensions",
    "name": "Feynman–Kac with discounting and running cost",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Feynman-Kac",
    "statement": "For Brownian motion and constant r, $u(t,x)=E[e^{-r(T-t)}g(W_T)+\\int_t^Te^{-r(s-t)}q(W_s)\\,ds\\mid W_t=x]$ satisfies $u_t+\\tfrac12u_{xx}-ru+q=0$ with $u(T,x)=g(x)$. A running cost q becomes a source term. For $g=x^2$, $q=0$ it gives $e^{-r(T-t)}(x^2+T-t)$.",
    "assumptions": "g and q of polynomial growth and regular enough for u to be a classical solution of polynomial growth. Growth restrictions exclude other solutions.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-scale-function",
    "name": "Exit probabilities from the generator",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Infinitesimal generators",
    "statement": "If f is C² with $Lf=0$ on an interval (a,b), then $f(X)$ stopped at the exit time τ is a bounded martingale, so $P_x(X_\\tau=b)=(f(x)-f(a))/(f(b)-f(a))$ whenever τ is almost surely finite and f is strictly monotone. For $dX=\\mu\\,dt+\\sigma\\,dW$ with μ≠0, $f(x)=e^{-2\\mu x/\\sigma^2}$; without drift f(x)=x.",
    "assumptions": "One-dimensional diffusion, a<x<b, almost surely finite exit time, f continuous on the closed interval.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-stationary-density",
    "name": "Zero-flux stationary densities",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Kolmogorov equations",
    "statement": "For $dX=b(X)\\,dt+\\sigma\\,dW$ with constant σ>0, the stationary forward equation $\\tfrac12\\sigma^2p''-(bp)'=0$ integrates to a constant probability flux. If the flux is zero, $p(x)=C\\exp(\\tfrac2{\\sigma^2}\\int_0^xb(y)\\,dy)$, provided this is integrable. Drift −x with σ=1 gives a density proportional to $e^{-x^2}$.",
    "assumptions": "One-dimensional diffusion on the whole line, smooth drift, normalisable density and no flux at infinity.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-backward-equation",
    "name": "Backward equation in the starting point",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Kolmogorov equations",
    "statement": "For a time-homogeneous diffusion with generator L, $v(\\tau,x)=E_x[g(X_\\tau)]$ satisfies $v_\\tau=L_xv$ with $v(0,x)=g(x)$, where L acts on the starting point. In contrast, the transition density as a function of the terminal point satisfies the forward equation with the adjoint operator. In calendar time with fixed horizon T, $u(t,x)=v(T-t,x)$ satisfies $u_t+Lu=0$.",
    "assumptions": "Sufficient smoothness for a classical solution for τ>0. Discontinuous g, such as an indicator, is smoothed for τ>0 by nondegenerate noise.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-equivalent-measure-bracket",
    "name": "Quadratic variation under an equivalent measure",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Girsanov theorem",
    "statement": "Equivalent probability measures have the same null sets and the same limits in probability. Since $[X]_T$ is a limit in probability of sums of squared increments, it is unchanged by an equivalent change of measure. A Girsanov transformation can therefore change the drift of a Brownian-driven process but not its quadratic variation.",
    "assumptions": "X is a continuous semimartingale and the measures are equivalent on the sigma-algebra at time T.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-strict-local-martingale",
    "name": "A strict local martingale bounded in L²",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Local martingales",
    "statement": "For three-dimensional Brownian motion B with $|B_0|=1$, $M_t=1/|B_t|$ is a positive continuous local martingale with $\\sup_tE[M_t^2]<\\infty$, but $E[M_t]=2\\Phi(1/\\sqrt t)-1<1$ for t>0. It is a supermartingale and not a martingale. Uniform integrability at fixed times does not control the stopped values in a localising sequence; $E[\\sup_{s\\le t}|M_s|]<\\infty$ for every t is a sufficient condition for a local martingale to be a martingale.",
    "assumptions": "Three-dimensional Brownian motion started away from the origin, which it almost surely never reaches.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-tanaka",
    "name": "Tanaka’s formula",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Semimartingales",
    "statement": "For standard Brownian motion from 0, $|W_t|=\\int_0^t\\operatorname{sgn}(W_s)\\,dW_s+L_t$, where L is the local time at 0: a continuous increasing process that grows only on $\\{t:W_t=0\\}$. Taking expectations gives $E[L_t]=E|W_t|=\\sqrt{2t/\\pi}$. It replaces the second-derivative term in Itô’s formula, which is not available because |x| is not twice differentiable at 0.",
    "assumptions": "The integral does not depend on the value assigned to sgn(0), since W spends zero Lebesgue time at 0.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-linear-sde-moments",
    "name": "Moment equations for linear SDEs",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Stochastic differential equations",
    "statement": "For $dX=(\\alpha+\\beta X)\\,dt+(\\gamma+\\delta X)\\,dW$ with constants and square-integrable $X_0$, $m_1=E[X]$ satisfies $m_1'=\\alpha+\\beta m_1$. Itô’s formula applied to $X^2$ gives $m_2'=(2\\beta+\\delta^2)m_2+2(\\alpha+\\gamma\\delta)m_1+\\gamma^2$ for $m_2=E[X^2]$. The equations close because the coefficients are affine.",
    "assumptions": "Constant coefficients and square-integrable initial value independent of the noise, so that the stochastic integrals have mean zero.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-switch-fallthrough",
    "name": "C++ switch fallthrough",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "C++ fundamentals",
    "statement": "A C++ switch jumps to the matching case label and then runs statements in order until a break, return or the end of the switch. Later case labels do not stop execution. The attribute [[fallthrough]] documents intentional fallthrough.",
    "assumptions": "C++17 or later for the attribute; default is used only when no case matches.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-signed-unsigned",
    "name": "C++ signed and unsigned conversions",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "C++ fundamentals",
    "statement": "When an int and an unsigned int meet in an arithmetic or comparison operator, the int is converted to unsigned int, modulo $2^N$ for an N-bit type. Thus -1 < 1u is false. The conversion is well defined. std::cmp_less compares the mathematical values instead.",
    "assumptions": "int and unsigned int have the same width; std::cmp_less requires C++20 and the utility header.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-algorithm-contracts",
    "name": "Accumulator types and sort comparators",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "C++ STL and algorithms",
    "statement": "std::accumulate keeps its running total in the type of the initial value, so an int initial value truncates every partial sum of doubles. std::sort requires a comparator that is a strict weak ordering; in particular comp(a, a) must be false. Using <= breaks this precondition and gives undefined behaviour.",
    "assumptions": "C++20 standard library.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-member-order",
    "name": "C++ member initialisation order",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "C++ object-oriented programming and memory",
    "statement": "Non-static data members are initialised in the order of their declarations in the class, whatever order the constructor’s initialiser list uses. Bases are initialised before members, and destruction runs in the reverse order. Reading a member before it is initialised can be undefined behaviour.",
    "assumptions": "Applies to one constructor call for a complete object; virtual bases are initialised first of all.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-polymorphic-deletion",
    "name": "Deleting through a base pointer",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "C++ object-oriented programming and memory",
    "statement": "Deleting a derived object through a pointer to its base is undefined behaviour unless the base destructor is virtual. unique_ptr<Base> with the default deleter performs such a deletion. shared_ptr stores a deleter for the type with which it was created.",
    "assumptions": "The static type is a base class of the dynamic type; C++20 destroying operator delete is not used.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-structured-bindings",
    "name": "C++ structured bindings: copy or reference",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Modern C++",
    "statement": "The declaration auto [a, b] = p copies p into a hidden object and names its elements. The declaration auto& [a, b] = p binds to p itself, so assignments through the names change p.",
    "assumptions": "p is a modifiable pair, tuple or aggregate whose elements are not references.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-lazy-views",
    "name": "Lazy C++20 range views",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Modern C++",
    "statement": "A std::views::transform view holds a view of its source and a callable. Creating it computes nothing. The callable runs when an iterator is dereferenced, using the current source element, and results are not cached, so reading an element twice calls it twice.",
    "assumptions": "The source outlives the view and its iterators remain valid.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-python-loop-else",
    "name": "Python loop else clauses",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Python fundamentals",
    "statement": "The else clause of a Python for or while loop runs if the loop ends without executing break. It also runs when the loop body never executes. A break, return or uncaught exception skips it.",
    "assumptions": "Python 3.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-python-local-scope",
    "name": "Python local scope and UnboundLocalError",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Python fundamentals",
    "statement": "An assignment to a name anywhere in a Python function makes that name local to the whole function body, unless it is declared global or nonlocal. Reading it before assignment raises UnboundLocalError.",
    "assumptions": "Python 3 function scope; class bodies follow different rules.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-python-dict-keys",
    "name": "Python dictionary key equality",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Python data structures",
    "statement": "A Python dictionary finds a key by hash and equality. Since 1, 1.0 and True are equal and have equal hashes, they share one entry. Assigning to an existing key replaces the value and keeps the original key object.",
    "assumptions": "Python 3 numeric types.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-python-repetition",
    "name": "Python sequence repetition and aliases",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Python data structures",
    "statement": "Multiplying a Python list by n repeats references to the same elements. For mutable elements, a change through one position is visible through the others, while assigning to a position replaces only that reference. [[0] * m for _ in range(n)] creates n separate rows.",
    "assumptions": "Python 3 built-in lists.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-numpy-products",
    "name": "NumPy elementwise and matrix products",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "NumPy and scientific Python",
    "statement": "For NumPy arrays, * multiplies elementwise with broadcasting, and @ is the matrix product. A one-dimensional operand of @ acts as a row vector on the left and a column vector on the right, and the added dimension is removed from the result.",
    "assumptions": "ndarray operands of at most two dimensions; np.matrix is not used.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-numpy-integer-dtypes",
    "name": "NumPy fixed-width integer results",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "NumPy and scientific Python",
    "statement": "Adding two NumPy arrays of the same integer dtype keeps that dtype, so uint8 results are reduced modulo 256. The default sum and prod reductions accumulate small integer types in the platform’s default signed or unsigned integer type.",
    "assumptions": "ndarray operands; an explicit dtype argument changes the accumulator.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-divide-conquer",
    "name": "Divide-and-conquer recurrences",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Algorithms and complexity",
    "statement": "For $T(n)=aT(n/b)+n^d$ with a≥1, b>1 and d≥0, depth j costs $n^d(a/b^d)^j$. Thus $T(n)=\\Theta(n^d)$ if $a<b^d$, $\\Theta(n^d\\log n)$ if $a=b^d$, and $\\Theta(n^{\\log_ba})$ if $a>b^d$.",
    "assumptions": "n is a power of b and T(1) is a positive constant.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-dijkstra-condition",
    "name": "Dijkstra’s algorithm and negative edges",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Algorithms and complexity",
    "statement": "Dijkstra’s algorithm finalises the unvisited vertex with the least tentative distance. This is correct when all edge weights are nonnegative, because any later route is at least as long. A negative edge can make a finalised distance too large. Bellman–Ford handles negative edges when no negative cycle is reachable.",
    "assumptions": "Finite directed graph; each vertex is finalised once.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-unsigned-loop",
    "name": "Counting down with unsigned indices",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Debugging and code analysis",
    "statement": "An unsigned index is never negative, so i >= 0 is always true, and decrementing zero wraps to the largest value. A safe C++ countdown is for (std::size_t i = n; i-- > 0;), which visits n-1 to 0 and does nothing when n is 0.",
    "assumptions": "C++ unsigned arithmetic is modular; out-of-range vector operator[] access is undefined behaviour.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-list-mutation-loop",
    "name": "Changing a Python list during iteration",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Debugging and code analysis",
    "statement": "A Python for loop over a list uses an advancing index. Removing the current element shifts later elements left, so the next one is skipped. Iterate over a copy or build a filtered list. Dictionaries and sets instead raise RuntimeError when iteration continues after a change of size.",
    "assumptions": "Python 3 built-in containers.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-finite-difference-error",
    "name": "Step size for a forward difference",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Numerical and quantitative programming",
    "statement": "If $|f''|\\le M$ and each computed value of f has absolute error at most δ, a forward difference with step h has error at most $Mh/2+2\\delta/h$. The bound is smallest at $h=2\\sqrt{\\delta/M}$, where it equals $2\\sqrt{\\delta M}$. Decreasing h further increases the error bound.",
    "assumptions": "δ, M, h>0; other rounding is ignored; f is twice differentiable between x and x+h.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "prog-cancellation-identities",
    "name": "Avoiding cancellation with identities",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Numerical and quantitative programming",
    "statement": "Subtracting nearly equal floating-point numbers can remove most correct digits. Rewriting the formula avoids this: $1-\\cos x=2\\sin^2(x/2)$, $\\sqrt{x+1}-\\sqrt x=1/(\\sqrt{x+1}+\\sqrt x)$, and expm1 and log1p handle $e^x-1$ and $\\log(1+x)$ near zero.",
    "assumptions": "IEEE-754 arithmetic; x>0 in the square-root identity.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-prediction-error",
    "name": "Prediction error with irreducible noise",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Machine learning foundations",
    "statement": "At a fixed input, if $Y=f(x)+\\varepsilon$ with centred noise of variance σ² independent of the training data, then $E[(Y-\\hat f(x))^2]=(E[\\hat f(x)]-f(x))^2+\\operatorname{Var}(\\hat f(x))+\\sigma^2$. The three terms are squared bias, variance and irreducible noise.",
    "assumptions": "Squared loss, finite second moments; expectation over training sets and the new outcome.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-nested-cv",
    "name": "Nested cross-validation",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Machine learning foundations",
    "statement": "The inner loop of nested cross-validation selects a setting using only the outer training set, and the outer loop evaluates the complete selection procedure. With K outer folds, J inner folds, m settings and one refit for each outer fold, it needs K(mJ+1) fits.",
    "assumptions": "Grid search over m settings; a final refit on all data is not included.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-separable-logistic",
    "name": "Logistic regression on separable data",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Supervised learning",
    "statement": "If a hyperplane separates the classes strictly, the unregularised logistic loss has infimum 0 but no finite minimiser: scaling a separating weight vector up always reduces the loss. Adding a positive squared penalty on the weights restores a unique finite weight vector.",
    "assumptions": "Binary labels, both classes present; with an intercept, the penalty may omit the intercept.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-gini-gain",
    "name": "Gini impurity decrease of a split",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Supervised learning",
    "statement": "For a binary node with positive fraction p, Gini impurity is $2p(1-p)=1-p^2-(1-p)^2$. The gain of a split is the parent impurity minus the average child impurity weighted by the number of examples. It is never negative.",
    "assumptions": "Unweighted examples; nonempty children.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-pca-explained-variance",
    "name": "Variance retained by principal components",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Unsupervised learning",
    "statement": "The total variance of centred data is the trace of the covariance matrix, which is the sum of its eigenvalues. The first k principal components retain the sum of the k largest eigenvalues divided by the trace.",
    "assumptions": "Covariance PCA with positive total variance. Eigenvalues are proportional to squared singular values of the centred data matrix.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-gaussian-mixture-em",
    "name": "EM responsibilities in a Gaussian mixture",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Unsupervised learning",
    "statement": "In the E-step, component k receives responsibility $r_k(x)=\\frac{\\pi_kN(x;\\mu_k,\\Sigma_k)}{\\sum_j\\pi_jN(x;\\mu_j,\\Sigma_j)}$, its posterior probability. The M-step computes weights, means and covariances weighted by responsibilities. An EM iteration does not decrease the likelihood.",
    "assumptions": "Current parameters are held fixed in the E-step; covariances are nonsingular.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-gradient-clipping",
    "name": "Gradient clipping by norm",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Optimisation and training",
    "statement": "Clipping a gradient g at norm c>0 returns $g\\min(1,c/\\|g\\|)$ for g≠0. It limits the length and keeps the direction. Clipping each coordinate separately can change the direction.",
    "assumptions": "Euclidean norm over all parameters treated as one vector.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-soft-threshold",
    "name": "Soft thresholding for an L1 penalty",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Optimisation and training",
    "statement": "For $g(w)+\\lambda\\|w\\|_1$ with g differentiable, a proximal-gradient step computes $v=w-\\eta\\nabla g(w)$ and then $\\operatorname{sign}(v_i)\\max(|v_i|-\\eta\\lambda,0)$ for each coordinate. Coordinates with $|v_i|\\le\\eta\\lambda$ become exactly zero.",
    "assumptions": "η, λ>0. Convergence needs further conditions, such as convex smooth g and a suitable step size.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-attention-scaling",
    "name": "Scaled dot-product attention scores",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Neural networks and deep learning",
    "statement": "If the components of q and k in $\\mathbb R^d$ are independent with mean 0 and variance 1, then $q\\cdot k$ has mean 0 and variance d. Dividing by $\\sqrt d$ gives unit variance and helps to keep the softmax away from saturation.",
    "assumptions": "An idealised model of the inputs; trained queries and keys need not satisfy it.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-hidden-unit-symmetry",
    "name": "Symmetry of identical hidden units",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Neural networks and deep learning",
    "statement": "Hidden units in one layer with equal incoming and outgoing parameters receive equal gradients, so deterministic gradient training keeps them equal. Random initialisation of the weights breaks this symmetry.",
    "assumptions": "Same activation function and learning rate; no random or unit-specific operation such as dropout.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-n-step-return",
    "name": "n-step bootstrap targets",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Reinforcement learning",
    "statement": "The n-step target from time t is $\\sum_{i=1}^n\\gamma^{i-1}R_{t+i}+\\gamma^nV(S_{t+n})$. TD(0) is the case n=1. If the episode ends within n steps, the sum stops there and the bootstrap term is zero.",
    "assumptions": "On-policy rewards; V is the current value estimate; 0≤γ≤1.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-value-iteration-contraction",
    "name": "Convergence rate of value iteration",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Reinforcement learning",
    "statement": "In a finite Markov decision process with 0≤γ<1, the Bellman optimality operator satisfies $\\|TV-TU\\|_\\infty\\le\\gamma\\|V-U\\|_\\infty$. It has a unique fixed point V*, and value iteration satisfies $\\|V_k-V^*\\|_\\infty\\le\\gamma^k\\|V_0-V^*\\|_\\infty$.",
    "assumptions": "Finite states and actions with bounded rewards; exact expectations and maximisation.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-kl-directions",
    "name": "Forward and reverse KL fits",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Probabilistic and Bayesian machine learning",
    "statement": "Over Gaussians q, $\\mathrm{KL}(p\\|q)$ is minimised by matching the mean and covariance of p. Minimising $\\mathrm{KL}(q\\|p)$ heavily penalises mass where p is small, so for well-separated modes it tends to concentrate on one. If $p\\ge\\alpha q$ then $\\mathrm{KL}(q\\|p)\\le-\\log\\alpha$.",
    "assumptions": "p has a density with finite second moments and nonsingular covariance; the concentration statement is a tendency, not a theorem for every p.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-bayes-factor",
    "name": "Marginal likelihood and Bayes factors",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Probabilistic and Bayesian machine learning",
    "statement": "The evidence of a model is $p(D\\mid M)=\\int p(D\\mid\\theta,M)p(\\theta\\mid M)\\,d\\theta$. The Bayes factor of M₁ against M₀ is the ratio of their evidences and multiplies the prior odds to give the posterior odds. It averages over the prior rather than maximising the likelihood.",
    "assumptions": "Proper priors and the same data under both models.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-bptt",
    "name": "Backpropagation through time",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Time series and sequential machine learning",
    "statement": "A recurrent model uses the same weights at every step, so the derivative with respect to a weight is the sum of the contributions from all steps. For $h_t=wh_{t-1}$, $h_T=w^Th_0$, the state derivative is $w^T$ and the weight derivative is $Tw^{T-1}h_0$. Long products of this kind can vanish or explode.",
    "assumptions": "Scalar linear recurrence for the formula; h₀ does not depend on w.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-kalman-scalar",
    "name": "Scalar Kalman filter",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Time series and sequential machine learning",
    "statement": "For $X_t=X_{t-1}+\\eta_t$ and $Y_t=X_t+\\varepsilon_t$ with noise variances Q and R, a filtered law N(m,P) is predicted as N(m,P+Q). With $P^-=P+Q$ and $K=P^-/(P^-+R)$, the update after observing y is $N(m+K(y-m),(1-K)P^-)$.",
    "assumptions": "Independent Gaussian noises, independent of the initial Gaussian state; R>0.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-brier-score",
    "name": "Brier score and calibration",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Evaluation and generalisation",
    "statement": "For an event of probability p, the forecast f has expected Brier score $(f-p)^2+p(1-p)$. The first term is miscalibration and the second is unavoidable outcome variance. The score is strictly proper: its expectation is smallest only at f=p.",
    "assumptions": "Binary outcome coded 0 or 1; lower scores are better.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-precision-prevalence",
    "name": "Precision and class prevalence",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Evaluation and generalisation",
    "statement": "With true-positive rate t, false-positive rate u and prevalence π, precision is $t\\pi/(t\\pi+u(1-\\pi))$. If t and u stay fixed, precision falls as positives become rarer, while the ROC curve does not change.",
    "assumptions": "Fixed threshold, unchanged class-conditional score distributions and at least one predicted positive in expectation.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-target-encoding",
    "name": "Leakage in target encoding",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Applied machine learning and implementation",
    "statement": "Encoding a category by its mean target uses labels. If a row’s own label enters its encoding, the feature leaks the target, most strongly for rare categories. Computing encodings out of fold, with shrinkage towards the overall mean, reduces this.",
    "assumptions": "Supervised learning on tabular data; the same rule applies inside every validation fold.",
    "tags": [
      "stage-3b"
    ]
  },
  {
    "id": "result-cost-threshold",
    "name": "Cost-sensitive decision threshold",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Applied machine learning and implementation",
    "statement": "If a false positive costs $c_{FP}$, a false negative costs $c_{FN}$ and correct decisions cost nothing, predicting positive minimises expected cost when $p\\ge c_{FP}/(c_{FP}+c_{FN})$. Equal costs give the threshold 0.5.",
    "assumptions": "p is a calibrated conditional probability; both costs are positive.",
    "tags": [
      "stage-3b"
    ]
  }
] satisfies KnowledgeObject[];
