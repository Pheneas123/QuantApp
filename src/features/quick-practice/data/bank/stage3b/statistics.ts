import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3b-stat-moments-outside-support",
    "category": "Statistics",
    "subcategory": "Estimation",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Three independent observations from the uniform law on $(0,\\theta)$, $\\theta>0$, are $1$, $1$ and $7$. The method of moments matches the sample mean to $\\theta/2$. What estimate results, and could that value of $\\theta$ have produced these data?",
    "answers": [
      "$6$; yes",
      "$3$; no",
      "$6$; no",
      "$7$; yes"
    ],
    "correctAnswer": 2,
    "explanation": "The sample mean is $3$, so the moment equation $\\theta/2=3$ gives $\\hat\\theta=6$. The observation $7$ is impossible when $\\theta=6$, so the estimate contradicts the data. Moment matching uses only the mean and ignores the constraint $\\theta\\ge\\max_ix_i$, which the likelihood would enforce.",
    "objectiveIds": [
      "lo-statistics-estimation"
    ],
    "knowledgeIds": [
      "result-method-of-moments"
    ],
    "hints": [
      "Solve the moment equation first.",
      "Compare the estimate with the largest observation."
    ],
    "familyId": "s3b-stat-moments-outside-support"
  },
  {
    "id": "s3b-stat-inverse-variance-weights",
    "category": "Statistics",
    "subcategory": "Estimation",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Independent unbiased estimators $U$ and $V$ of $\\theta$ have variances $1$ and $4$. Among unbiased combinations $aU+(1-a)V$ with real $a$, what are the minimising $a$ and the minimum variance?",
    "answers": [
      "$4/5$ and $4/5$",
      "$1/2$ and $5/4$",
      "$1$ and $1$",
      "$2/3$ and $8/9$"
    ],
    "correctAnswer": 0,
    "explanation": "The variance is $a^2+4(1-a)^2$, whose derivative $2a-8(1-a)$ vanishes at $a=4/5$. The minimum is $\\frac{16}{25}+\\frac4{25}=\\frac45$. Weights are proportional to inverse variances. Even the less precise estimator helps: using $U$ alone gives variance $1$, and equal weighting gives $5/4$, which is worse than discarding $V$.",
    "objectiveIds": [
      "lo-statistics-estimation"
    ],
    "knowledgeIds": [
      "result-inverse-variance-weights"
    ],
    "hints": [
      "Write the variance as a quadratic in $a$.",
      "Independence removes the cross term before you differentiate."
    ],
    "familyId": "s3b-stat-inverse-variance-weights"
  },
  {
    "id": "s3b-stat-constant-versus-mean",
    "category": "Statistics",
    "subcategory": "Bias, variance and MSE",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "From four i.i.d. Bernoulli$(p)$ observations, compare $T=\\bar X$ with the constant estimator $C=1/2$ under squared error. Which has the smaller MSE at $p=0.6$ and at $p=0.9$, respectively?",
    "answers": [
      "$T$ and $T$",
      "$C$ and $T$",
      "$C$ and $C$",
      "$T$ and $C$"
    ],
    "correctAnswer": 1,
    "explanation": "The MSE of $T$ is its variance $p(1-p)/4$, while that of $C$ is its squared bias $(p-1/2)^2$. At $p=0.6$ these are $0.06$ and $0.01$, so $C$ is better. At $p=0.9$ they are $0.0225$ and $0.16$, so $T$ is better. Neither dominates: ignoring the data wins only near the guessed value.",
    "objectiveIds": [
      "lo-statistics-bias-variance-and-mse"
    ],
    "knowledgeIds": [
      "result-bias-variance"
    ],
    "hints": [
      "One estimator has only variance; the other has only bias.",
      "Evaluate both errors at each parameter value."
    ],
    "familyId": "s3b-stat-constant-versus-mean"
  },
  {
    "id": "s3b-stat-unbiased-squared-mean",
    "category": "Statistics",
    "subcategory": "Bias, variance and MSE",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $X_1,\\ldots,X_n$, $n\\ge2$, be i.i.d. with mean $\\mu$ and finite variance, and let $S^2=\\frac1{n-1}\\sum_i(X_i-\\bar X)^2$. Which estimator is unbiased for $\\mu^2$?",
    "answers": [
      "$\\bar X^2$",
      "$\\bar X^2-S^2$",
      "$\\bar X^2+S^2/n$",
      "$\\bar X^2-S^2/n$"
    ],
    "correctAnswer": 3,
    "explanation": "Since $E[\\bar X^2]=\\operatorname{Var}(\\bar X)+\\mu^2=\\mu^2+\\sigma^2/n$, squaring the unbiased estimator $\\bar X$ introduces bias $\\sigma^2/n$. Because $E[S^2]=\\sigma^2$, subtracting $S^2/n$ removes it exactly. The corrected estimator can be negative even though $\\mu^2$ cannot, so unbiasedness does not guarantee sensible values.",
    "objectiveIds": [
      "lo-statistics-bias-variance-and-mse",
      "lo-statistics-estimation"
    ],
    "knowledgeIds": [
      "result-sample-variance"
    ],
    "hints": [
      "Relate the expected square of the sample mean to its variance.",
      "Estimate the excess term without bias."
    ],
    "familyId": "s3b-stat-unbiased-squared-mean"
  },
  {
    "id": "s3b-stat-standard-deviation-bias",
    "category": "Statistics",
    "subcategory": "Bias, variance and MSE",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "For $n\\ge2$ i.i.d. $N(\\mu,\\sigma^2)$ observations with $\\sigma>0$, $S^2$ is the sample variance with divisor $n-1$. What is true of $S=\\sqrt{S^2}$ as an estimator of $\\sigma$?",
    "answers": [
      "It is unbiased, because $S^2$ is unbiased.",
      "$E[S]>\\sigma$ for every $n\\ge2$.",
      "$E[S]<\\sigma$ for every $n\\ge2$.",
      "The sign of its bias depends on $\\mu$."
    ],
    "correctAnswer": 2,
    "explanation": "Here $E[S^2]=\\sigma^2$, and $\\operatorname{Var}(S)=E[S^2]-(E[S])^2>0$ because $S$ is not almost surely constant. Hence $(E[S])^2<\\sigma^2$ and $E[S]<\\sigma$. Unbiasedness is not preserved by a nonlinear transformation. Shifting all observations leaves $S$ unchanged, so $\\mu$ plays no role.",
    "objectiveIds": [
      "lo-statistics-bias-variance-and-mse"
    ],
    "knowledgeIds": [
      "result-sample-variance"
    ],
    "hints": [
      "Compare the squared mean of $S$ with the mean of its square.",
      "When is the variance of $S$ strictly positive?"
    ],
    "familyId": "s3b-stat-standard-deviation-bias"
  },
  {
    "id": "s3b-stat-incomplete-minimal-statistic",
    "category": "Statistics",
    "subcategory": "Sufficiency",
    "difficulty": "hard",
    "questionType": "counterexample_recognition",
    "prompt": "For $n\\ge2$ i.i.d. observations from the uniform law on $(\\theta,\\theta+1)$, $\\theta\\in\\mathbb R$, the pair $T=(\\min_iX_i,\\max_iX_i)$ is minimal sufficient. Is $T$ complete?",
    "answers": [
      "Yes, because every minimal sufficient statistic is complete.",
      "No, because the range $\\max_iX_i-\\min_iX_i$ has a law free of $\\theta$.",
      "No, because $T$ has two components and $\\theta$ has one.",
      "Yes, because the support depends on $\\theta$."
    ],
    "correctAnswer": 1,
    "explanation": "Writing $X_i=\\theta+U_i$ with $U_i$ uniform on $(0,1)$, the range is $\\max_iU_i-\\min_iU_i$, with mean $\\frac n{n+1}-\\frac1{n+1}=\\frac{n-1}{n+1}$ for every $\\theta$. Therefore $h(T)=\\max_iX_i-\\min_iX_i-\\frac{n-1}{n+1}$ has mean zero for every $\\theta$ but is not almost surely zero. This violates completeness. A dimension mismatch is a warning sign, not a proof.",
    "objectiveIds": [
      "lo-statistics-sufficiency"
    ],
    "knowledgeIds": [
      "def-complete-statistic",
      "def-ancillary-statistic"
    ],
    "hints": [
      "Remove the location parameter by subtracting $\\theta$ from each observation.",
      "Look for a nonzero function of $T$ whose mean is zero at every $\\theta$."
    ],
    "familyId": "s3b-stat-incomplete-minimal-statistic"
  },
  {
    "id": "s3b-stat-censored-exponential",
    "category": "Statistics",
    "subcategory": "Maximum likelihood",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Three components have independent exponential lifetimes with rate $\\lambda>0$. Observation stops at time $2$. Two fail, at times $1/2$ and $3/2$, and the third is still working. What is the maximum likelihood estimate of $\\lambda$?",
    "answers": [
      "$1/2$",
      "$1$",
      "$3/4$",
      "$2/3$"
    ],
    "correctAnswer": 0,
    "explanation": "Failures contribute densities $\\lambda e^{-\\lambda t}$ and the survivor contributes $P(X>2)=e^{-2\\lambda}$. The likelihood is $\\lambda^2e^{-\\lambda(1/2+3/2+2)}=\\lambda^2e^{-4\\lambda}$, maximised at $\\lambda=2/4=1/2$: failures divided by total time observed. Dropping the survivor gives $1$, and treating it as a failure at time $2$ gives $3/4$.",
    "objectiveIds": [
      "lo-statistics-maximum-likelihood"
    ],
    "knowledgeIds": [
      "result-censored-exponential"
    ],
    "hints": [
      "What probability does the working component contribute?",
      "Multiply the three contributions before maximising."
    ],
    "familyId": "s3b-stat-censored-exponential"
  },
  {
    "id": "s3b-stat-simultaneous-coverage",
    "category": "Statistics",
    "subcategory": "Confidence intervals",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Ten confidence intervals for ten parameters each have coverage exactly $99\\%$. Their dependence is unknown. What is the best guaranteed lower bound on the probability that all ten cover simultaneously?",
    "answers": [
      "$0.99$",
      "$0.99^{10}\\approx0.904$",
      "$0$",
      "$0.90$"
    ],
    "correctAnswer": 3,
    "explanation": "Each interval misses with probability $0.01$, so the union bound gives $P(\\text{some miss})\\le10(0.01)=0.10$, and simultaneous coverage is at least $0.90$. If the misses are disjoint events, equality holds, so the bound cannot be improved without further information. The value $0.99^{10}$ requires independence.",
    "objectiveIds": [
      "lo-multiple-inference"
    ],
    "knowledgeIds": [
      "result-simultaneous-inference"
    ],
    "hints": [
      "Work with the event that at least one interval misses.",
      "Which dependence between misses is the worst case?"
    ],
    "familyId": "s3b-stat-simultaneous-coverage"
  },
  {
    "id": "s3b-stat-margin-sample-size",
    "category": "Statistics",
    "subcategory": "Confidence intervals",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "Observations are i.i.d. normal with known standard deviation $10$. What is the smallest sample size for which the $95\\%$ interval $\\bar X\\pm1.96\\cdot10/\\sqrt n$ has half-width at most $1$?",
    "answers": [
      "$20$",
      "$385$",
      "$97$",
      "$384$"
    ],
    "correctAnswer": 1,
    "explanation": "The condition $19.6/\\sqrt n\\le1$ gives $n\\ge19.6^2=384.16$, so the smallest integer is $385$. Rounding down to $384$ leaves the half-width slightly above $1$. Precision improves with $\\sqrt n$, so halving the half-width requires about four times as many observations.",
    "objectiveIds": [
      "lo-sample-size-planning"
    ],
    "knowledgeIds": [
      "result-normal-sample-size"
    ],
    "hints": [
      "Isolate the square root of $n$ before squaring.",
      "Check which way to round for an upper limit on the half-width."
    ],
    "familyId": "s3b-stat-margin-sample-size"
  },
  {
    "id": "s3b-stat-squared-interval-image",
    "category": "Statistics",
    "subcategory": "Confidence intervals",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "A random interval $C$ has exact $95\\%$ coverage for $\\mu\\in\\mathbb R$. Define $D=\\{m^2:m\\in C\\}$. Which statement about the coverage of $D$ for $\\mu^2$ is guaranteed at every $\\mu$?",
    "answers": [
      "It is at least $95\\%$, but may exceed $95\\%$.",
      "It is exactly $95\\%$.",
      "It is at most $95\\%$, but may be lower.",
      "It is $(0.95)^2$."
    ],
    "correctAnswer": 0,
    "explanation": "If $\\mu\\in C$, then $\\mu^2\\in D$, so coverage is at least $95\\%$. The reverse can fail: when $C$ contains $-\\mu$ but not $\\mu$, $D$ still contains $\\mu^2$. For an injective transformation the two events coincide and coverage stays exactly $95\\%$. Squaring is not injective on $\\mathbb R$, so extra coverage is possible.",
    "objectiveIds": [
      "lo-statistics-confidence-intervals"
    ],
    "knowledgeIds": [
      "def-confidence-interval"
    ],
    "hints": [
      "Compare the events that $C$ covers $\\mu$ and that $D$ covers its square.",
      "Can two different values of $m$ produce the same square?"
    ],
    "familyId": "s3b-stat-squared-interval-image"
  },
  {
    "id": "s3b-stat-familywise-false-rejection",
    "category": "Statistics",
    "subcategory": "Hypothesis testing",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "Twenty independent tests are carried out, each with exact size $0.05$, and all twenty null hypotheses are true. What is the probability of at least one rejection? Use $0.95^{20}\\approx0.358$.",
    "answers": [
      "$0.050$",
      "$0.358$",
      "$0.642$",
      "$1.000$"
    ],
    "correctAnswer": 2,
    "explanation": "No test rejects with probability $0.95^{20}\\approx0.358$ by independence, so at least one rejects with probability about $0.642$. Individual size control does not control the family-wise error rate. The union bound $20(0.05)=1$ is valid here but is not the exact probability; testing each at $0.05/20$ would guarantee at most $0.05$.",
    "objectiveIds": [
      "lo-multiple-inference"
    ],
    "knowledgeIds": [
      "result-simultaneous-inference"
    ],
    "hints": [
      "Use the complementary event.",
      "What does independence imply about twenty non-rejections?"
    ],
    "familyId": "s3b-stat-familywise-false-rejection"
  },
  {
    "id": "s3b-stat-power-sample-size",
    "category": "Statistics",
    "subcategory": "Hypothesis testing",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Observations are i.i.d. $N(\\mu,1)$. A test of $\\mu=0$ against $\\mu>0$ rejects when $\\sqrt n\\bar X>1.645$. Using $\\Phi(0.842)=0.80$, what is the smallest $n$ giving power at least $0.80$ at $\\mu=0.5$?",
    "answers": [
      "$11$",
      "$25$",
      "$32$",
      "$7$"
    ],
    "correctAnswer": 1,
    "explanation": "At $\\mu=0.5$, $\\sqrt n\\bar X\\sim N(0.5\\sqrt n,1)$, so the power is $\\Phi(0.5\\sqrt n-1.645)$. It is at least $0.80$ when $0.5\\sqrt n\\ge1.645+0.842=2.487$, giving $n\\ge(4.974)^2\\approx24.74$ and hence $25$. Using only the critical value gives $11$, which places the mean at the rejection boundary and yields power near one half.",
    "objectiveIds": [
      "lo-sample-size-planning",
      "lo-statistics-hypothesis-testing"
    ],
    "knowledgeIds": [
      "result-normal-sample-size",
      "def-test-power"
    ],
    "hints": [
      "Find the law of the test statistic at $\\mu=0.5$.",
      "The shifted mean must exceed the critical value by enough to reach the required power."
    ],
    "familyId": "s3b-stat-power-sample-size"
  },
  {
    "id": "s3b-stat-prediction-versus-mean",
    "category": "Statistics",
    "subcategory": "Regression",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A line with intercept is fitted by least squares at $x=(0,1,2)$. Errors are independent with mean $0$ and variance $1$. At $x_0=3$, what are the variances of the fitted mean and of the error in predicting an independent new response with the same error variance?",
    "answers": [
      "$1/3$ and $4/3$",
      "$7/3$ and $7/3$",
      "$2$ and $3$",
      "$7/3$ and $10/3$"
    ],
    "correctAnswer": 3,
    "explanation": "With $\\bar x=1$ and $\\sum_i(x_i-\\bar x)^2=2$, the fitted mean has variance $\\frac13+\\frac{(3-1)^2}2=\\frac73$. A new response has its own independent error, which adds $1$ and gives $\\frac{10}3$. Using $\\frac13$ ignores uncertainty in the slope, which grows away from the centre of the design.",
    "objectiveIds": [
      "lo-regression-uncertainty-identification"
    ],
    "knowledgeIds": [
      "result-regression-prediction-variance"
    ],
    "hints": [
      "Centre the design to separate the mean and slope contributions.",
      "Which extra source of variation affects a new response?"
    ],
    "familyId": "s3b-stat-prediction-versus-mean"
  },
  {
    "id": "s3b-stat-noisy-predictor-slope",
    "category": "Statistics",
    "subcategory": "Regression",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "The centred model is $Y=2X+\\varepsilon$ with $\\operatorname{Var}(X)=3$. Only $W=X+U$ is observed, where $\\operatorname{Var}(U)=1$ and $X,U,\\varepsilon$ are mutually independent with mean zero and finite variances. What is the population least-squares slope of $Y$ on $W$?",
    "answers": [
      "$3/2$",
      "$2$",
      "$8/3$",
      "$1/2$"
    ],
    "correctAnswer": 0,
    "explanation": "$\\operatorname{Cov}(W,Y)=2\\operatorname{Var}(X)=6$ and $\\operatorname{Var}(W)=3+1=4$, so the slope is $6/4=3/2$. Independent noise in the predictor inflates its variance without adding covariance with $Y$, which pulls the slope towards zero. More data of the same kind estimate $3/2$ more precisely; they do not recover $2$.",
    "objectiveIds": [
      "lo-regression-uncertainty-identification",
      "lo-statistics-regression"
    ],
    "knowledgeIds": [
      "result-measurement-error",
      "result-linear-regression"
    ],
    "hints": [
      "Write the population slope as a covariance divided by a variance.",
      "Which of those two quantities does the measurement noise change?"
    ],
    "familyId": "s3b-stat-noisy-predictor-slope"
  },
  {
    "id": "s3b-stat-redundant-group-indicators",
    "category": "Statistics",
    "subcategory": "Regression",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Every observation belongs to group $A$ or group $B$, and both groups occur. A least-squares model includes an intercept and indicators for both $A$ and $B$. Which statement is correct?",
    "answers": [
      "The coefficients and fitted values are both unique.",
      "Neither the coefficients nor the fitted values are unique.",
      "The coefficients are not unique, but the fitted values are.",
      "No least-squares solution exists."
    ],
    "correctAnswer": 2,
    "explanation": "The indicators sum to the intercept column, so adding $c$ to the intercept and subtracting $c$ from both group coefficients changes nothing in the fit. The coefficients are therefore not unique. The fitted vector is the orthogonal projection of $y$ onto the column space, which always exists and is unique; here it consists of the two group means. Dropping one column restores unique coefficients.",
    "objectiveIds": [
      "lo-regression-uncertainty-identification"
    ],
    "knowledgeIds": [
      "result-rank-deficient-least-squares"
    ],
    "hints": [
      "Look for a linear relation among the three columns.",
      "Which feature of least squares depends only on the column space?"
    ],
    "familyId": "s3b-stat-redundant-group-indicators"
  },
  {
    "id": "s3b-stat-asymmetric-loss-quantile",
    "category": "Statistics",
    "subcategory": "Bayesian inference",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "The posterior law of $\\theta$ is uniform on $(0,1)$. Reporting $a$ costs $3(\\theta-a)$ if $\\theta>a$ and $a-\\theta$ if $\\theta\\le a$. Which $a$ minimises posterior expected loss?",
    "answers": [
      "$1/2$",
      "$1/4$",
      "$2/3$",
      "$3/4$"
    ],
    "correctAnswer": 3,
    "explanation": "For $0\\le a\\le1$ the expected loss is $\\frac32(1-a)^2+\\frac12a^2$, with derivative $-3(1-a)+a$. It vanishes at $a=\\frac34$, and the second derivative is $4$. In general the condition is $P(\\theta\\le a\\mid X)=\\frac3{3+1}$, a posterior quantile. Costlier underestimation pushes the report above the median $1/2$.",
    "objectiveIds": [
      "lo-statistics-bayesian-inference"
    ],
    "knowledgeIds": [
      "result-bayes-quantile-loss"
    ],
    "hints": [
      "Integrate the two loss pieces separately.",
      "Balance the marginal cost of moving $a$ up or down."
    ],
    "familyId": "s3b-stat-asymmetric-loss-quantile"
  },
  {
    "id": "s3b-stat-improper-posterior",
    "category": "Statistics",
    "subcategory": "Bayesian inference",
    "difficulty": "medium",
    "questionType": "counterexample_recognition",
    "prompt": "For a Bernoulli probability $p$, use the improper prior density proportional to $p^{-1}(1-p)^{-1}$ on $(0,1)$. All $n\\ge1$ independent trials succeed. Which statement about the posterior is correct?",
    "answers": [
      "It is $\\operatorname{Beta}(n,1)$.",
      "It cannot be normalised to a probability law.",
      "It is $\\operatorname{Beta}(n+1,1)$.",
      "It is a point mass at $p=1$."
    ],
    "correctAnswer": 1,
    "explanation": "Prior times likelihood is $p^{n-1}(1-p)^{-1}$. Near $p=1$ it behaves like $(1-p)^{-1}$, whose integral diverges, so no posterior probability law results. At least one success and one failure are needed for a proper $\\operatorname{Beta}(s,n-s)$ posterior. An improper prior is not automatically repaired by data, so propriety must be checked.",
    "objectiveIds": [
      "lo-statistics-bayesian-inference"
    ],
    "knowledgeIds": [
      "result-improper-prior"
    ],
    "hints": [
      "Multiply the prior by the likelihood of $n$ successes.",
      "Check integrability near each endpoint."
    ],
    "familyId": "s3b-stat-improper-posterior"
  },
  {
    "id": "s3b-stat-median-beats-mean",
    "category": "Statistics",
    "subcategory": "Asymptotic statistics",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $X_i$ be i.i.d. with density $\\frac12e^{-|x-\\theta|}$. For a density $f$ continuous and positive at its median, the normalised sample median has limiting variance $1/(4f(\\theta)^2)$. What are the limiting variances of $\\sqrt n(\\bar X_n-\\theta)$ and $\\sqrt n(\\operatorname{med}_n-\\theta)$, respectively?",
    "answers": [
      "$2$ and $1$",
      "$1$ and $2$",
      "$1$ and $\\pi/2$",
      "$2$ and $4$"
    ],
    "correctAnswer": 0,
    "explanation": "The variance of one observation is $\\int_{-\\infty}^{\\infty}\\frac{x^2}2e^{-|x|}\\,dx=\\int_0^\\infty x^2e^{-x}\\,dx=2$, so the CLT gives limiting variance $2$ for the mean. At the centre $f(\\theta)=\\frac12$, so the median has $\\frac1{4(1/4)}=1$. The median is asymptotically more efficient here, whereas for normal data the mean is.",
    "objectiveIds": [
      "lo-asymptotic-comparison"
    ],
    "knowledgeIds": [
      "result-sample-median",
      "thm-iid-clt"
    ],
    "hints": [
      "Compute the variance of one centred observation.",
      "Evaluate the density at its centre."
    ],
    "familyId": "s3b-stat-median-beats-mean"
  },
  {
    "id": "s3b-stat-thresholded-mean",
    "category": "Statistics",
    "subcategory": "Asymptotic statistics",
    "difficulty": "hard",
    "questionType": "implication",
    "prompt": "For i.i.d. $N(\\theta,1)$ observations, let $T_n=\\bar X_n$ if $|\\bar X_n|>n^{-1/4}$ and $T_n=0$ otherwise. What are the limiting laws of $\\sqrt n(T_n-\\theta)$ at $\\theta=0$ and at $\\theta=1$, respectively?",
    "answers": [
      "$N(0,1)$ and $N(0,1)$",
      "The point mass at $0$ in both cases",
      "The point mass at $0$ and $N(0,1)$",
      "$N(0,1)$ and the point mass at $0$"
    ],
    "correctAnswer": 2,
    "explanation": "At $\\theta=0$, $P(|\\bar X_n|>n^{-1/4})=P(|Z|>n^{1/4})\\to0$ for standard normal $Z$, so $T_n=0$ with probability tending to one and the limit is the point mass at $0$. At $\\theta=1$, $\\bar X_n\\to1$ in probability while the threshold tends to $0$, so $T_n=\\bar X_n$ with probability tending to one and the limit is $N(0,1)$. The pointwise gain at $0$ is not uniform near $0$, so it does not make $T_n$ a better estimator overall.",
    "objectiveIds": [
      "lo-asymptotic-comparison"
    ],
    "knowledgeIds": [
      "thm-iid-clt",
      "def-convergence-distribution"
    ],
    "hints": [
      "Compare the threshold with the typical size of the sample mean at each $\\theta$.",
      "Decide which branch is used with probability tending to one."
    ],
    "familyId": "s3b-stat-thresholded-mean"
  },
  {
    "id": "s3b-stat-likelihood-ratio-dimension",
    "category": "Statistics",
    "subcategory": "Asymptotic statistics",
    "difficulty": "easy",
    "questionType": "theorem_conditions",
    "prompt": "Three independent groups contain large samples of Poisson counts with positive rates $\\lambda_1,\\lambda_2,\\lambda_3$. Under the usual regularity conditions, what is the limiting null law of twice the log-likelihood ratio for $H_0:\\lambda_1=\\lambda_2=\\lambda_3$ against unrestricted positive rates?",
    "answers": [
      "$\\chi^2_1$",
      "$\\chi^2_2$",
      "$\\chi^2_3$",
      "$\\frac12\\delta_0+\\frac12\\chi^2_1$"
    ],
    "correctAnswer": 1,
    "explanation": "The unrestricted model has three free parameters and the null has one common rate. The degrees of freedom are the difference, $3-1=2$. The null rate is an interior point of the parameter space, so the boundary mixture $\\frac12\\delta_0+\\frac12\\chi^2_1$ does not arise. Counting parameters under the null alone would give $1$, and under the full model $3$.",
    "objectiveIds": [
      "lo-asymptotic-comparison",
      "lo-statistics-hypothesis-testing"
    ],
    "knowledgeIds": [
      "result-wilks"
    ],
    "hints": [
      "Count free parameters in each model.",
      "How many independent equalities does the null impose?"
    ],
    "familyId": "s3b-stat-likelihood-ratio-dimension"
  }
] satisfies MultipleChoiceQuestion[];
