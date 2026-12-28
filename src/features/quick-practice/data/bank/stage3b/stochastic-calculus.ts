import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3b-calc-conditional-square",
    "category": "Stochastic Calculus",
    "subcategory": "Brownian motion properties",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For standard Brownian motion in its natural filtration, what is $E[W_5^2\\mid\\mathcal F_2]$ when the observed value of $W_2$ is $3$?",
    "answers": [
      "$9$",
      "$14$",
      "$12$",
      "$5$"
    ],
    "correctAnswer": 2,
    "explanation": "Write $W_5=W_2+Z$ with $Z\\sim N(0,3)$ independent of $\\mathcal F_2$. Then $E[W_5^2\\mid\\mathcal F_2]=W_2^2+3=9+3=12$. The value $9$ would follow if $W^2$ were a martingale; it is $W_t^2-t$ that is one. Adding $5$ instead of $3$ counts variance accumulated before time $2$, which is already known.",
    "objectiveIds": [
      "lo-stochastic-calculus-brownian-motion-properties"
    ],
    "knowledgeIds": [
      "result-brownian-conditional-functionals"
    ],
    "hints": [
      "Split the later value into a known part and an independent increment.",
      "Use the variance of the increment only."
    ],
    "familyId": "s3b-calc-conditional-square"
  },
  {
    "id": "s3b-calc-conditional-exponential",
    "category": "Stochastic Calculus",
    "subcategory": "Brownian motion properties",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For standard Brownian motion in its natural filtration, what is $E[e^{W_3}\\mid\\mathcal F_1]$?",
    "answers": [
      "$e^{W_1+1}$",
      "$e^{W_1}$",
      "$e^{W_1+2}$",
      "$e^{W_1+3/2}$"
    ],
    "correctAnswer": 0,
    "explanation": "With $W_3=W_1+Z$ and $Z\\sim N(0,2)$ independent of $\\mathcal F_1$, the conditional expectation is $e^{W_1}E[e^Z]=e^{W_1+2/2}=e^{W_1+1}$. Omitting the factor $E[e^Z]$ gives $e^{W_1}$ and ignores convexity. The compensated process $e^{W_t-t/2}$ is the martingale.",
    "objectiveIds": [
      "lo-stochastic-calculus-brownian-motion-properties"
    ],
    "knowledgeIds": [
      "result-brownian-conditional-functionals"
    ],
    "hints": [
      "Take out the factor known at time $1$.",
      "Recall the exponential moment of a centred normal increment."
    ],
    "familyId": "s3b-calc-conditional-exponential"
  },
  {
    "id": "s3b-calc-square-root-drift-nonuniqueness",
    "category": "Stochastic Calculus",
    "subcategory": "Existence and uniqueness",
    "difficulty": "medium",
    "questionType": "counterexample_recognition",
    "prompt": "Consider $dX_t=3X_t^{2/3}\\,dt+0\\,dW_t$ with $X_0=0$, using the real cube root. Which statement is correct?",
    "answers": [
      "The zero process is the only solution.",
      "No solution exists, because the drift is not Lipschitz at $0$.",
      "Every solution explodes in finite time.",
      "Both $X_t=0$ and $X_t=t^3$ are solutions."
    ],
    "correctAnswer": 3,
    "explanation": "For $X_t=t^3$, $X_t'=3t^2=3(t^3)^{2/3}$ and $X_0=0$; the zero process also satisfies the equation. The drift is continuous but its slope is unbounded near $0$, so it is not Lipschitz there and uniqueness can fail. Failure of a sufficient condition does not by itself rule out existence.",
    "objectiveIds": [
      "lo-sde-uniqueness-beyond-lipschitz"
    ],
    "knowledgeIds": [
      "result-sde-lipschitz-failure"
    ],
    "hints": [
      "Test the constant solution first.",
      "Look for a power of $t$ that satisfies the equation."
    ],
    "familyId": "s3b-calc-square-root-drift-nonuniqueness"
  },
  {
    "id": "s3b-calc-square-root-diffusion-uniqueness",
    "category": "Stochastic Calculus",
    "subcategory": "Existence and uniqueness",
    "difficulty": "hard",
    "questionType": "implication",
    "prompt": "For $dX_t=\\sqrt{|X_t|}\\,dW_t$, $X_0=1$, the coefficient is not Lipschitz at $0$. What does the one-dimensional Yamada–Watanabe uniqueness criterion give?",
    "answers": [
      "Pathwise uniqueness fails once $X$ reaches $0$.",
      "Pathwise uniqueness holds, because $|\\sqrt{|x|}-\\sqrt{|y|}|\\le|x-y|^{1/2}$.",
      "Uniqueness in law holds, but pathwise uniqueness fails.",
      "Nothing, because the criterion requires a Lipschitz diffusion coefficient."
    ],
    "correctAnswer": 1,
    "explanation": "In one dimension, pathwise uniqueness holds if the drift is Lipschitz and $|\\sigma(x)-\\sigma(y)|\\le h(|x-y|)$ with $h$ increasing, $h(0)=0$ and $\\int_{0+}h(u)^{-2}\\,du=\\infty$. Here $h(u)=\\sqrt u$ gives $\\int_{0+}du/u=\\infty$. The Lipschitz condition is sufficient, not necessary. After reaching $0$ the unique solution stays there. The analogous relaxation for the drift is false.",
    "objectiveIds": [
      "lo-sde-uniqueness-beyond-lipschitz"
    ],
    "knowledgeIds": [
      "result-sde-lipschitz-failure",
      "def-sde-uniqueness-notions"
    ],
    "hints": [
      "Find the modulus of continuity of the square root.",
      "Check whether the integral of $1/h^2$ diverges at zero."
    ],
    "familyId": "s3b-calc-square-root-diffusion-uniqueness"
  },
  {
    "id": "s3b-calc-represent-squared-terminal",
    "category": "Stochastic Calculus",
    "subcategory": "Martingale representation",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In the usual augmented natural Brownian filtration on $[0,T]$, write $W_T^2=c+\\int_0^TH_s\\,dW_s$. What are $c$ and $H_s$?",
    "answers": [
      "$0$ and $2W_s$",
      "$T$ and $W_s$",
      "$T$ and $2W_s$",
      "$T$ and $2W_T$"
    ],
    "correctAnswer": 2,
    "explanation": "Itô’s formula gives $W_T^2=T+2\\int_0^TW_s\\,dW_s$, so $c=E[W_T^2]=T$ and $H_s=2W_s$. The integrand must be predictable: $2W_T$ uses information from the terminal time. As a check, the isometry gives $\\operatorname{Var}(W_T^2)=4\\int_0^Ts\\,ds=2T^2$, the correct variance.",
    "objectiveIds": [
      "lo-stochastic-calculus-martingale-representation"
    ],
    "knowledgeIds": [
      "thm-martingale-representation",
      "thm-ito-formula"
    ],
    "hints": [
      "Apply Itô’s formula to the square.",
      "The constant must equal the expectation."
    ],
    "familyId": "s3b-calc-represent-squared-terminal"
  },
  {
    "id": "s3b-calc-representation-needs-filtration",
    "category": "Stochastic Calculus",
    "subcategory": "Martingale representation",
    "difficulty": "medium",
    "questionType": "counterexample_recognition",
    "prompt": "Let $W$ and $B$ be independent standard Brownian motions and let $\\mathcal F$ be their joint augmented filtration. Can $B_T$ be written as $c+\\int_0^TH_s\\,dW_s$ with $H$ predictable for $\\mathcal F$ and square-integrable?",
    "answers": [
      "Yes, because $B_T$ is square-integrable.",
      "Yes, with $H_s=1$.",
      "No, because $B_T$ is not $\\mathcal F_T$-measurable.",
      "No, because $E[B_T\\int_0^TH_s\\,dW_s]=0$ for every such $H$."
    ],
    "correctAnswer": 3,
    "explanation": "Taking expectations forces $c=0$. Since $[B,W]=0$, the product of the martingales $B$ and $\\int H\\,dW$ has expectation zero. If $B_T=\\int_0^TH_s\\,dW_s$, then $E[B_T^2]=0$, which contradicts $E[B_T^2]=T$. The representation theorem holds in the filtration generated by $W$; here a second integral against $B$ is needed.",
    "objectiveIds": [
      "lo-stochastic-calculus-martingale-representation"
    ],
    "knowledgeIds": [
      "thm-martingale-representation",
      "thm-stochastic-integral-brackets"
    ],
    "hints": [
      "Compute the covariance between $B$ and an integral against $W$.",
      "What would equality imply for the second moment of $B$ at time $T$?"
    ],
    "familyId": "s3b-calc-representation-needs-filtration"
  },
  {
    "id": "s3b-calc-discounted-quadratic-payoff",
    "category": "Stochastic Calculus",
    "subcategory": "Feynman-Kac",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For constant $r$ and $t\\le T$, which function of at most quadratic growth in $x$ solves $u_t+\\frac12u_{xx}-ru=0$ with $u(T,x)=x^2$?",
    "answers": [
      "$e^{-r(T-t)}(x^2+T-t)$",
      "$e^{-r(T-t)}x^2$",
      "$e^{r(T-t)}(x^2+T-t)$",
      "$x^2+T-t$"
    ],
    "correctAnswer": 0,
    "explanation": "The representation is $u(t,x)=E[e^{-r(T-t)}(x+W_{T-t})^2]=e^{-r(T-t)}(x^2+T-t)$. Directly, with $D=e^{-r(T-t)}$: $u_t=ru-D$ and $\\frac12u_{xx}=D$, so $u_t+\\frac12u_{xx}-ru=0$. Dropping $T-t$ omits the variance, and reversing the sign of $r$ turns discounting into growth.",
    "objectiveIds": [
      "lo-stochastic-calculus-feynman-kac"
    ],
    "knowledgeIds": [
      "result-feynman-kac-extensions"
    ],
    "hints": [
      "Write the solution as a discounted expectation.",
      "Compute the second moment of a shifted normal variable."
    ],
    "familyId": "s3b-calc-discounted-quadratic-payoff"
  },
  {
    "id": "s3b-calc-running-cost",
    "category": "Stochastic Calculus",
    "subcategory": "Feynman-Kac",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $u(t,x)=E[\\int_t^TW_s^2\\,ds\\mid W_t=x]$ for $t\\le T$. Which formula and equation are correct?",
    "answers": [
      "$u=x^2(T-t)$, with $u_t+\\frac12u_{xx}+x^2=0$",
      "$u=x^2(T-t)+\\frac12(T-t)^2$, with $u_t+\\frac12u_{xx}=0$",
      "$u=x^2(T-t)+\\frac12(T-t)^2$, with $u_t+\\frac12u_{xx}+x^2=0$",
      "$u=x^2(T-t)+(T-t)^2$, with $u_t+\\frac12u_{xx}+x^2=0$"
    ],
    "correctAnswer": 2,
    "explanation": "For $s\\ge t$, $E[W_s^2\\mid W_t=x]=x^2+(s-t)$. Integrating from $t$ to $T$ gives $u=x^2(T-t)+\\frac12(T-t)^2$. Then $u_t=-x^2-(T-t)$ and $\\frac12u_{xx}=T-t$, so $u_t+\\frac12u_{xx}=-x^2$. A running cost appears as a source term, and the terminal value is $u(T,x)=0$.",
    "objectiveIds": [
      "lo-stochastic-calculus-feynman-kac"
    ],
    "knowledgeIds": [
      "result-feynman-kac-extensions"
    ],
    "hints": [
      "Move the conditional expectation inside the time integral.",
      "Differentiate the result to find the source term."
    ],
    "familyId": "s3b-calc-running-cost"
  },
  {
    "id": "s3b-calc-drifted-exit-probability",
    "category": "Stochastic Calculus",
    "subcategory": "Infinitesimal generators",
    "difficulty": "hard",
    "questionType": "short_calculation",
    "prompt": "Let $X_t=t+W_t$, with generator $Lf=f'+\\frac12f''$. What is the probability that $X$ reaches $1$ before $-1$?",
    "answers": [
      "$\\frac12$",
      "$\\frac1{1+e^{-1}}$",
      "$1-e^{-2}$",
      "$\\frac1{1+e^{-2}}$"
    ],
    "correctAnswer": 3,
    "explanation": "Solve $Lf=0$: $f(x)=e^{-2x}$ works, since $-2e^{-2x}+\\frac12\\cdot4e^{-2x}=0$. The stopped process $f(X_{t\\wedge\\tau})$ is a bounded martingale, so $1=pe^{-2}+(1-p)e^2$. Hence $p=\\frac{e^2-1}{e^2-e^{-2}}=\\frac1{1+e^{-2}}\\approx0.881$. Without drift the answer would be $\\frac12$. The value $1-e^{-2}$ is the probability of never reaching $-1$ at all.",
    "objectiveIds": [
      "lo-generator-applications"
    ],
    "knowledgeIds": [
      "result-scale-function"
    ],
    "hints": [
      "Find a nonconstant function annihilated by the generator.",
      "Stop the resulting martingale at the first exit."
    ],
    "familyId": "s3b-calc-drifted-exit-probability"
  },
  {
    "id": "s3b-calc-read-coefficients",
    "category": "Stochastic Calculus",
    "subcategory": "Infinitesimal generators",
    "difficulty": "easy",
    "questionType": "concept_identification",
    "prompt": "A diffusion on $(0,\\infty)$ has generator $Lf(x)=3xf'(x)+2x^2f''(x)$. Which SDE has this generator?",
    "answers": [
      "$dX_t=3X_t\\,dt+2X_t\\,dW_t$",
      "$dX_t=3X_t\\,dt+2X_t^2\\,dW_t$",
      "$dX_t=3X_t\\,dt+4X_t\\,dW_t$",
      "$dX_t=3X_t\\,dt+\\sqrt2\\,X_t\\,dW_t$"
    ],
    "correctAnswer": 0,
    "explanation": "For $dX=b(X)\\,dt+\\sigma(X)\\,dW$ the generator is $bf'+\\frac12\\sigma^2f''$. Thus $b=3x$ and $\\frac12\\sigma^2=2x^2$, so $\\sigma=2x$, up to a sign that does not affect the law. Forgetting the factor $\\frac12$ gives $\\sqrt2x$, and treating the coefficient of $f''$ as $\\sigma$ gives $2x^2$.",
    "objectiveIds": [
      "lo-stochastic-calculus-infinitesimal-generators"
    ],
    "knowledgeIds": [
      "def-infinitesimal-generator"
    ],
    "hints": [
      "Match the first-derivative coefficient first.",
      "Solve for the diffusion coefficient, including the one-half factor."
    ],
    "familyId": "s3b-calc-read-coefficients"
  },
  {
    "id": "s3b-calc-quartic-potential-density",
    "category": "Stochastic Calculus",
    "subcategory": "Kolmogorov equations",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For $dX_t=-X_t^3\\,dt+dW_t$, setting the time derivative in the forward equation to zero gives $\\frac12p''+(x^3p)'=0$. Which function is proportional to the stationary density?",
    "answers": [
      "$e^{-x^4/4}$",
      "$e^{-x^4/2}$",
      "$e^{-x^2}$",
      "$e^{x^4/2}$"
    ],
    "correctAnswer": 1,
    "explanation": "Integrating once gives $\\frac12p'+x^3p=k$. An integrable density with vanishing flux at infinity has $k=0$, so $p'/p=-2x^3$ and $p\\propto e^{-x^4/2}$. The factor $2$ comes from the noise term $\\frac12p''$. Using the drift without it gives $e^{-x^4/4}$, while $e^{-x^2}$ belongs to the linear drift $-x$.",
    "objectiveIds": [
      "lo-kolmogorov-solutions"
    ],
    "knowledgeIds": [
      "result-stationary-density"
    ],
    "hints": [
      "Integrate the stationary equation once.",
      "Use decay at infinity to fix the constant flux."
    ],
    "familyId": "s3b-calc-quartic-potential-density"
  },
  {
    "id": "s3b-calc-backward-in-starting-point",
    "category": "Stochastic Calculus",
    "subcategory": "Kolmogorov equations",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "For $X_s=x+s+W_s$, let $v(\\tau,x)=P(X_\\tau>0)$ with $\\tau>0$ the elapsed time. Which formula and equation are correct?",
    "answers": [
      "$v=\\Phi(\\frac{x+\\tau}{\\sqrt\\tau})$, with $v_\\tau=-v_x+\\frac12v_{xx}$",
      "$v=\\Phi(\\frac x{\\sqrt\\tau})$, with $v_\\tau=\\frac12v_{xx}$",
      "$v=\\Phi(\\frac{x+\\tau}{\\sqrt\\tau})$, with $v_\\tau=v_x+\\frac12v_{xx}$",
      "$v=\\Phi(\\frac{x+\\tau}\\tau)$, with $v_\\tau=v_x+\\frac12v_{xx}$"
    ],
    "correctAnswer": 2,
    "explanation": "Since $X_\\tau\\sim N(x+\\tau,\\tau)$, $v=\\Phi(\\frac{x+\\tau}{\\sqrt\\tau})$. As a function of the starting point it satisfies the backward equation $v_\\tau=Lv$ with $L=\\partial_x+\\frac12\\partial_{xx}$. The version with $-v_x$ has the sign of the forward equation, which governs the density in the terminal variable, not a probability as a function of the start.",
    "objectiveIds": [
      "lo-kolmogorov-solutions"
    ],
    "knowledgeIds": [
      "result-backward-equation"
    ],
    "hints": [
      "Find the normal law of the terminal value.",
      "Which variable does the generator act on here?"
    ],
    "familyId": "s3b-calc-backward-in-starting-point"
  },
  {
    "id": "s3b-calc-coefficients-from-martingales",
    "category": "Stochastic Calculus",
    "subcategory": "Martingale problems",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "A continuous process $X$ is such that $X_t-2t$ and $X_t^2-\\int_0^t(4X_s+9)\\,ds$ are martingales. If $X$ solves the martingale problem for $Lf=bf'+\\frac12af''$ with constants $a,b$, extended to these two functions, what are $b$ and $a$?",
    "answers": [
      "$2$ and $9$",
      "$4$ and $9$",
      "$2$ and $9/2$",
      "$2$ and $18$"
    ],
    "correctAnswer": 0,
    "explanation": "For $f(x)=x$, $Lf=b$, so $b=2$. For $f(x)=x^2$, $Lf=2bx+a=4x+9$, which confirms $b=2$ and gives $a=9$. The corresponding SDE is $dX_t=2\\,dt+3\\,dW_t$. The factor $\\frac12$ in $L$ cancels against $f''=2$, so no further halving or doubling is needed.",
    "objectiveIds": [
      "lo-stochastic-calculus-martingale-problems"
    ],
    "knowledgeIds": [
      "def-martingale-problem"
    ],
    "hints": [
      "Apply the operator to $x$.",
      "Apply it to $x$ squared and compare both terms."
    ],
    "familyId": "s3b-calc-coefficients-from-martingales"
  },
  {
    "id": "s3b-calc-volatility-survives-measure-change",
    "category": "Stochastic Calculus",
    "subcategory": "Girsanov theorem",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $W$ be a standard Brownian motion under $P$. Is there a probability $Q$ equivalent to $P$ on $\\mathcal F_T$, $T>0$, under which $(2W_t)_{t\\le T}$ is a standard Brownian motion?",
    "answers": [
      "Yes, using the density $e^{-W_T-T/2}$.",
      "Yes, by changing the drift suitably.",
      "Only if Novikov’s condition holds.",
      "No, because $[2W]_T=4T$ almost surely under every equivalent $Q$."
    ],
    "correctAnswer": 3,
    "explanation": "Quadratic variation is a limit in probability of sums of squared increments, and equivalent measures have the same limits in probability. Therefore $[2W]_T=4T$ under $Q$ as well as under $P$, whereas a standard Brownian motion has $[B]_T=T$. An equivalent change of measure can alter the drift but not the quadratic variation.",
    "objectiveIds": [
      "lo-stochastic-calculus-girsanov-theorem"
    ],
    "knowledgeIds": [
      "result-equivalent-measure-bracket",
      "thm-girsanov"
    ],
    "hints": [
      "Which path property characterises the scale of a Brownian motion?",
      "Does an equivalent measure change almost sure statements?"
    ],
    "familyId": "s3b-calc-volatility-survives-measure-change"
  },
  {
    "id": "s3b-calc-tilted-second-moment",
    "category": "Stochastic Calculus",
    "subcategory": "Girsanov theorem",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For standard Brownian motion and $T=2$, what is $E[W_T^2e^{W_T-T/2}]$?",
    "answers": [
      "$2$",
      "$6$",
      "$4$",
      "$6e$"
    ],
    "correctAnswer": 1,
    "explanation": "The factor $e^{W_T-T/2}$ is a density $dQ/dP$ under which $W_t=\\widetilde W_t+t$ with $\\widetilde W$ a $Q$-Brownian motion. Thus $W_2\\sim N(2,2)$ under $Q$, and the expectation is $E_Q[W_2^2]=2+2^2=6$. The value $2$ ignores the tilt, $4$ is the squared mean without the variance, and $6e$ omits the normalising factor $e^{-T/2}$.",
    "objectiveIds": [
      "lo-stochastic-calculus-girsanov-theorem"
    ],
    "knowledgeIds": [
      "thm-girsanov"
    ],
    "hints": [
      "Interpret the exponential factor as a change of measure.",
      "Find the mean and variance of the terminal value under the new measure."
    ],
    "familyId": "s3b-calc-tilted-second-moment"
  },
  {
    "id": "s3b-calc-strict-local-martingale",
    "category": "Stochastic Calculus",
    "subcategory": "Local martingales",
    "difficulty": "hard",
    "questionType": "counterexample_recognition",
    "prompt": "Let $B$ be a three-dimensional Brownian motion with $|B_0|=1$ and $M_t=1/|B_t|$. Given that $M$ is a continuous local martingale, $\\sup_tE[M_t^2]<\\infty$ and $E[M_t]\\to0$, which conclusion is correct?",
    "answers": [
      "$M$ is a true martingale, because it is bounded in $L^2$.",
      "$M$ is a submartingale.",
      "$M$ is a supermartingale but not a martingale, although it is bounded in $L^2$.",
      "The stated facts contradict each other."
    ],
    "correctAnswer": 2,
    "explanation": "$M$ is nonnegative with $M_0=1$, so Fatou’s lemma makes the local martingale a supermartingale. A true martingale would keep $E[M_t]=1$, but the means tend to $0$. A bound on $\\sup_tE[M_t^2]$ at fixed times gives uniform integrability of $(M_t)$, not of the values stopped at a localising sequence. Integrability of $\\sup_{s\\le t}M_s$ for each $t$ would suffice, and it must fail here.",
    "objectiveIds": [
      "lo-stochastic-calculus-local-martingales"
    ],
    "knowledgeIds": [
      "result-strict-local-martingale",
      "cor-nonnegative-local-martingale"
    ],
    "hints": [
      "What would a true martingale imply for its mean?",
      "Which family must be controlled to remove localisation?"
    ],
    "familyId": "s3b-calc-strict-local-martingale"
  },
  {
    "id": "s3b-calc-maximum-of-gaussian-martingale",
    "category": "Stochastic Calculus",
    "subcategory": "Continuous martingales",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $M_t=\\int_0^ts\\,dW_s$. Using $\\Phi(1)=0.8413$, what is $P(\\max_{0\\le t\\le3}M_t\\ge3)$?",
    "answers": [
      "$0.1587$",
      "$0.3174$",
      "$0.0833$",
      "$0.6826$"
    ],
    "correctAnswer": 1,
    "explanation": "The bracket is $[M]_t=\\int_0^ts^2\\,ds=t^3/3$, which is deterministic, with $[M]_3=9$. Thus $M_t=\\beta_{t^3/3}$ for a Brownian motion $\\beta$, and the maximum of $M$ over $[0,3]$ is the maximum of $\\beta$ over $[0,9]$. Reflection gives $2P(\\beta_9\\ge3)=2(1-\\Phi(1))=0.3174$. The value $0.1587$ is $P(M_3\\ge3)$ only.",
    "objectiveIds": [
      "lo-stochastic-calculus-continuous-martingales"
    ],
    "knowledgeIds": [
      "thm-dambis-dubins-schwarz",
      "result-brownian-reflection"
    ],
    "hints": [
      "Compute the quadratic variation of $M$.",
      "Transfer the maximum to a Brownian motion on a new time scale."
    ],
    "familyId": "s3b-calc-maximum-of-gaussian-martingale"
  },
  {
    "id": "s3b-calc-absolute-value-decomposition",
    "category": "Stochastic Calculus",
    "subcategory": "Semimartingales",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "For standard Brownian motion $W$ from $0$, how does $|W_t|$ decompose as a continuous semimartingale? Take $\\operatorname{sgn}(0)=-1$.",
    "answers": [
      "$\\int_0^t\\operatorname{sgn}(W_s)\\,dW_s+L_t$, with $L$ increasing only when $W=0$",
      "$\\int_0^t\\operatorname{sgn}(W_s)\\,dW_s$, with no further term",
      "$\\int_0^t\\operatorname{sgn}(W_s)\\,dW_s+\\frac t2$",
      "It has no such decomposition, because $|x|$ is not differentiable at $0$"
    ],
    "correctAnswer": 0,
    "explanation": "This is Tanaka’s formula. The second derivative of $|x|$ vanishes away from $0$ and is concentrated at $0$, so the correction is the local time $L$, a continuous increasing process that grows only on $\\{W=0\\}$. It cannot vanish: the integral has mean zero, so $E[L_t]=E|W_t|=\\sqrt{2t/\\pi}$. This is not linear in $t$, which also excludes $t/2$.",
    "objectiveIds": [
      "lo-stochastic-calculus-semimartingales"
    ],
    "knowledgeIds": [
      "result-tanaka"
    ],
    "hints": [
      "Where is the second derivative of $|x|$ concentrated?",
      "Compare expectations of both sides."
    ],
    "familyId": "s3b-calc-absolute-value-decomposition"
  },
  {
    "id": "s3b-calc-affine-sde-second-moment",
    "category": "Stochastic Calculus",
    "subcategory": "Stochastic differential equations",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $dX_t=dt+X_t\\,dW_t$ with $X_0=0$. What is $E[X_1^2]$?",
    "answers": [
      "$1$",
      "$e-2$",
      "$2(e-2)$",
      "$e-1$"
    ],
    "correctAnswer": 2,
    "explanation": "$E[X_t]=t$. By Itô’s formula, $d(X_t^2)=(2X_t+X_t^2)\\,dt+2X_t^2\\,dW_t$. With $m(t)=E[X_t^2]$ this gives $m'=m+2t$ and $m(0)=0$, whose solution is $m(t)=2(e^t-1-t)$. Hence $m(1)=2(e-2)\\approx1.437$. The value $1$ is $(E[X_1])^2$ and ignores the variance.",
    "objectiveIds": [
      "lo-stochastic-calculus-stochastic-differential-equations",
      "lo-ito-transform"
    ],
    "knowledgeIds": [
      "result-linear-sde-moments"
    ],
    "hints": [
      "Find the mean first.",
      "Derive a differential equation for the second moment."
    ],
    "familyId": "s3b-calc-affine-sde-second-moment"
  },
  {
    "id": "s3b-calc-skewed-ito-integral",
    "category": "Stochastic Calculus",
    "subcategory": "Ito integral",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For $I=\\int_0^1W_s\\,dW_s$, what are $\\operatorname{Var}(I)$ and the largest constant $c$ such that $I\\ge c$ almost surely?",
    "answers": [
      "$1/2$ and $-1/2$",
      "$1/2$; no such constant exists",
      "$1$ and $-1/2$",
      "$1/3$ and $0$"
    ],
    "correctAnswer": 0,
    "explanation": "The isometry gives $E[I^2]=\\int_0^1E[W_s^2]\\,ds=\\int_0^1s\\,ds=\\frac12$, and $E[I]=0$. Itô’s formula gives $I=\\frac12(W_1^2-1)\\ge-\\frac12$, and $W_1^2$ takes values arbitrarily near $0$. So $I$ is a shifted scaled chi-square variable, not normal. Only deterministic integrands guarantee a normal integral.",
    "objectiveIds": [
      "lo-stochastic-calculus-ito-integral"
    ],
    "knowledgeIds": [
      "thm-ito-isometry",
      "thm-ito-formula"
    ],
    "hints": [
      "Use the isometry for the variance.",
      "Find a closed form for the integral."
    ],
    "familyId": "s3b-calc-skewed-ito-integral"
  }
] satisfies MultipleChoiceQuestion[];
