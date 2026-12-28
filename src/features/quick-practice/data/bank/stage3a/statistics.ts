import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3a-stat-unbiased-inconsistent",
    "category": "Statistics",
    "subcategory": "Estimation",
    "difficulty": "medium",
    "questionType": "counterexample_recognition",
    "prompt": "Let $X_1,X_2,\\ldots$ be i.i.d. $N(\\theta,1)$ and define $T_n=X_1$ for every $n$. As an estimator of $\\theta$, which statement holds?",
    "answers": [
      "It is unbiased and consistent.",
      "It is unbiased but inconsistent.",
      "It is biased but consistent.",
      "It is biased and its variance tends to zero."
    ],
    "correctAnswer": 1,
    "explanation": "$E_\\theta T_n=\\theta$, but $P_\\theta(|T_n-\\theta|>1)=P(|Z|>1)>0$ for standard normal $Z$, independently of $n$. Thus it is unbiased and not consistent. Its variance and MSE stay equal to one: more available data do not help an estimator that ignores them.",
    "objectiveIds": [
      "lo-statistics-estimation"
    ],
    "knowledgeIds": [
      "def-statistical-risk"
    ],
    "hints": [
      "Does the definition of $T$ change when $n$ grows?",
      "Check a fixed positive error threshold."
    ],
    "familyId": "s3a-stat-unbiased-inconsistent"
  },
  {
    "id": "s3a-stat-open-mle",
    "category": "Statistics",
    "subcategory": "Maximum likelihood",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Observe $n\\ge1$ successes in $n$ independent Bernoulli$(p)$ trials. The parameter space is the open interval $0<p<1$. Which statement about maximum likelihood is correct?",
    "answers": [
      "The unique MLE is $p=1$.",
      "The MLE is $p=1-1/n$.",
      "Every $p\\in(0,1)$ maximises the likelihood.",
      "The likelihood has supremum $1$, but no MLE in the parameter space."
    ],
    "correctAnswer": 3,
    "explanation": "$L(p)=p^n$ is strictly increasing for $0<p<1$. Its supremum is one as $p\\uparrow1$, but the endpoint is excluded. Every admissible $p$ can be improved by $(1+p)/2$. A supremum need not be attained; closing the parameter space would change the answer.",
    "objectiveIds": [
      "lo-statistics-maximum-likelihood"
    ],
    "knowledgeIds": [
      "def-maximum-likelihood"
    ],
    "hints": [
      "Write the likelihood for the observed sample.",
      "Distinguish an attained maximum from an excluded limiting endpoint."
    ],
    "familyId": "s3a-stat-open-mle"
  },
  {
    "id": "s3a-stat-nonidentifiable-mle",
    "category": "Statistics",
    "subcategory": "Maximum likelihood",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Independent observations $x_1,\\ldots,x_n$ follow $N(\\theta^2,1)$ with $\\theta\\in\\mathbb R$. Suppose the observed mean is $\\bar x>0$. What is the set of maximum likelihood estimates of $\\theta$?",
    "answers": [
      "$\\{\\sqrt{\\bar x}\\}$.",
      "$\\{\\bar x\\}$.",
      "$\\{-\\sqrt{\\bar x},\\sqrt{\\bar x}\\}$.",
      "There is no maximum."
    ],
    "correctAnswer": 2,
    "explanation": "The residual sum of squares decomposes as $\\sum_i(x_i-\\bar x)^2+n(\\theta^2-\\bar x)^2$. The second term has minimum zero at both roots of $\\theta^2=\\bar x$. They are distinct since the mean is positive. The model cannot distinguish the sign of $\\theta$; maximisation does not restore identifiability.",
    "objectiveIds": [
      "lo-statistics-maximum-likelihood"
    ],
    "knowledgeIds": [
      "def-maximum-likelihood"
    ],
    "hints": [
      "Complete the square around the sample mean.",
      "Which real parameters produce the fitted mean?"
    ],
    "familyId": "s3a-stat-nonidentifiable-mle"
  },
  {
    "id": "s3a-stat-rao-blackwell-equality",
    "category": "Statistics",
    "subcategory": "Sufficiency",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "At a fixed parameter value, $U$ has finite second moment and $T$ is sufficient. Let $V=E[U\\mid T]$ be a parameter-independent version. When is $\\operatorname{Var}(V)=\\operatorname{Var}(U)$?",
    "answers": [
      "Exactly when $U=V$ almost surely.",
      "Whenever $U$ is unbiased.",
      "Whenever $T$ is complete.",
      "Whenever $E[U]=0$."
    ],
    "correctAnswer": 0,
    "explanation": "Total variance gives $\\operatorname{Var}(U)-\\operatorname{Var}(V)=E[\\operatorname{Var}(U\\mid T)]=E[(U-V)^2]$. This is zero exactly when $U=V$ almost surely at the fixed parameter. Unbiasedness, completeness and zero mean do not remove variation in $U$ left unexplained by $T$.",
    "objectiveIds": [
      "lo-statistics-sufficiency"
    ],
    "knowledgeIds": [
      "thm-rao-blackwell"
    ],
    "hints": [
      "Express the variance reduction through conditional variance.",
      "When can a nonnegative squared residual have expectation zero?"
    ],
    "familyId": "s3a-stat-rao-blackwell-equality"
  },
  {
    "id": "s3a-stat-composite-null-tail",
    "category": "Statistics",
    "subcategory": "Hypothesis testing",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For $S\\sim\\operatorname{Binomial}(4,p)$, consider testing $H_0:0\\le p\\le1/2$ against $p>1/2$, rejecting for large counts. The observed value is $S=2$. What is the valid supremum-tail $p$-value $\\sup_{p\\le1/2}P_p(S\\ge2)$?",
    "answers": [
      "$3/8$.",
      "$11/16$.",
      "$5/16$.",
      "$1/2$."
    ],
    "correctAnswer": 1,
    "explanation": "Couple Bernoulli trials as $1_{\\{U_i\\le p\\}}$ with common independent uniform $U_i$. The count and its upper-tail event increase with $p$, so the supremum over the null occurs at $p=1/2$. The tail is $(\\binom42+\\binom43+\\binom44)/16=11/16$. Including the observed count is essential in this nonrandomised tail.",
    "objectiveIds": [
      "lo-statistics-hypothesis-testing"
    ],
    "knowledgeIds": [
      "def-valid-p-value"
    ],
    "hints": [
      "Couple counts at different $p$ using the same uniform draws.",
      "Include the observed count in the upper tail."
    ],
    "familyId": "s3a-stat-composite-null-tail"
  }
] satisfies MultipleChoiceQuestion[];
