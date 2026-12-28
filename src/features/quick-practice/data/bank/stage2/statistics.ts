import type { MultipleChoiceQuestion } from '../../schema';

// Stage 2: independently reviewed additions; original bank files remain intact.
export default [
  {
    "id": "s2-stat-uniform-max-rate",
    "category": "Statistics",
    "subcategory": "Estimation",
    "difficulty": "hard",
    "questionType": "implication",
    "prompt": "Let $X_i$ be i.i.d. uniform on $(0,\\theta)$ with $\\theta>0$, and let $M_n=\\max_iX_i$. What is the limiting law of $n(\\theta-M_n)/\\theta$?",
    "answers": [
      "A point mass at zero.",
      "$\\operatorname{Exp}(1)$",
      "$N(0,1)$",
      "$\\chi^2_1$"
    ],
    "correctAnswer": 1,
    "explanation": "For fixed $z\\ge0$ and $n>z$, $P(n(\\theta-M_n)/\\theta>z)=P(M_n<\\theta(1-z/n))=(1-z/n)^n\\to e^{-z}$. For $z<0$ the variable is nonnegative. This is an exponential limit at rate $n$, not a regular root-$n$ normal MLE limit: the support depends on $\\theta$.",
    "objectiveIds": [
      "lo-statistics-estimation",
      "lo-statistics-asymptotic-statistics"
    ],
    "knowledgeIds": [
      "def-maximum-likelihood",
      "thm-continuous-mapping"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Compute the CDF of the maximum from independence.",
      "Express the scaled-error survival event as a bound on every observation."
    ]
  },
  {
    "id": "s2-stat-cramer-rao-transformed",
    "category": "Statistics",
    "subcategory": "Estimation",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For an i.i.d. sample of size $36$ from $N(\\mu,9)$, a statistic $T$ is unbiased for $\\mu^2$ at every real $\\mu$ and has finite variance. Assume the usual regularity conditions for differentiating under the integral sign. At $\\mu=2$, what Cramér–Rao lower bound follows for $\\operatorname{Var}(T)$?",
    "answers": [
      "$1$",
      "$16$",
      "$4$",
      "$1/4$"
    ],
    "correctAnswer": 2,
    "explanation": "The sample information for $\\mu$ is $36/9=4$. For $g(\\mu)=\\mu^2$ the bound is $[g'(\\mu)]^2/I_n=(2\\mu)^2/4$, giving $4$ at $\\mu=2$. The bound need not be attained; unbiasedness for $\\mu^2$ does not turn it into the mean-estimation bound $1/I_n$.",
    "objectiveIds": [
      "lo-statistics-estimation",
      "lo-statistical-information"
    ],
    "knowledgeIds": [
      "thm-cramer-rao",
      "def-likelihood-score"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Use information for the whole sample and the derivative of the estimand."
    ]
  },
  {
    "id": "s2-stat-oracle-shrinkage",
    "category": "Statistics",
    "subcategory": "Bias, variance and MSE",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "At a fixed parameter value $\\theta=2$, an unbiased estimator $Z$ of $\\theta$ has variance $1$. Among estimators $aZ$, where $a$ is a real constant, which value of $a$ minimises the mean squared error at this $\\theta$?",
    "answers": [
      "$1$",
      "$1/2$",
      "$2/5$",
      "$4/5$"
    ],
    "correctAnswer": 3,
    "explanation": "$\\operatorname{MSE}(aZ)=a^2+4(a-1)^2=5a^2-8a+4$. Its derivative vanishes at $a=4/5$ and its second derivative is positive. This is a pointwise oracle calculation, not a rule usable without knowing $\\theta$; unbiasedness is not a requirement here.",
    "objectiveIds": [
      "lo-statistics-bias-variance-and-mse"
    ],
    "knowledgeIds": [
      "result-bias-variance"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Write both the variance and squared bias as functions of $a$."
    ]
  },
  {
    "id": "s2-stat-sample-variance-bias",
    "category": "Statistics",
    "subcategory": "Bias, variance and MSE",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $X_1,\\ldots,X_n$ be $n\\ge2$ i.i.d. real observations with finite variance $\\sigma^2>0$, and define $V_n=n^{-1}\\sum_{i=1}^n(X_i-\\bar X)^2$. What is the bias of $V_n$ as an estimator of $\\sigma^2$?",
    "answers": [
      "$-\\sigma^2/n$",
      "$0$",
      "$\\sigma^2/n$",
      "$-\\sigma^2/(n-1)$"
    ],
    "correctAnswer": 0,
    "explanation": "Using $\\sum_i(X_i-\\bar X)^2=\\sum_i(X_i-\\mu)^2-n(\\bar X-\\mu)^2$, the left-hand side has expectation $n\\sigma^2-\\sigma^2=(n-1)\\sigma^2$. Division by $n$ gives $E[V_n]=(1-1/n)\\sigma^2$, hence bias $-\\sigma^2/n$. Normality is not needed for this expectation identity.",
    "objectiveIds": [
      "lo-statistics-bias-variance-and-mse"
    ],
    "knowledgeIds": [
      "result-sample-variance"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Expand around the true mean before taking expectations."
    ]
  },
  {
    "id": "s2-stat-normal-constrained-mle",
    "category": "Statistics",
    "subcategory": "Maximum likelihood",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "Two independent observations, $2$ and $3$, come from $N(\\mu,1)$ with $\\mu$ constrained to $[0,1]$. What is the maximum likelihood estimate of $\\mu$?",
    "answers": [
      "$1.25$",
      "$1$",
      "$2.5$",
      "$0$"
    ],
    "correctAnswer": 1,
    "explanation": "Maximising the likelihood minimises $(2-\\mu)^2+(3-\\mu)^2$. Its unconstrained minimiser is $2.5$; on $[0,1]$ the loss decreases up to the right boundary, so the constrained estimate is $1$. A score root outside the parameter space is not an admissible MLE.",
    "objectiveIds": [
      "lo-statistics-maximum-likelihood"
    ],
    "knowledgeIds": [
      "def-maximum-likelihood"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Find the unconstrained minimiser, then inspect the feasible interval."
    ]
  },
  {
    "id": "s2-stat-multinomial-boundary",
    "category": "Statistics",
    "subcategory": "Maximum likelihood",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A multinomial sample has counts $(3,1,0)$ in three categories, with $p_j\\ge0$ and $\\sum_jp_j=1$. Which vector maximises the likelihood?",
    "answers": [
      "$(1/2,1/4,1/4)$",
      "$(2/3,1/3,0)$",
      "$(3/4,1/4,0)$",
      "$(1/3,1/3,1/3)$"
    ],
    "correctAnswer": 2,
    "explanation": "The parameter-dependent likelihood is $p_1^3p_2$. Positive mass on the unobserved category leaves less for the observed categories and reduces the maximum, so $p_3=0$. Maximising $3\\log(p_1)+\\log(1-p_1)$ gives $p_1=3/4$. A zero count permits a boundary estimate; adding pseudocounts would be a different procedure.",
    "objectiveIds": [
      "lo-statistics-maximum-likelihood"
    ],
    "knowledgeIds": [
      "def-maximum-likelihood"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "First decide whether assigning mass to the zero-count category can help."
    ]
  },
  {
    "id": "s2-stat-bernoulli-logit-information",
    "category": "Statistics",
    "subcategory": "Maximum likelihood",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For one Bernoulli observation $X$, write $p=1/(1+e^{-\\theta})$ where $\\theta$ is real. What is the Fisher information for $\\theta$?",
    "answers": [
      "$1/[p(1-p)]$",
      "$p^2$",
      "$1$",
      "$p(1-p)$"
    ],
    "correctAnswer": 3,
    "explanation": "The log-likelihood is $X\\theta-\\log(1+e^\\theta)$, with score $X-p$. Its variance, which equals its second moment, is $p(1-p)$, since $E[X-p]=0$. Information for $p$ itself is $1/[p(1-p)]$; parametrisation changes the information.",
    "objectiveIds": [
      "lo-statistics-maximum-likelihood",
      "lo-statistical-information"
    ],
    "knowledgeIds": [
      "def-likelihood-score",
      "ml-cross-entropy"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Differentiate with respect to the logit, not directly with respect to $p$."
    ]
  },
  {
    "id": "s2-stat-poisson-conditional",
    "category": "Statistics",
    "subcategory": "Sufficiency",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $X_1,X_2,X_3$ be independent $\\operatorname{Poisson}(\\lambda)$ observations with $\\lambda>0$, and let $T=X_1+X_2+X_3$. What is $P(X_1=0\\mid T=2)$, and does it depend on $\\lambda$?",
    "answers": [
      "$4/9$, independent of $\\lambda$.",
      "$e^{-\\lambda}$, dependent on $\\lambda$.",
      "$1/3$, independent of $\\lambda$.",
      "$1/2$, dependent on $\\lambda$."
    ],
    "correctAnswer": 0,
    "explanation": "Given the total, $X_1$ is $\\operatorname{Binomial}(2,1/3)$, so the probability is $(2/3)^2=4/9$. The common rate cancels from the joint mass divided by the total mass. $T$ is sufficient by likelihood factorisation; the observations can also be viewed as unit-interval Poisson increments.",
    "objectiveIds": [
      "lo-statistics-sufficiency"
    ],
    "knowledgeIds": [
      "def-sufficiency",
      "result-poisson-sums",
      "result-conditional-poisson"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Compare the joint mass with the mass of the sum."
    ]
  },
  {
    "id": "s2-stat-normal-two-statistics",
    "category": "Statistics",
    "subcategory": "Sufficiency",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $X_1,\\ldots,X_n$ be $n\\ge2$ i.i.d. $N(\\mu,\\sigma^2)$ observations, where both $\\mu$ and $\\sigma^2>0$ are unknown. Which statistic is sufficient for $(\\mu,\\sigma^2)$?",
    "answers": [
      "$\\sum_i1_{\\{X_i>0\\}}$ alone.",
      "$\\left(\\sum_iX_i,\\sum_iX_i^2\\right)$",
      "$\\bar X$ alone.",
      "$X_1$ alone."
    ],
    "correctAnswer": 1,
    "explanation": "The exponent expands as $-\\left(\\sum_i x_i^2-2\\mu\\sum_i x_i+n\\mu^2\\right)/(2\\sigma^2)$; all data dependence involving parameters passes through the two displayed sums. A mean alone loses residual variation needed for the unknown variance. Factorisation works without making the observations deterministic functions of the statistic.",
    "objectiveIds": [
      "lo-statistics-sufficiency"
    ],
    "knowledgeIds": [
      "def-sufficiency"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Expand the quadratic in the joint normal density."
    ]
  },
  {
    "id": "s2-stat-known-variance-interval",
    "category": "Statistics",
    "subcategory": "Confidence intervals",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "An i.i.d. normal sample of size $n=25$ has observed mean $3$, and the population standard deviation is known to be $10$. Using $1.96$ as the standard normal $97.5\\%$ quantile, what is the two-sided $95\\%$ confidence interval for the population mean, to two decimal places?",
    "answers": [
      "$[-16.60,22.60]$",
      "$[2.216,3.784]$",
      "$[-0.92,6.92]$",
      "$[1.04,4.96]$"
    ],
    "correctAnswer": 2,
    "explanation": "The exact normal pivot uses standard error $10/\\sqrt{25}=2$. The margin is $1.96\\times2=3.92$, giving $[-0.92,6.92]$, up to rounding of the critical value. Using the population deviation instead of the standard error makes the interval too wide; a Student pivot is unnecessary with known variance.",
    "objectiveIds": [
      "lo-statistics-confidence-intervals"
    ],
    "knowledgeIds": [
      "def-confidence-interval",
      "result-normal-mean-pivot"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Convert population standard deviation into a standard error."
    ]
  },
  {
    "id": "s2-stat-exponential-lower-bound",
    "category": "Statistics",
    "subcategory": "Confidence intervals",
    "difficulty": "hard",
    "questionType": "implication",
    "prompt": "Let $X_1,\\ldots,X_n$ be $n\\ge2$ i.i.d. exponential observations with unknown rate $\\lambda>0$, and let $M=\\min_iX_i$. Which $L(M)$ makes $[L(M),\\infty)$ an exact $95\\%$ confidence interval for $\\lambda$?",
    "answers": [
      "$-\\log(0.05)/(nM)$",
      "$-\\log(0.95)/M$",
      "$-n\\log(0.95)/M$",
      "$-\\log(0.95)/(nM)$"
    ],
    "correctAnswer": 3,
    "explanation": "$P(M>m)=e^{-n\\lambda m}$, so $n\\lambda M$ is $\\operatorname{Exp}(1)$. The event $\\lambda\\ge c/(nM)$ is $n\\lambda M\\ge c$, with probability $e^{-c}$. Setting this to $0.95$ gives $c=-\\log(0.95)$. Using $-\\log(0.05)$ gives only $5\\%$ coverage for this lower interval; reversing the bound changes the event.",
    "objectiveIds": [
      "lo-statistics-confidence-intervals"
    ],
    "knowledgeIds": [
      "result-exponential-minimum",
      "thm-test-confidence-duality"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Find the survival law of the minimum.",
      "Translate coverage of a lower bound into a survival event for a parameter-free pivot."
    ]
  },
  {
    "id": "s2-stat-binomial-errors",
    "category": "Statistics",
    "subcategory": "Hypothesis testing",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "To test $H_0:p=1/2$ against $H_1:p>1/2$, three independent Bernoulli$(p)$ trials are observed and $H_0$ is rejected only if all three succeed. What are the Type I error probability and, at $p=4/5$, the Type II error probability?",
    "answers": [
      "$1/8$ and $61/125$",
      "$1/8$ and $64/125$",
      "$1/2$ and $1/5$",
      "$7/8$ and $61/125$"
    ],
    "correctAnswer": 0,
    "explanation": "Under the null, rejection has probability $(1/2)^3=1/8$. At the stated alternative, the power is $(4/5)^3=64/125$, so Type II error is $1-64/125=61/125$. Power is not Type II error, and its probability uses the alternative law.",
    "objectiveIds": [
      "lo-statistics-hypothesis-testing"
    ],
    "knowledgeIds": [
      "def-test-power"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Evaluate rejection under the null and non-rejection under the alternative separately."
    ]
  },
  {
    "id": "s2-stat-discrete-p-value",
    "category": "Statistics",
    "subcategory": "Hypothesis testing",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Four independent Bernoulli$(p)$ trials produce three successes. For testing $H_0:p=1/2$ against the one-sided alternative $p>1/2$, what is the exact nonrandomised upper-tail $p$-value?",
    "answers": [
      "$11/16$",
      "$5/16$",
      "$1/4$",
      "$1/16$"
    ],
    "correctAnswer": 1,
    "explanation": "It is $P_0(S\\ge3)=\\binom{4}{3}/16+\\binom{4}{4}/16=5/16$. The observed point probability $1/4$ omits the more extreme all-success outcome. A discrete $p$-value need not be uniformly distributed under the null.",
    "objectiveIds": [
      "lo-statistics-hypothesis-testing"
    ],
    "knowledgeIds": [
      "def-valid-p-value",
      "def-test-power"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Sum probabilities of the observed result and every more extreme result."
    ]
  },
  {
    "id": "s2-stat-randomised-size",
    "category": "Statistics",
    "subcategory": "Hypothesis testing",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $S$ be the number of successes in two independent Bernoulli$(p)$ trials. A test of $H_0:p=1/2$ rejects if $S=2$, never rejects if $S=0$, and rejects with probability $r$ if $S=1$. Which value of $r$ gives exact size $1/2$?",
    "answers": [
      "$3/4$",
      "$1$",
      "$1/2$",
      "$1/4$"
    ],
    "correctAnswer": 2,
    "explanation": "The null masses are $1/4$, $1/2$ and $1/4$. The rejection probability is $1/4+r/2$. Equating it to $1/2$ gives $r=1/2$. Randomisation is conditional on a boundary outcome, rather than adding $r$ directly to the overall size.",
    "objectiveIds": [
      "lo-statistics-hypothesis-testing"
    ],
    "knowledgeIds": [
      "def-test-power",
      "thm-neyman-pearson"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Average the rejection probability over the null count distribution."
    ]
  },
  {
    "id": "s2-stat-ols-line-fit",
    "category": "Statistics",
    "subcategory": "Regression",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "The line $y_i=\\alpha+\\beta x_i+\\varepsilon_i$ is fitted by ordinary least squares to the data $x=(0,1,2)$ and $y=(1,2,2)$. What is $(\\hat\\alpha,\\hat\\beta)$?",
    "answers": [
      "$(1,1/2)$",
      "$(5/3,1)$",
      "$(1/2,7/6)$",
      "$(7/6,1/2)$"
    ],
    "correctAnswer": 3,
    "explanation": "The means are $\\bar{x}=1$ and $\\bar{y}=5/3$. The centred cross-product sum is $1$ and the centred sum of squares of $x$ is $2$, so $\\hat{\\beta}=1/2$. Then $\\hat{\\alpha}=\\bar{y}-\\hat{\\beta}\\bar{x}=7/6$. Minimisation is deterministic here and requires no error-distribution assumption.",
    "objectiveIds": [
      "lo-statistics-regression"
    ],
    "knowledgeIds": [
      "def-ordinary-least-squares"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Centre both coordinates for the slope, then recover the intercept."
    ]
  },
  {
    "id": "s2-stat-heteroskedastic-variance",
    "category": "Statistics",
    "subcategory": "Regression",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In the no-intercept model $Y_i=\\beta x_i+\\varepsilon_i$ with $x=(1,2)$, the errors are independent with mean zero and variances $(1,9)$. What is the variance of the ordinary least-squares slope estimator?",
    "answers": [
      "$37/25$",
      "$1/5$",
      "$10/25$",
      "$9/5$"
    ],
    "correctAnswer": 0,
    "explanation": "$\\hat{\\beta}=(Y_1+2Y_2)/5$. Its random part is $(\\varepsilon_1+2\\varepsilon_2)/5$, with variance $(1+4\\times9)/25=37/25$. OLS remains unbiased, but a homoskedastic formula $\\sigma^2/\\sum_i x_i^2$ is not valid with these unequal variances.",
    "objectiveIds": [
      "lo-statistics-regression"
    ],
    "knowledgeIds": [
      "def-ordinary-least-squares",
      "thm-gauss-markov",
      "result-bias-variance"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Write the slope as a linear combination of the two observations."
    ]
  },
  {
    "id": "s2-stat-omitted-variable-bias",
    "category": "Statistics",
    "subcategory": "Regression",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Mean-zero variables satisfy $Y=\\beta X+\\gamma Z+\\varepsilon$, with finite second moments, $\\operatorname{Var}(X)>0$ and $\\operatorname{Cov}(X,\\varepsilon)=0$. What is the population slope when $Y$ is regressed on $X$ alone?",
    "answers": [
      "$\\beta-\\gamma\\operatorname{Var}(Z)/\\operatorname{Var}(X)$",
      "$\\beta+\\gamma\\operatorname{Cov}(X,Z)/\\operatorname{Var}(X)$",
      "$\\beta$ regardless of $Z$.",
      "$\\beta+\\gamma$"
    ],
    "correctAnswer": 1,
    "explanation": "The population least-squares slope is $\\operatorname{Cov}(X,Y)/\\operatorname{Var}(X)$. Expanding covariance gives $\\beta\\operatorname{Var}(X)+\\gamma\\operatorname{Cov}(X,Z)$, because the error cross term is zero. An omitted variable affects the slope only through its effect and its association with $X$; centring alone does not eliminate that term.",
    "objectiveIds": [
      "lo-statistics-regression"
    ],
    "knowledgeIds": [
      "def-ordinary-least-squares",
      "result-linear-regression"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Use the covariance-to-variance formula for a centred population regression."
    ]
  },
  {
    "id": "s2-stat-gamma-poisson-predictive",
    "category": "Statistics",
    "subcategory": "Bayesian inference",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A Poisson rate $\\lambda$ has a $\\operatorname{Gamma}(2,1)$ prior, parametrised by shape and rate. Given $\\lambda$, two unit-exposure counts are independent $\\operatorname{Poisson}(\\lambda)$ variables, and their observed sum is $3$. What is the posterior predictive probability that a further unit-exposure count is zero?",
    "answers": [
      "$(1/2)^5$",
      "$(3/4)^2$",
      "$(3/4)^5$",
      "$e^{-5/3}$"
    ],
    "correctAnswer": 2,
    "explanation": "The likelihood contributes $\\lambda^3e^{-2\\lambda}$, giving a $\\operatorname{Gamma}(5,3)$ posterior. The conditional zero-count probability is $e^{-\\lambda}$; averaging against this posterior gives $(3/(3+1))^5$. Substituting the posterior mean inside an exponential is not the predictive mixture.",
    "objectiveIds": [
      "lo-statistics-bayesian-inference"
    ],
    "knowledgeIds": [
      "result-conjugate-updates"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Update both shape and rate, then integrate the zero-count probability."
    ]
  },
  {
    "id": "s2-stat-normal-normal-update",
    "category": "Statistics",
    "subcategory": "Bayesian inference",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $\\theta\\sim N(0,1)$ and $Y\\mid\\theta\\sim N(\\theta,4)$, where the second argument of $N$ is the variance. After observing $Y=3$, what are the posterior mean and variance?",
    "answers": [
      "$(3/2,5)$",
      "$(3/5,1/5)$",
      "$(12/5,4/5)$",
      "$(3/5,4/5)$"
    ],
    "correctAnswer": 3,
    "explanation": "Prior precision is $1$ and observation precision is $1/4$, giving posterior variance $1/(1+1/4)=4/5$. The mean is $(0+3/4)/(5/4)=3/5$. Precision weights are inverse variances; averaging the two variances is not a Bayesian update.",
    "objectiveIds": [
      "lo-statistics-bayesian-inference"
    ],
    "knowledgeIds": [
      "result-conjugate-updates"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Add precisions, then form a precision-weighted mean."
    ]
  },
  {
    "id": "s2-stat-dependent-predictive-trials",
    "category": "Statistics",
    "subcategory": "Bayesian inference",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "The success probability $p$ of a Bernoulli trial has a uniform $\\operatorname{Beta}(1,1)$ prior. Two observed trials both succeed. Given $p$, all trials are independent. What is the posterior predictive probability that two further trials both succeed?",
    "answers": [
      "$3/5$",
      "$9/16$",
      "$3/4$",
      "$1/2$"
    ],
    "correctAnswer": 0,
    "explanation": "The posterior is $\\operatorname{Beta}(3,1)$, and the joint predictive probability is $E[p^2\\mid\\text{data}]=3\\times4/(4\\times5)=3/5$. Multiplying the two marginal predictive success probabilities gives $(3/4)^2=9/16$, which ignores dependence induced by the shared uncertain $p$.",
    "objectiveIds": [
      "lo-statistics-bayesian-inference"
    ],
    "knowledgeIds": [
      "result-conjugate-updates"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Average the conditional joint probability $p^2$, not the square of an average."
    ]
  },
  {
    "id": "s2-stat-log-mean-delta",
    "category": "Statistics",
    "subcategory": "Asymptotic statistics",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $X_1,X_2,\\ldots$ be i.i.d. exponential variables with mean $\\mu>0$, and let $\\bar X_n$ be the sample mean. What is the limiting law of $\\sqrt n(\\log\\bar X_n-\\log\\mu)$?",
    "answers": [
      "$\\operatorname{Exp}(1)$",
      "$N(0,1)$",
      "$N(0,\\mu^2)$",
      "$N(0,1/\\mu^2)$"
    ],
    "correctAnswer": 1,
    "explanation": "Exponential observations have variance $\\mu^2$. The sample-mean CLT has limiting variance $\\mu^2$; the derivative of the logarithm at $\\mu$ is $1/\\mu$. The delta variance is $(1/\\mu)^2\\mu^2=1$. Each sample mean is positive almost surely, so the logarithm is defined.",
    "objectiveIds": [
      "lo-statistics-asymptotic-statistics"
    ],
    "knowledgeIds": [
      "thm-iid-clt",
      "thm-delta-method",
      "result-exponential-minimum"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Combine the sample-mean variance with the derivative of the transformation."
    ]
  },
  {
    "id": "s2-stat-poisson-studentisation",
    "category": "Statistics",
    "subcategory": "Asymptotic statistics",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $X_1,X_2,\\ldots$ be i.i.d. $\\operatorname{Poisson}(\\lambda)$ variables with $\\lambda>0$ and sample mean $\\bar X_n$. Define $Z_n=\\sqrt n(\\bar X_n-\\lambda)/\\sqrt{\\bar X_n}$ when $\\bar X_n>0$, and $Z_n=0$ otherwise. What is the limiting law of $Z_n$?",
    "answers": [
      "$t_{n-1}$ exactly.",
      "A point mass at zero.",
      "$N(0,1)$",
      "$N(0,\\lambda)$"
    ],
    "correctAnswer": 2,
    "explanation": "By the central limit theorem, the numerator converges in law to $N(0,\\lambda)$; the law of large numbers gives $\\sqrt{\\bar X_n}\\to\\sqrt{\\lambda}$ in probability. Slutsky’s theorem yields $N(0,1)$. The zero-mean event has probability $e^{-n\\lambda}\\to0$, so the stated convention does not alter the limit. This is asymptotic, not an exact Student pivot.",
    "objectiveIds": [
      "lo-statistics-asymptotic-statistics"
    ],
    "knowledgeIds": [
      "thm-iid-clt",
      "thm-slutsky",
      "thm-strong-law",
      "result-poisson-sums"
    ],
    "tags": [
      "stage-2",
      "application"
    ],
    "hints": [
      "Use consistency of the estimated standard deviation and then Slutsky."
    ]
  }
] satisfies MultipleChoiceQuestion[];
