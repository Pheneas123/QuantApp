import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3a-calc-weak-coupling",
    "category": "Stochastic Calculus",
    "subcategory": "Strong and weak solutions",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "On a product space let $W^1,W^2$ be independent standard Brownian motions and set $X^i=W^i$. Both pairs solve $dX_t=dW_t$, $X_0=0$. For fixed $t>0$, what does $P(X_t^1=X_t^2)=0$ imply about uniqueness?",
    "answers": [
      "Pathwise uniqueness fails for this SDE.",
      "Uniqueness in law fails for this SDE.",
      "Strong existence fails for this SDE.",
      "It violates neither pathwise uniqueness nor uniqueness in law; the driving Brownian motions differ."
    ],
    "correctAnswer": 3,
    "explanation": "The two solution processes have the same Brownian law. Their difference at time $t$ is $N(0,2t)$, so equality has probability zero. Pathwise uniqueness compares solutions with the same initial condition and the same driving Brownian motion on the same space. For that comparison the integral equation forces $X_t=W_t$, so this SDE has strong existence and pathwise uniqueness.",
    "objectiveIds": [
      "lo-stochastic-calculus-strong-and-weak-solutions"
    ],
    "knowledgeIds": [
      "def-sde-uniqueness-notions"
    ],
    "hints": [
      "Check whether the drivers being compared are the same process.",
      "Write the integral equation for a prescribed driver."
    ],
    "familyId": "s3a-calc-weak-coupling"
  },
  {
    "id": "s3a-calc-local-explosion",
    "category": "Stochastic Calculus",
    "subcategory": "Existence and uniqueness",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Consider the degenerate SDE $dX_t=X_t^2\\,dt+0\\,dW_t$, $X_0=1$, on the real line. The coefficients are locally Lipschitz. What is the maximal solution?",
    "answers": [
      "$X_t=e^t$ for all $t\\ge0$.",
      "$X_t=(1-t)^{-1}$ for $0\\le t<1$, exploding at time $1$.",
      "$X_t=(1+t)^{-1}$ for all $t\\ge0$.",
      "There are multiple solutions before time $1$ because the drift is not globally Lipschitz."
    ],
    "correctAnswer": 1,
    "explanation": "Separating the ODE gives $d(1/X_t)/dt=-1$, hence $X_t=1/(1-t)$ until explosion. It tends to infinity as $t$ increases to one, so it cannot extend as a finite continuous real solution through that time. Local Lipschitz continuity ensures local uniqueness, not global nonexplosion. The drift fails the linear-growth condition in the standard global theorem.",
    "objectiveIds": [
      "lo-stochastic-calculus-existence-and-uniqueness"
    ],
    "knowledgeIds": [
      "thm-global-strong-sde"
    ],
    "hints": [
      "Treat the zero diffusion coefficient as an ODE.",
      "Differentiate the reciprocal until it reaches zero."
    ],
    "familyId": "s3a-calc-local-explosion"
  },
  {
    "id": "s3a-calc-forward-variable-diffusion",
    "category": "Stochastic Calculus",
    "subcategory": "Kolmogorov equations",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "The diffusion $dX_t=\\sqrt{2(1+X_t^2)}\\,dW_t$ has formal generator $Lf(x)=(1+x^2)f''(x)$. Assuming a smooth transition density $p(t,x,y)$ and valid integrations by parts with compactly supported tests, which is its forward equation in $y$?",
    "answers": [
      "$\\partial_t p=(1+y^2)\\partial_{yy}p$.",
      "$\\partial_t p=\\partial_y[(1+y^2)p]$.",
      "$\\partial_t p=\\partial_{yy}[(1+y^2)p]$.",
      "$\\partial_t p=-\\partial_{yy}[(1+y^2)p]$."
    ],
    "correctAnswer": 2,
    "explanation": "For a compactly supported smooth test function $f$, the weak forward equation is $\\partial_t\\int f(y)p\\,dy=\\int (1+y^2)f''(y)p\\,dy$. Integrating by parts twice transfers both derivatives to $(1+y^2)p$, with positive sign. Expanding gives $(1+y^2)p_{yy}+4yp_y+2p$. Leaving the coefficient outside loses its derivative terms.",
    "objectiveIds": [
      "lo-stochastic-calculus-kolmogorov-equations",
      "lo-stochastic-calculus-infinitesimal-generators"
    ],
    "knowledgeIds": [
      "result-diffusion-adjoint"
    ],
    "hints": [
      "Pair the generator with a compactly supported test function.",
      "Transfer both derivatives onto the coefficient times the density."
    ],
    "familyId": "s3a-calc-forward-variable-diffusion"
  },
  {
    "id": "s3a-calc-drift-martingale-problem",
    "category": "Stochastic Calculus",
    "subcategory": "Martingale problems",
    "difficulty": "hard",
    "questionType": "implication",
    "prompt": "Let $X_t=t+W_t$, with $W$ standard Brownian motion in its usual augmented natural filtration. A claim says $X$ solves the zero-drift Brownian martingale problem with $Lf=f''/2$ and $X_0=0$. Take $f\\in C_c^\\infty(\\mathbb R)$ equal to $x$ on $[-R,R]$, $R>0$, and $\\tau_R=\\inf\\{t:|X_t|\\ge R\\}$. Which observation refutes the claim?",
    "answers": [
      "The stopped compensated test is $X_{t\\wedge\\tau_R}$ and has expectation $E[t\\wedge\\tau_R]>0$ for every $t>0$.",
      "The stopped test has mean zero because every continuous process is a martingale.",
      "The claim is valid because $X$ has quadratic variation $t$.",
      "The claim is valid because stopping removes deterministic drift."
    ],
    "correctAnswer": 0,
    "explanation": "Up to exit, $f(x)=x$ and $f''(x)=0$, so the claimed compensated process is $X_{t\\wedge\\tau_R}$. Bounded-time optional sampling gives $E[W_{t\\wedge\\tau_R}]=0$ and hence mean $E[t\\wedge\\tau_R]>0$: continuity and $X_0=0$ imply $\\tau_R>0$ a.s. A martingale starting at zero would have zero mean. The correct generator has the extra drift term $f'$.",
    "objectiveIds": [
      "lo-stochastic-calculus-martingale-problems"
    ],
    "knowledgeIds": [
      "def-martingale-problem"
    ],
    "hints": [
      "Choose a compact test that behaves linearly until exit.",
      "Compute the expectation of the stopped drift and Brownian parts separately."
    ],
    "familyId": "s3a-calc-drift-martingale-problem"
  },
  {
    "id": "s3a-calc-random-sign-brownian",
    "category": "Stochastic Calculus",
    "subcategory": "Continuous martingales",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $W$ be standard Brownian motion in its usual augmented natural filtration. Define $h(x)=1$ for $x\\ge0$ and $h(x)=-1$ for $x<0$, and $M_t=\\int_0^t h(W_s)\\,dW_s$. Which conclusion follows?",
    "answers": [
      "$M$ is not a martingale because the integrand is random.",
      "$M$ has finite variation because its integrand is bounded.",
      "$M$ is Brownian only if the integrand is independent of $W$.",
      "$M$ is standard Brownian motion in this filtration by Lévy’s characterisation."
    ],
    "correctAnswer": 3,
    "explanation": "The continuous adapted $W$ is predictable, so the Borel composition $h(W)$ is predictable. Its square is exactly one, including at zero. On every finite horizon it has finite expected energy. Thus $M$ is a continuous martingale with $M_0=0$ and quadratic variation $[M]_t=\\int_0^t h(W_s)^2\\,ds=t$. Lévy’s characterisation gives Brownian motion relative to the same filtration, without independence of the integrand.",
    "objectiveIds": [
      "lo-stochastic-calculus-continuous-martingales"
    ],
    "knowledgeIds": [
      "thm-levy-characterisation"
    ],
    "hints": [
      "Check predictability and squared energy of the integrand.",
      "Use the bracket to apply a characterisation theorem."
    ],
    "familyId": "s3a-calc-random-sign-brownian"
  }
] satisfies MultipleChoiceQuestion[];
