import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3a-ml-loss-target",
    "category": "Machine Learning",
    "subcategory": "Machine learning foundations",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "At a fixed feature value $x$, $P(Y=0\\mid x)=3/5$ and $P(Y=10\\mid x)=2/5$. Which real constant predictions minimise the conditional expected squared error and the conditional expected absolute error, respectively?",
    "answers": [
      "$(0,4)$.",
      "$(4,0)$.",
      "$(5,5)$.",
      "$(4,4)$."
    ],
    "correctAnswer": 1,
    "explanation": "The squared risk is $\\frac35a^2+\\frac25(a-10)^2=(a-4)^2+24$, uniquely minimised at the conditional mean four. The absolute risk is $\\frac35|a|+\\frac25|a-10|$. It decreases up to zero and increases thereafter (slope $1/5$ between zero and ten), so its unique minimiser is the conditional median zero. A loss function determines which feature-conditional summary is optimal.",
    "objectiveIds": [
      "lo-conditional-prediction-loss"
    ],
    "knowledgeIds": [
      "def-statistical-risk"
    ],
    "hints": [
      "Write both conditional risks explicitly.",
      "Use a derivative for the quadratic and slopes for the absolute-value risk."
    ],
    "familyId": "s3a-ml-loss-target"
  },
  {
    "id": "s3a-ml-negative-ensemble-weight",
    "category": "Machine Learning",
    "subcategory": "Supervised learning",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Two centred prediction errors $E_1,E_2$ have variances $1$ and $4$ and covariance $3/2$. An ensemble error is $E(a)=aE_1+(1-a)E_2$, with $a\\in\\mathbb R$. Which value of $a$ minimises its variance, and can that optimum be attained with nonnegative weights on both predictors?",
    "answers": [
      "$a=1/2$; yes.",
      "$a=4/5$; yes.",
      "$a=1$; yes.",
      "$a=5/4$; no."
    ],
    "correctAnswer": 3,
    "explanation": "The variance is $a^2+4(1-a)^2+3a(1-a)=2a^2-5a+4=2(a-5/4)^2+7/8$. Its unique unconstrained minimum is at $a=5/4$, which assigns weight $-1/4$ to the second predictor. If weights must be nonnegative and sum to one, $a$ is restricted to $[0,1]$; the minimum then occurs at $a=1$ and has variance one. Correlation changes the optimum: inverse-variance weighting $a=4/5$ would assume zero covariance.",
    "objectiveIds": [
      "lo-machine-learning-supervised-learning"
    ],
    "knowledgeIds": [
      "ml-ensemble-variance"
    ],
    "hints": [
      "Expand the variance, retaining the covariance cross term.",
      "Minimise the quadratic, then check whether both weights are nonnegative."
    ],
    "familyId": "variance-transfer"
  },
  {
    "id": "s3a-ml-relu-plateau",
    "category": "Machine Learning",
    "subcategory": "Optimisation and training",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "A one-unit model predicts $\\hat y=\\max(0,w)$ for the single input $x=1$, with target $1$ and loss $L(w)=\\tfrac12(\\hat y-1)^2$. Exact gradient descent with any fixed finite learning rate starts at $w_0=-1$. What happens?",
    "answers": [
      "It stays at $-1$ with loss $1/2$, although loss zero is achievable.",
      "It moves towards $w=1$ because the target is positive.",
      "It reaches the kink at zero in finitely many steps.",
      "It stays at $-1$ and this is the unique global minimiser."
    ],
    "correctAnswer": 0,
    "explanation": "For every $w<0$ the ReLU output is constant zero, so the loss is constant $1/2$ and its derivative is zero. The update therefore leaves $w$ at $-1$ forever; no convention for the derivative at the kink is relevant. At $w=1$ the prediction is one and loss is zero. A zero gradient on a flat inactive region does not certify global optimality.",
    "objectiveIds": [
      "lo-machine-learning-optimisation-and-training"
    ],
    "knowledgeIds": [
      "ml-backpropagation"
    ],
    "hints": [
      "Evaluate the derivative on the negative half-line.",
      "Check whether the update can leave that half-line."
    ],
    "familyId": "s3a-ml-relu-plateau"
  },
  {
    "id": "s3a-ml-duplicate-naive-bayes",
    "category": "Machine Learning",
    "subcategory": "Probabilistic and Bayesian machine learning",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A binary class $Y$ has equal priors. A binary feature $F$ satisfies $P(F=1\\mid Y=1)=3/4$ and $P(F=1\\mid Y=0)=1/4$. The second feature is an exact duplicate $G=F$. For $F=G=1$, what are the true posterior odds for $Y=1$ and the odds produced by naively multiplying the two marginal feature likelihoods?",
    "answers": [
      "$(9,9)$.",
      "$(3,3)$.",
      "$(3,9)$.",
      "$(9,3)$."
    ],
    "correctAnswer": 2,
    "explanation": "The true joint event $\\{F=G=1\\}$ is just $\\{F=1\\}$, so its likelihood ratio and posterior odds are three. Naive multiplication instead gives $(3/4)^2/(1/4)^2=9$. The features are deterministically linked, not conditionally independent given the class. Duplicating evidence can make the resulting probabilities overconfident without adding information.",
    "objectiveIds": [
      "lo-naive-bayes-dependence"
    ],
    "knowledgeIds": [
      "result-bayes-partitions"
    ],
    "hints": [
      "Simplify the actual joint event before applying Bayes.",
      "Compare that likelihood with the product assumed by naive Bayes."
    ],
    "familyId": "s3a-ml-duplicate-naive-bayes"
  },
  {
    "id": "s3a-ml-covariate-shift-risk",
    "category": "Machine Learning",
    "subcategory": "Evaluation and generalisation",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A fixed classifier has conditional error rates $1/10$ at $X=0$ and $2/5$ at $X=1$. Training has $P_{\\mathrm{tr}}(X=0)=3/4$ and the target has $P_{\\mathrm{te}}(X=0)=1/4$. Assume the conditional law of $Y$ given $X$ is unchanged and both supports are $\\{0,1\\}$. Which weights $w(0),w(1)$ make $E_{\\mathrm{tr}}[w(X)1_{\\{\\hat Y\\ne Y\\}}]$ equal the target risk, and what is that risk?",
    "answers": [
      "$(3,1/3)$; $7/40$.",
      "$(1/3,3)$; $13/40$.",
      "$(1,1)$; $7/40$.",
      "$(1/3,3)$; $7/40$."
    ],
    "correctAnswer": 1,
    "explanation": "The density ratios are $w(0)=(1/4)/(3/4)=1/3$ and $w(1)=(3/4)/(1/4)=3$. The target risk is $(1/4)(1/10)+(3/4)(2/5)=13/40$. Weighting the training expectation gives the same sum because the conditional error law is unchanged and target support is covered by training. The unweighted training risk is $7/40$.",
    "objectiveIds": [
      "lo-covariate-shift-risk"
    ],
    "knowledgeIds": [
      "result-covariate-shift"
    ],
    "hints": [
      "Use target mass divided by training mass at each feature value.",
      "Cross-check by computing the target expectation directly."
    ],
    "familyId": "s3a-ml-covariate-shift-risk"
  }
] satisfies MultipleChoiceQuestion[];
