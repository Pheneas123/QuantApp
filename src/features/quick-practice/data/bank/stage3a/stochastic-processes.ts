import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3a-process-marginals-not-process-law",
    "category": "Stochastic Processes",
    "subcategory": "General definitions",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $W$ be standard Brownian motion and $Z\\sim N(0,1)$. Define $Y_t=\\sqrt t\\,Z$ for $t\\ge0$. Which comparison of $W$ and $Y$ is correct?",
    "answers": [
      "They have the same one-time laws, but different finite-dimensional laws.",
      "They have identical finite-dimensional laws because both are Gaussian.",
      "$Y$ is a modification of $W$ for every coupling.",
      "$Y$ has independent increments."
    ],
    "correctAnswer": 0,
    "explanation": "Both have marginal law $N(0,t)$. But $\\operatorname{Cov}(W_1,W_4)=1$, whereas $\\operatorname{Cov}(Y_1,Y_4)=2$. The two-time Gaussian laws therefore differ. Also $Y_2-Y_1=(\\sqrt2-1)Z$ and $Y_1=Z$ have nonzero covariance, so those disjoint increments are dependent. Being Gaussian does not make covariance information redundant.",
    "objectiveIds": [
      "lo-stochastic-processes-general-definitions"
    ],
    "knowledgeIds": [
      "result-joint-gaussian-conditioning"
    ],
    "hints": [
      "Compare a pair of distinct times.",
      "Compute covariance for each construction."
    ],
    "familyId": "s3a-process-marginals-not-process-law"
  },
  {
    "id": "s3a-process-first-return",
    "category": "Stochastic Processes",
    "subcategory": "Random walks",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A simple symmetric random walk starts at $S_0=0$. Let $\\tau=\\inf\\{n\\ge1:S_n=0\\}$. What is $P(\\tau=4)$?",
    "answers": [
      "$3/8$.",
      "$1/4$.",
      "$1/16$.",
      "$1/8$."
    ],
    "correctAnswer": 3,
    "explanation": "There are sixteen equally likely four-step paths. Six end at zero, but four of these already return at time two. Only $++--$ and $--++$ first return at four, so the probability is $2/16=1/8$. A return at the specified time is different from a first return.",
    "objectiveIds": [
      "lo-random-walk-first-return"
    ],
    "knowledgeIds": [
      "def-stopping-time"
    ],
    "hints": [
      "List zero-ending four-step paths.",
      "Remove paths already at zero after two steps."
    ],
    "familyId": "s3a-process-first-return"
  },
  {
    "id": "s3a-process-kernel-joint-positivity",
    "category": "Stochastic Processes",
    "subcategory": "Gaussian processes",
    "difficulty": "medium",
    "questionType": "counterexample_recognition",
    "prompt": "For three distinct times, propose a centred Gaussian vector with variance $1$ in each coordinate and covariance $-3/4$ between every distinct pair. Each proposed two-coordinate covariance matrix is positive definite. Can a jointly Gaussian vector have the full proposed covariance?",
    "answers": [
      "Yes: valid pairwise covariance matrices suffice.",
      "No: the proposed variance of the sum of all three coordinates is negative.",
      "Yes: negative correlation always gives a valid Gaussian vector.",
      "No: Gaussian coordinates must have nonnegative pairwise covariance."
    ],
    "correctAnswer": 1,
    "explanation": "The proposed variance of the sum is $3+2(3)(-3/4)=-3/2$. Every covariance matrix must be positive semidefinite on all coefficient vectors, not just pairs. Here each $2\\times2$ block has eigenvalues $1/4$ and $7/4$, but the full matrix fails on $(1,1,1)$. Negative pairwise covariance is allowed; the obstruction is joint inconsistency.",
    "objectiveIds": [
      "lo-stochastic-processes-gaussian-processes"
    ],
    "knowledgeIds": [
      "result-joint-gaussian-conditioning"
    ],
    "hints": [
      "Compute the variance of the sum.",
      "Pairwise tests check only some directions of the full quadratic form."
    ],
    "familyId": "s3a-process-kernel-joint-positivity"
  },
  {
    "id": "s3a-process-immigration-death",
    "category": "Stochastic Processes",
    "subcategory": "Birth-death processes",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "A nonexplosive irreducible birth–death chain on $\\mathbb N_0$ has birth rate $\\lambda_n=\\alpha>0$ and death rate $\\mu_n=n\\beta$ with $\\beta>0$. Which stationary probability law follows from local balance?",
    "answers": [
      "Geometric with ratio $\\alpha/\\beta$ for all $\\alpha,\\beta>0$.",
      "Uniform on $\\mathbb N_0$.",
      "Poisson with mean $\\alpha/\\beta$.",
      "No stationary probability exists when $\\alpha\\ge\\beta$."
    ],
    "correctAnswer": 2,
    "explanation": "Local balance gives $\\pi_{n+1}/\\pi_n=\\alpha/((n+1)\\beta)$, hence $\\pi_n=\\pi_0(\\alpha/\\beta)^n/n!$. The series normalises for every positive ratio, with $\\pi_0=e^{-\\alpha/\\beta}$. Thus the invariant law is Poisson, not geometric: the increasing death rate supplies the factorial denominator.",
    "objectiveIds": [
      "lo-stochastic-processes-birth-death-processes"
    ],
    "knowledgeIds": [
      "result-birth-death-balance"
    ],
    "hints": [
      "Use balance between states $n$ and $n+1$.",
      "Iterate the mass ratio before normalising."
    ],
    "familyId": "s3a-process-immigration-death"
  },
  {
    "id": "s3a-process-nonlinear-clock",
    "category": "Stochastic Processes",
    "subcategory": "Levy processes",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $N$ be a Poisson process of rate $1$ and put $X_t=N_{t^2}$ for $t\\ge0$. Which property prevents $X$ from being a Lévy process?",
    "answers": [
      "Its increments are not stationary, although they are independent.",
      "Its increments are not independent, although they are stationary.",
      "Its paths are not càdlàg.",
      "It is not stochastically continuous."
    ],
    "correctAnswer": 0,
    "explanation": "Disjoint time intervals remain disjoint after the deterministic increasing clock change, so increments are independent. But $X_{s+h}-X_s$ is Poisson with mean $(s+h)^2-s^2=2sh+h^2$, which depends on $s$. The process retains càdlàg paths and stochastic continuity; the missing Lévy property is stationarity of increments.",
    "objectiveIds": [
      "lo-stochastic-processes-levy-processes"
    ],
    "knowledgeIds": [
      "def-poisson-process"
    ],
    "hints": [
      "Find the Poisson parameter for an interval starting at $s$.",
      "Compare equal durations with different start times."
    ],
    "familyId": "s3a-process-nonlinear-clock"
  }
] satisfies MultipleChoiceQuestion[];
