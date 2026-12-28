import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3b-process-biased-ruin",
    "category": "Stochastic Processes",
    "subcategory": "Random walks",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A walk starts at $1$ and moves $+1$ with probability $2/3$ and $-1$ with probability $1/3$, independently at each step. It stops on reaching $0$ or $3$. What is the probability that it stops at $3$?",
    "answers": [
      "$4/7$",
      "$1/3$",
      "$2/3$",
      "$3/7$"
    ],
    "correctAnswer": 0,
    "explanation": "Let $h(i)$ be the probability from $i$, with $h(0)=0$ and $h(3)=1$. From $h(i)=\\frac23h(i+1)+\\frac13h(i-1)$, successive differences halve: $h(i+1)-h(i)=\\frac12(h(i)-h(i-1))$. Hence $h(1)=\\frac1{1+1/2+1/4}=\\frac47$. The symmetric walk would give $1/3$, and $2/3$ is only the probability of the first step going up.",
    "objectiveIds": [
      "lo-random-walk-ruin-maximum"
    ],
    "knowledgeIds": [
      "result-gambler-ruin"
    ],
    "hints": [
      "Condition on the first step to get an equation for each interior state.",
      "Compare successive differences of the hitting probabilities."
    ],
    "familyId": "s3b-process-biased-ruin"
  },
  {
    "id": "s3b-process-fair-walk-duration",
    "category": "Stochastic Processes",
    "subcategory": "Random walks",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "A simple symmetric random walk starts at $2$ and stops on first reaching $0$ or $5$. What is the expected number of steps?",
    "answers": [
      "$5$",
      "$6$",
      "$10$",
      "$\\infty$"
    ],
    "correctAnswer": 1,
    "explanation": "The expected duration $d(i)$ satisfies $d(0)=d(5)=0$ and $d(i)=1+\\frac12(d(i-1)+d(i+1))$. The solution is $d(i)=i(5-i)$, so $d(2)=2\\cdot3=6$. The infinite expectation belongs to hitting a single level with no second barrier.",
    "objectiveIds": [
      "lo-random-walk-ruin-maximum"
    ],
    "knowledgeIds": [
      "result-gambler-ruin"
    ],
    "hints": [
      "Write a first-step equation for the expected remaining time.",
      "Look for a quadratic that vanishes at both barriers."
    ],
    "familyId": "s3b-process-fair-walk-duration"
  },
  {
    "id": "s3b-process-discrete-walk-maximum",
    "category": "Stochastic Processes",
    "subcategory": "Random walks",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A simple symmetric random walk starts at $S_0=0$. What is $P(\\max_{0\\le k\\le4}S_k\\ge2)$?",
    "answers": [
      "$5/16$",
      "$5/8$",
      "$3/8$",
      "$1/4$"
    ],
    "correctAnswer": 2,
    "explanation": "Reflecting a path after its first visit to $2$ pairs paths that end below $2$ with paths that end above $2$. Therefore the probability is $P(S_4\\ge2)+P(S_4>2)=\\frac5{16}+\\frac1{16}=\\frac38$. Doubling $P(S_4\\ge2)$ gives $5/8$ and counts paths ending exactly at $2$ twice; unlike Brownian motion, the walk has positive probability of ending at the level.",
    "objectiveIds": [
      "lo-random-walk-ruin-maximum"
    ],
    "knowledgeIds": [
      "result-walk-reflection"
    ],
    "hints": [
      "Split paths that reach $2$ according to where they end.",
      "Paths ending exactly at $2$ have no separate mirror image."
    ],
    "familyId": "s3b-process-discrete-walk-maximum"
  },
  {
    "id": "s3b-process-hitting-time-scaling",
    "category": "Stochastic Processes",
    "subcategory": "Brownian motion",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "For standard Brownian motion let $T_a=\\inf\\{t\\ge0:W_t=a\\}$ with $a>0$. Which relation between the laws of $T_a$ and $T_1$ holds?",
    "answers": [
      "$T_a$ has the law of $a\\,T_1$",
      "$T_a$ has the law of $\\sqrt a\\,T_1$",
      "$T_a$ has the law of $T_1+a$",
      "$T_a$ has the law of $a^2T_1$"
    ],
    "correctAnswer": 3,
    "explanation": "The process $B_s=a^{-1}W_{a^2s}$ is again standard Brownian motion. It reaches $1$ at time $s$ exactly when $W$ reaches $a$ at time $a^2s$, so $T_a=a^2T_1^B$, where $T_1^B$ has the law of $T_1$. Doubling the distance therefore multiplies typical hitting times by four, not by two.",
    "objectiveIds": [
      "lo-brownian-scaling-exit"
    ],
    "knowledgeIds": [
      "result-brownian-scaling"
    ],
    "hints": [
      "Rescale space so that the level a becomes $1$.",
      "Find the change of time that restores unit variance per unit time."
    ],
    "familyId": "s3b-process-hitting-time-scaling"
  },
  {
    "id": "s3b-process-midpoint-given-endpoint",
    "category": "Stochastic Processes",
    "subcategory": "Brownian motion",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For standard Brownian motion, what is the conditional law of $W_1$ given $W_2=3$? Write $N(m,v)$ with variance $v$.",
    "answers": [
      "$N(3/2,1/2)$",
      "$N(3/2,1)$",
      "$N(3,1)$",
      "$N(0,1)$"
    ],
    "correctAnswer": 0,
    "explanation": "The pair is jointly Gaussian with $\\operatorname{Cov}(W_1,W_2)=1$ and $\\operatorname{Var}(W_2)=2$. The conditional mean is $\\frac12\\cdot3=\\frac32$ and the conditional variance is $1-\\frac{1^2}2=\\frac12$. Knowing the endpoint shifts the mean and also reduces the uncertainty. The value $N(3,1)$ would describe $W_2$ given $W_1=3$.",
    "objectiveIds": [
      "lo-gaussian-process-conditioning"
    ],
    "knowledgeIds": [
      "result-brownian-bridge"
    ],
    "hints": [
      "Write the covariance matrix of the two values.",
      "Use the Gaussian conditional mean and variance."
    ],
    "familyId": "s3b-process-midpoint-given-endpoint"
  },
  {
    "id": "s3b-process-two-sided-exit",
    "category": "Stochastic Processes",
    "subcategory": "Brownian motion",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $\\tau$ be the first time standard Brownian motion from $0$ leaves $(-1,2)$. What is $(P(W_\\tau=2),E[\\tau])$?",
    "answers": [
      "$(1/2,2)$",
      "$(1/3,2)$",
      "$(1/3,1)$",
      "$(2/3,2)$"
    ],
    "correctAnswer": 1,
    "explanation": "The stopped process is bounded, so optional stopping gives $0=E[W_\\tau]=2p-(1-p)$ and $p=\\frac13$. Applying it to $W_t^2-t$ at $\\tau\\wedge n$ and letting $n\\to\\infty$ gives $E[\\tau]=E[W_\\tau^2]=\\frac13\\cdot4+\\frac23\\cdot1=2$. The nearer barrier is hit more often, with probability $2/3$.",
    "objectiveIds": [
      "lo-brownian-scaling-exit",
      "lo-stochastic-processes-stopping-times"
    ],
    "knowledgeIds": [
      "result-brownian-exit"
    ],
    "hints": [
      "Use the martingale $W$ first.",
      "Then use $W$ squared minus time."
    ],
    "familyId": "s3b-process-two-sided-exit"
  },
  {
    "id": "s3b-process-ou-conditional-mean",
    "category": "Stochastic Processes",
    "subcategory": "Gaussian processes",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A centred Gaussian process has $\\operatorname{Cov}(X_s,X_t)=e^{-|t-s|}$. What is $E[X_2\\mid X_0=1,X_1=2]$?",
    "answers": [
      "$2$",
      "$2e^{-1}+e^{-2}$",
      "$2e^{-1}$",
      "$e^{-2}$"
    ],
    "correctAnswer": 2,
    "explanation": "The candidate $e^{-1}X_1$ leaves the residual $R=X_2-e^{-1}X_1$. Then $\\operatorname{Cov}(R,X_1)=e^{-1}-e^{-1}=0$ and $\\operatorname{Cov}(R,X_0)=e^{-2}-e^{-1}e^{-1}=0$. Joint Gaussianity makes $R$ independent of $(X_0,X_1)$, so the conditional mean is $e^{-1}\\cdot2$. Once $X_1$ is known, the older value $X_0$ adds nothing for this covariance.",
    "objectiveIds": [
      "lo-gaussian-process-conditioning"
    ],
    "knowledgeIds": [
      "result-gaussian-process-regression"
    ],
    "hints": [
      "Guess a predictor using only the most recent value.",
      "Check that its error is uncorrelated with both observations."
    ],
    "familyId": "s3b-process-ou-conditional-mean"
  },
  {
    "id": "s3b-process-bridge-independence",
    "category": "Stochastic Processes",
    "subcategory": "Gaussian processes",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "For standard Brownian motion on $[0,1]$ put $B_t=W_t-tW_1$. What are $\\operatorname{Var}(B_{1/2})$ and the relation between the process $B$ and $W_1$?",
    "answers": [
      "$1/4$; dependent",
      "$1/2$; independent",
      "$1/2$; dependent",
      "$1/4$; independent"
    ],
    "correctAnswer": 3,
    "explanation": "$\\operatorname{Var}(W_{1/2}-\\frac12W_1)=\\frac12-2\\cdot\\frac12\\cdot\\frac12+\\frac14=\\frac14$. For each $t$, $\\operatorname{Cov}(B_t,W_1)=t-t\\cdot1=0$. Every finite collection from $B$ together with $W_1$ is jointly Gaussian, so zero covariances give independence of the whole process from $W_1$. The subtraction removes exactly the part of the path explained by its endpoint.",
    "objectiveIds": [
      "lo-gaussian-process-conditioning"
    ],
    "knowledgeIds": [
      "result-brownian-bridge"
    ],
    "hints": [
      "Expand the variance with the covariance $\\min(s,t)$.",
      "For jointly Gaussian families, which computation decides independence?"
    ],
    "familyId": "s3b-process-bridge-independence"
  },
  {
    "id": "s3b-process-single-server-queue",
    "category": "Stochastic Processes",
    "subcategory": "Birth-death processes",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A birth–death chain on $\\mathbb N_0$ has birth rate $2$ in every state and death rate $3$ in every state $n\\ge1$. Under its stationary law $\\pi$, what are $\\pi_0$ and the mean state?",
    "answers": [
      "$1/3$ and $2$",
      "$2/3$ and $2$",
      "$1/3$ and $2/3$",
      "$1/2$ and $1$"
    ],
    "correctAnswer": 0,
    "explanation": "Local balance gives $2\\pi_n=3\\pi_{n+1}$, so $\\pi_n=\\pi_0(2/3)^n$. Normalising gives $\\pi_0=1-\\frac23=\\frac13$. The mean of this geometric law is $\\frac{2/3}{1-2/3}=2$. The utilisation $2/3$ is the probability of being above $0$, not of being at $0$, and not the mean.",
    "objectiveIds": [
      "lo-stochastic-processes-birth-death-processes"
    ],
    "knowledgeIds": [
      "result-birth-death-balance"
    ],
    "hints": [
      "Relate the stationary masses of neighbouring states.",
      "Sum a geometric series, then find its mean."
    ],
    "familyId": "s3b-process-single-server-queue"
  },
  {
    "id": "s3b-process-time-to-empty",
    "category": "Stochastic Processes",
    "subcategory": "Birth-death processes",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A birth–death chain has birth rate $1$ in every state and death rate $3$ in every state $n\\ge1$. Starting from $1$, the expected time $h$ to first reach $0$ is finite. What is $h$?",
    "answers": [
      "$1/3$",
      "$1/4$",
      "$1/2$",
      "$1$"
    ],
    "correctAnswer": 2,
    "explanation": "From $1$ the mean holding time is $\\frac1{1+3}=\\frac14$. With probability $\\frac14$ the chain moves to $2$, and it must then descend one level twice, taking $2h$ on average because the rates do not depend on the level. Hence $h=\\frac14+\\frac14(2h)$, so $h=\\frac12$. This equals $\\frac1{3-1}$; the value $\\frac13$ ignores births.",
    "objectiveIds": [
      "lo-birth-death-hitting"
    ],
    "knowledgeIds": [
      "result-birth-death-hitting"
    ],
    "hints": [
      "Condition on the first jump out of state $1$.",
      "From $2$, two successive one-level descents are needed."
    ],
    "familyId": "s3b-process-time-to-empty"
  },
  {
    "id": "s3b-process-branching-extinction",
    "category": "Stochastic Processes",
    "subcategory": "Birth-death processes",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In a population each individual independently gives birth at rate $2$ and dies at rate $1$. The population starts with $3$ individuals. What is the probability that it eventually dies out?",
    "answers": [
      "$1/2$",
      "$1/8$",
      "$1/3$",
      "$0$"
    ],
    "correctAnswer": 1,
    "explanation": "With $n$ individuals the total rates are $2n$ and $n$, so each jump is up with probability $\\frac23$ and down with probability $\\frac13$, whatever $n\\ge1$ is. If $x$ is the extinction probability from one individual, then $x=\\frac13+\\frac23x^2$, with roots $1$ and $\\frac12$. Upward drift selects the smaller root. Independent family lines give $x^3=\\frac18$.",
    "objectiveIds": [
      "lo-birth-death-hitting"
    ],
    "knowledgeIds": [
      "result-birth-death-hitting"
    ],
    "hints": [
      "Which probability governs the direction of each jump?",
      "Find the extinction probability for one individual and use independence of families."
    ],
    "familyId": "s3b-process-branching-extinction"
  },
  {
    "id": "s3b-process-mixed-levy-moments",
    "category": "Stochastic Processes",
    "subcategory": "Levy processes",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "Let $W$ be standard Brownian motion and $N$ an independent Poisson process of rate $4$. For $X_t=2t+3W_t+N_t$, what are $E[X_t]$ and $\\operatorname{Var}(X_t)$?",
    "answers": [
      "$2t$ and $13t$",
      "$6t$ and $7t$",
      "$6t$ and $15t$",
      "$6t$ and $13t$"
    ],
    "correctAnswer": 3,
    "explanation": "The means add: $2t+0+4t=6t$. By independence the variances add: $9t$ from $3W_t$ and $4t$ from $N_t$, giving $13t$. The deterministic drift adds to the mean only. Both moments grow linearly in $t$, as they must for a Lévy process with finite variance.",
    "objectiveIds": [
      "lo-stochastic-processes-levy-processes"
    ],
    "knowledgeIds": [
      "result-levy-sums"
    ],
    "hints": [
      "Treat the three components separately.",
      "A constant multiple changes variance by its square."
    ],
    "familyId": "s3b-process-mixed-levy-moments"
  },
  {
    "id": "s3b-process-bounded-increment-law",
    "category": "Stochastic Processes",
    "subcategory": "Levy processes",
    "difficulty": "hard",
    "questionType": "counterexample_recognition",
    "prompt": "Can a Lévy process $X$ with $X_0=0$ have $X_1$ uniform on $[0,1]$?",
    "answers": [
      "Yes, by taking independent uniform increments.",
      "No: a sum of $n$ bounded i.i.d. increments has variance tending to $0$ as $n$ grows.",
      "Yes, because every law is the law of some Lévy process at time $1$.",
      "No, because $X_1$ must be normal or Poisson."
    ],
    "correctAnswer": 1,
    "explanation": "For each $n$, $X_1$ is a sum of $n$ i.i.d. increments $Y$. If $0\\le X_1\\le1$ almost surely, each $Y$ lies in $[0,1/n]$ almost surely; otherwise all $n$ increments could simultaneously exceed $1/n$, or all be negative, with positive probability. Hence $\\operatorname{Var}(Y)\\le\\frac1{4n^2}$ and $\\operatorname{Var}(X_1)\\le\\frac1{4n}$ for every $n$, so $X_1$ would be constant. The uniform law has variance $\\frac1{12}$. Laws of $X_1$ must be infinitely divisible.",
    "objectiveIds": [
      "lo-stochastic-processes-levy-processes"
    ],
    "knowledgeIds": [
      "result-infinite-divisibility"
    ],
    "hints": [
      "Write $X$ at time $1$ as a sum of $n$ i.i.d. increments.",
      "What bound must each increment satisfy if the sum is bounded?"
    ],
    "familyId": "s3b-process-bounded-increment-law"
  },
  {
    "id": "s3b-process-brownian-at-poisson-times",
    "category": "Stochastic Processes",
    "subcategory": "Levy processes",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $W$ be standard Brownian motion and $N$ an independent Poisson process of rate $2$. For $X_t=W_{N_t}$, which statement is correct?",
    "answers": [
      "$X$ has continuous paths.",
      "$X_1\\sim N(0,2)$.",
      "$P(X_1=0)=e^{-2}$.",
      "$P(X_1=0)=0$."
    ],
    "correctAnswer": 2,
    "explanation": "Between Poisson events $X$ is constant, and at each event it jumps by an independent $N(0,1)$ increment, so $X$ is a compound Poisson process. The event $X_1=0$ has probability $P(N_1=0)=e^{-2}$, because any positive number of normal jumps has a continuous sum. Although $\\operatorname{Var}(X_1)=E[N_1]=2$, the law is a mixture with an atom at $0$, not $N(0,2)$.",
    "objectiveIds": [
      "lo-stochastic-processes-levy-processes"
    ],
    "knowledgeIds": [
      "result-compound-poisson"
    ],
    "hints": [
      "Describe the path between consecutive Poisson events.",
      "Condition on the number of events by time $1$."
    ],
    "familyId": "s3b-process-brownian-at-poisson-times"
  },
  {
    "id": "s3b-process-race-of-streams",
    "category": "Stochastic Processes",
    "subcategory": "Poisson processes",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Independent Poisson processes of type $A$ and type $B$ events have rates $2$ and $3$. What is the probability that exactly two type $A$ events occur before the first type $B$ event?",
    "answers": [
      "$12/125$",
      "$4/25$",
      "$18/125$",
      "$36/125$"
    ],
    "correctAnswer": 0,
    "explanation": "In the merged process of rate $5$, each event is independently of type $A$ with probability $\\frac25$ and of type $B$ with probability $\\frac35$. The required order is $A$, $A$, $B$, with probability $(\\frac25)^2\\cdot\\frac35=\\frac{12}{125}$. The value $\\frac4{25}$ is the probability of at least two type $A$ events before the first $B$.",
    "objectiveIds": [
      "lo-poisson-superposition-inspection"
    ],
    "knowledgeIds": [
      "result-poisson-superposition"
    ],
    "hints": [
      "Merge the streams and look only at the order of types.",
      "“Exactly two” also fixes the type of the third event."
    ],
    "familyId": "s3b-process-race-of-streams"
  },
  {
    "id": "s3b-process-interval-around-inspection",
    "category": "Stochastic Processes",
    "subcategory": "Poisson processes",
    "difficulty": "hard",
    "questionType": "implication",
    "prompt": "Events follow a rate-$\\lambda$ Poisson process. At a fixed time $t$, let $L_t$ be the length of the interval between the last event before $t$ (or time $0$ if there is none) and the next event after $t$. What is $\\lim_{t\\to\\infty}E[L_t]$?",
    "answers": [
      "$1/\\lambda$",
      "$1/(2\\lambda)$",
      "$3/\\lambda$",
      "$2/\\lambda$"
    ],
    "correctAnswer": 3,
    "explanation": "By independent increments the time from $t$ to the next event is $\\operatorname{Exp}(\\lambda)$, with mean $1/\\lambda$. Looking back, the time since the last event exceeds $s<t$ exactly when there is no event in $(t-s,t]$, which has probability $e^{-\\lambda s}$, so its mean is $\\int_0^te^{-\\lambda s}\\,ds=\\frac{1-e^{-\\lambda t}}\\lambda$. The sum tends to $\\frac2\\lambda$. A fixed time is more likely to fall in a long gap, so the covering gap is longer on average than a typical one.",
    "objectiveIds": [
      "lo-poisson-superposition-inspection"
    ],
    "knowledgeIds": [
      "result-poisson-inspection"
    ],
    "hints": [
      "Split the interval at time $t$.",
      "Compute the backward part from the probability of no recent event."
    ],
    "familyId": "s3b-process-interval-around-inspection"
  },
  {
    "id": "s3b-process-time-varying-rate",
    "category": "Stochastic Processes",
    "subcategory": "Poisson processes",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "Events form an inhomogeneous Poisson process with rate $\\lambda(t)=2t$ for $t\\ge0$. What is the probability of no event in $(1,2]$?",
    "answers": [
      "$e^{-2}$",
      "$e^{-3}$",
      "$e^{-4}$",
      "$3e^{-3}$"
    ],
    "correctAnswer": 1,
    "explanation": "The count in $(1,2]$ is Poisson with mean $\\int_1^22t\\,dt=4-1=3$, so the probability of zero events is $e^{-3}$. Using the rate at the left or right endpoint alone gives $e^{-2}$ or $e^{-4}$. The value $3e^{-3}$ is the probability of exactly one event.",
    "objectiveIds": [
      "lo-stochastic-processes-poisson-processes"
    ],
    "knowledgeIds": [
      "result-inhomogeneous-poisson"
    ],
    "hints": [
      "Find the expected count by integrating the rate.",
      "Then use the Poisson probability of zero."
    ],
    "familyId": "s3b-process-time-varying-rate"
  },
  {
    "id": "s3b-process-reflected-information",
    "category": "Stochastic Processes",
    "subcategory": "Filtrations",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $S$ be a simple symmetric walk from $0$ and $\\mathcal G_n=\\sigma(|S_1|,\\ldots,|S_n|)$. Which statement about $S$ and $\\mathcal G$ is correct for $n\\ge1$?",
    "answers": [
      "$S_n$ is $\\mathcal G_n$-measurable.",
      "$|S_n|$ is not $\\mathcal G_n$-measurable.",
      "$S_n$ is not $\\mathcal G_n$-measurable, and $E[S_n\\mid\\mathcal G_n]=0$.",
      "$E[S_n\\mid\\mathcal G_n]=|S_n|$."
    ],
    "correctAnswer": 2,
    "explanation": "The paths $S$ and $-S$ have the same law and produce the same absolute values. Hence $E[S_n\\mid\\mathcal G_n]=E[-S_n\\mid\\mathcal G_n]$, so the conditional mean is $0$. If $S_n$ were $\\mathcal G_n$-measurable it would equal its conditional mean and vanish almost surely. That is false: $P(S_1=\\pm1)=1$, and $P(S_n\\ne0)>0$ for every $n\\ge1$. The smaller filtration records distance but never the sign.",
    "objectiveIds": [
      "lo-stochastic-processes-filtrations"
    ],
    "knowledgeIds": [
      "def-adapted-process",
      "def-conditional-expectation"
    ],
    "hints": [
      "Compare the observations produced by a path and by its reflection.",
      "What would measurability imply for the conditional expectation?"
    ],
    "familyId": "s3b-process-reflected-information"
  },
  {
    "id": "s3b-process-graph-return-time",
    "category": "Stochastic Processes",
    "subcategory": "Markov chains",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Vertices $A$, $B$, $C$ form a triangle and vertex $D$ is joined only to $A$. A walker moves at each step to a uniformly chosen neighbour. Starting from $D$, what is the expected number of steps to first return to $D$?",
    "answers": [
      "$4$",
      "$8$",
      "$7$",
      "$2$"
    ],
    "correctAnswer": 1,
    "explanation": "For a random walk on a connected graph, the stationary probability of a vertex is its degree divided by the sum of degrees. The degrees of $A$, $B$, $C$, $D$ are $3$, $2$, $2$, $1$, with sum $8$, so $\\pi_D=\\frac18$. For an irreducible finite chain the expected return time to a state is $1/\\pi$, giving $8$. A uniform stationary law would give $4$, but it is not stationary because the degrees differ.",
    "objectiveIds": [
      "lo-stochastic-processes-markov-chains"
    ],
    "knowledgeIds": [
      "result-graph-walk-return"
    ],
    "hints": [
      "Find the stationary law from the vertex degrees.",
      "Relate the stationary probability to the mean return time."
    ],
    "familyId": "s3b-process-graph-return-time"
  },
  {
    "id": "s3b-process-time-versus-visits",
    "category": "Stochastic Processes",
    "subcategory": "Continuous-time Markov chains",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "A two-state chain leaves state $0$ at rate $1$ and state $1$ at rate $4$, always jumping to the other state. In the long run, what fraction of time and what fraction of visits belong to state $0$?",
    "answers": [
      "$4/5$ of the time and $1/2$ of the visits",
      "$1/2$ of the time and $1/2$ of the visits",
      "$1/5$ of the time and $1/2$ of the visits",
      "$4/5$ of the time and $4/5$ of the visits"
    ],
    "correctAnswer": 0,
    "explanation": "Visits alternate, so half of them are to state $0$. The mean stay is $1$ in state $0$ and $\\frac14$ in state $1$, so the fraction of time in state $0$ is $\\frac1{1+1/4}=\\frac45$. The stationary law of the chain weights the visit frequencies by mean holding times. It differs from the stationary law of the jump chain whenever the exit rates differ.",
    "objectiveIds": [
      "lo-stochastic-processes-continuous-time-markov-chains"
    ],
    "knowledgeIds": [
      "result-jump-chain-time-average"
    ],
    "hints": [
      "Count visits by looking only at the sequence of states.",
      "Weight each visit by its average duration."
    ],
    "familyId": "s3b-process-time-versus-visits"
  }
] satisfies MultipleChoiceQuestion[];
