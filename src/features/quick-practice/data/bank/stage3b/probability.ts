import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3b-prob-intersection-lower-bound",
    "category": "Probability",
    "subcategory": "Probability spaces",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Events satisfy $P(A)=0.7$, $P(B)=0.6$ and $P(C)=0.8$. Nothing is known about their dependence. What is the smallest possible value of $P(A\\cap B\\cap C)$?",
    "answers": [
      "$0$",
      "$0.336$",
      "$0.1$",
      "$0.6$"
    ],
    "correctAnswer": 2,
    "explanation": "The complements have probabilities $0.3$, $0.4$ and $0.2$. The union bound gives $P(A^c\\cup B^c\\cup C^c)\\le0.9$, so the intersection has probability at least $0.1$. Disjoint complements attain this, for example three disjoint subintervals of $[0,1]$ under the uniform law. The product $0.336$ assumes independence, and $0.6$ is the largest possible value.",
    "objectiveIds": [
      "lo-probability-probability-spaces"
    ],
    "knowledgeIds": [
      "def-probability-space"
    ],
    "hints": [
      "Rewrite the intersection using complements.",
      "Apply the union bound, then ask when it is an equality."
    ],
    "familyId": "s3b-prob-intersection-lower-bound"
  },
  {
    "id": "s3b-prob-two-branch-density",
    "category": "Probability",
    "subcategory": "Random variables",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $X$ be uniform on $(-1,2)$ and $Y=X^2$. What is the density of $Y$ on $0<y<1$ and on $1<y<4$, respectively?",
    "answers": [
      "$\\frac{1}{3\\sqrt y}$ and $\\frac{1}{6\\sqrt y}$",
      "$\\frac{1}{6\\sqrt y}$ and $\\frac{1}{6\\sqrt y}$",
      "$\\frac{1}{3\\sqrt y}$ and $\\frac{1}{3\\sqrt y}$",
      "$\\frac{1}{6\\sqrt y}$ and $\\frac{1}{3\\sqrt y}$"
    ],
    "correctAnswer": 0,
    "explanation": "For $0<y<1$ both roots $\\pm\\sqrt y$ lie in $(-1,2)$, so two branches contribute $2\\cdot\\frac13\\cdot\\frac1{2\\sqrt y}=\\frac1{3\\sqrt y}$. For $1<y<4$ only $+\\sqrt y$ lies in the support, giving $\\frac1{6\\sqrt y}$. The two pieces integrate to $2/3$ and $1/3$, which sum to one.",
    "objectiveIds": [
      "lo-probability-random-variables"
    ],
    "knowledgeIds": [
      "result-density-branches"
    ],
    "hints": [
      "For each $y$, list the preimages that lie inside the support of $X$.",
      "Add one Jacobian term per admissible preimage."
    ],
    "familyId": "s3b-prob-two-branch-density"
  },
  {
    "id": "s3b-prob-fair-bit-couplings",
    "category": "Probability",
    "subcategory": "Random variables",
    "difficulty": "easy",
    "questionType": "implication",
    "prompt": "Random variables $X$ and $Y$ on one probability space are each Bernoulli$(1/2)$, with no other information. What is the set of all possible values of $P(X=Y)$?",
    "answers": [
      "$\\{1/2\\}$",
      "$[0,1/2]$",
      "$[1/2,1]$",
      "$[0,1]$"
    ],
    "correctAnswer": 3,
    "explanation": "Let $a=P(X=1,Y=1)$. The marginals force $P(X=0,Y=0)=a$ and give each mismatch probability $1/2-a$, so $a$ can be anything in $[0,1/2]$. Hence $P(X=Y)=2a$ ranges over $[0,1]$. The endpoints are $Y=1-X$ and $Y=X$, while independence gives only the value $1/2$. Marginal laws do not determine a joint law.",
    "objectiveIds": [
      "lo-probability-random-variables"
    ],
    "knowledgeIds": [
      "def-pushforward-measure"
    ],
    "hints": [
      "Fill in a two-by-two table with fixed row and column sums.",
      "How much freedom remains after choosing one cell?"
    ],
    "familyId": "s3b-prob-fair-bit-couplings"
  },
  {
    "id": "s3b-prob-host-mechanism",
    "category": "Probability",
    "subcategory": "Conditional probability",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A prize is uniformly placed behind one of three doors and you choose door $1$. Host I knows the location and always opens an unchosen door without the prize, choosing uniformly if both qualify. Host II opens one of the two unchosen doors uniformly, without knowledge. In each case you see door $3$ opened with no prize. What is $(P_I(\\text{prize at }1),P_{II}(\\text{prize at }1))$ given this observation?",
    "answers": [
      "$(1/3,1/3)$",
      "$(1/3,1/2)$",
      "$(1/2,1/2)$",
      "$(1/2,1/3)$"
    ],
    "correctAnswer": 1,
    "explanation": "For prize locations $1$, $2$, $3$, the likelihoods of seeing door $3$ opened empty are $(1/2,1,0)$ for Host I and $(1/2,1/2,0)$ for Host II. With equal priors the posterior of door $1$ is $\\frac{1/2}{3/2}=1/3$ for Host I and $\\frac{1/2}{1}=1/2$ for Host II. The visible evidence is identical; the mechanism producing it changes the likelihood.",
    "objectiveIds": [
      "lo-probability-conditional-probability"
    ],
    "knowledgeIds": [
      "result-bayes-partitions"
    ],
    "hints": [
      "For each prize location, find the probability of the exact observation.",
      "Do this separately for the informed and the uninformed host."
    ],
    "familyId": "s3b-prob-host-mechanism"
  },
  {
    "id": "s3b-prob-reinforced-urn-backwards",
    "category": "Probability",
    "subcategory": "Conditional probability",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "An urn holds one red and one blue ball. A ball is drawn uniformly, then returned together with one extra ball of the same colour. A second ball is drawn uniformly. Given that the second ball is red, what is the probability that the first was red?",
    "answers": [
      "$1/2$",
      "$1/3$",
      "$3/4$",
      "$2/3$"
    ],
    "correctAnswer": 3,
    "explanation": "$P(R_1R_2)=\\frac12\\cdot\\frac23=\\frac13$ and $P(B_1R_2)=\\frac12\\cdot\\frac13=\\frac16$, so $P(R_2)=\\frac12$. Therefore $P(R_1\\mid R_2)=\\frac{1/3}{1/2}=\\frac23$. The first draw is not affected by the second, but observing the second still carries information about it. The value $1/3$ is the joint probability before dividing.",
    "objectiveIds": [
      "lo-probability-conditional-probability"
    ],
    "knowledgeIds": [
      "result-bayes-partitions"
    ],
    "hints": [
      "List the two first-draw cases that can lead to a red second ball.",
      "Divide the joint probability by the total probability of the evidence."
    ],
    "familyId": "s3b-prob-reinforced-urn-backwards"
  },
  {
    "id": "s3b-prob-geometric-tie",
    "category": "Probability",
    "subcategory": "Common distributions",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Independent $X$ and $Y$ take values in $\\{1,2,\\ldots\\}$ with $P(X=k)=(1/2)^k$ and $P(Y=k)=\\frac13(2/3)^{k-1}$. What is $P(X=Y)$?",
    "answers": [
      "$0$",
      "$1/4$",
      "$1/6$",
      "$1/3$"
    ],
    "correctAnswer": 1,
    "explanation": "These are first-success times with success probabilities $1/2$ and $1/3$. A tie at $k$ has probability $(\\frac12\\cdot\\frac23)^{k-1}\\cdot\\frac12\\cdot\\frac13=\\frac16(\\frac13)^{k-1}$. Summing the geometric series gives $\\frac{1/6}{1-1/3}=\\frac14$. The value $1/6$ counts only a tie at the first trial; the value $0$ would suit independent continuous times.",
    "objectiveIds": [
      "lo-independent-order-comparison"
    ],
    "knowledgeIds": [
      "result-geometric-competition"
    ],
    "hints": [
      "Find the probability that both equal a fixed $k$.",
      "Sum over $k$ and identify the common ratio."
    ],
    "familyId": "s3b-prob-geometric-tie"
  },
  {
    "id": "s3b-prob-uniform-median",
    "category": "Probability",
    "subcategory": "Common distributions",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $M$ be the median of three independent uniform variables on $(0,1)$. What is $P(M\\le1/4)$?",
    "answers": [
      "$5/32$",
      "$9/64$",
      "$1/4$",
      "$1/64$"
    ],
    "correctAnswer": 0,
    "explanation": "The median is at most $1/4$ exactly when at least two of the three values are. That count is Binomial$(3,1/4)$, so the probability is $3(\\frac14)^2\\frac34+(\\frac14)^3=\\frac9{64}+\\frac1{64}=\\frac5{32}$. The value $9/64$ omits the case in which all three are below $1/4$. Although $E[M]=1/2$ like a single uniform, the median is more concentrated.",
    "objectiveIds": [
      "lo-independent-order-comparison"
    ],
    "knowledgeIds": [
      "result-uniform-order-statistics"
    ],
    "hints": [
      "Translate the median event into a count of small observations.",
      "Include every count that makes the middle value small."
    ],
    "familyId": "s3b-prob-uniform-median"
  },
  {
    "id": "s3b-prob-tail-moments",
    "category": "Probability",
    "subcategory": "Expectation",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A nonnegative random variable satisfies $P(X>x)=(1+x)^{-2}$ for every $x\\ge0$. What is $(E[X],E[X^2])$?",
    "answers": [
      "$(1,2)$",
      "$(\\infty,\\infty)$",
      "$(1,\\infty)$",
      "$(1/2,\\infty)$"
    ],
    "correctAnswer": 2,
    "explanation": "Integrating the tail gives $E[X]=\\int_0^\\infty(1+x)^{-2}\\,dx=1$. Also $E[X^2]=\\int_0^\\infty2x(1+x)^{-2}\\,dx$, whose integrand behaves like $2/x$ at infinity, so the integral diverges. A finite mean therefore does not guarantee a finite second moment.",
    "objectiveIds": [
      "lo-probability-expectation"
    ],
    "knowledgeIds": [
      "result-tail-integral"
    ],
    "hints": [
      "Express both moments as integrals of the tail probability.",
      "Compare the second integrand with a simple power for large $x$."
    ],
    "familyId": "s3b-prob-tail-moments"
  },
  {
    "id": "s3b-prob-permutation-fixed-points",
    "category": "Probability",
    "subcategory": "Expectation",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A uniformly random permutation of $10$ labelled items has $N$ fixed points. What is $(E[N],\\operatorname{Var}(N))$?",
    "answers": [
      "$(1,1)$",
      "$(1,9/10)$",
      "$(1,0)$",
      "$(10,9)$"
    ],
    "correctAnswer": 0,
    "explanation": "Write $N=\\sum_iI_i$ with $P(I_i=1)=1/10$, so $E[N]=1$. For $i\\ne j$, $P(I_i=I_j=1)=\\frac1{10\\cdot9}$, hence $\\operatorname{Cov}(I_i,I_j)=\\frac1{90}-\\frac1{100}=\\frac1{900}$. The variance is $10\\cdot\\frac1{10}\\cdot\\frac9{10}+90\\cdot\\frac1{900}=\\frac9{10}+\\frac1{10}=1$. Treating the indicators as independent loses the covariance contribution and gives $9/10$.",
    "objectiveIds": [
      "lo-probability-expectation",
      "lo-variance-sum"
    ],
    "knowledgeIds": [
      "result-indicator-expectation"
    ],
    "hints": [
      "Represent the count with one indicator per item.",
      "The indicators are dependent, so compute a pair probability before the variance."
    ],
    "familyId": "s3b-prob-permutation-fixed-points"
  },
  {
    "id": "s3b-prob-exchangeable-share",
    "category": "Probability",
    "subcategory": "Expectation",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $X_1,\\ldots,X_5$ be i.i.d. strictly positive random variables and $R=\\frac{X_1+X_2}{X_1+\\cdots+X_5}$. Which statement about $E[R]$ is correct?",
    "answers": [
      "It equals $2/5$ only when $E[X_1]<\\infty$.",
      "Its value depends on the law of $X_1$.",
      "It equals $2/5$ only when $X_1$ is constant.",
      "It equals $2/5$ for every such law."
    ],
    "correctAnswer": 3,
    "explanation": "Each share $X_i/(X_1+\\cdots+X_5)$ lies in $(0,1)$, so it is integrable for every law. By symmetry the five shares have equal expectations, and they sum to one, so each has expectation $1/5$. Linearity gives $E[R]=2/5$, even when $E[X_1]=\\infty$. This is not a claim that an expected ratio generally equals the ratio of expectations.",
    "objectiveIds": [
      "lo-probability-expectation"
    ],
    "knowledgeIds": [
      "result-exchangeable-shares"
    ],
    "hints": [
      "Consider the five individual shares of the total.",
      "What do symmetry and their fixed sum imply?"
    ],
    "familyId": "s3b-prob-exchangeable-share"
  },
  {
    "id": "s3b-prob-moments-without-mgf",
    "category": "Probability",
    "subcategory": "Generating functions",
    "difficulty": "medium",
    "questionType": "counterexample_recognition",
    "prompt": "Let $Z\\sim N(0,1)$ and $X=e^Z$. Which statement about the moments and the moment generating function $M(t)=E[e^{tX}]$ is correct?",
    "answers": [
      "$E[X^2]=\\infty$, so $M(t)=\\infty$ for all $t>0$.",
      "All moments $E[X^n]$ are finite, but $M(t)=\\infty$ for all $t>0$.",
      "All moments are finite, so $M(t)<\\infty$ near zero.",
      "$M(t)$ is finite exactly when $t<1$."
    ],
    "correctAnswer": 1,
    "explanation": "For each positive integer $n$, $E[X^n]=E[e^{nZ}]=e^{n^2/2}<\\infty$. For $t>0$, $M(t)$ integrates $\\frac1{\\sqrt{2\\pi}}\\exp(te^z-z^2/2)$, whose exponent tends to $+\\infty$ as $z\\to\\infty$, so $M(t)=\\infty$. Finite moments of every order do not guarantee a moment generating function that is finite near zero.",
    "objectiveIds": [
      "lo-probability-generating-functions"
    ],
    "knowledgeIds": [
      "result-moment-generating-function"
    ],
    "hints": [
      "Compute the $n$th moment through the normal variable $Z$.",
      "For $t>0$, compare the growth of the two terms in the exponent."
    ],
    "familyId": "s3b-prob-moments-without-mgf"
  },
  {
    "id": "s3b-prob-cosine-squared-law",
    "category": "Probability",
    "subcategory": "Generating functions",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A real random variable $X$ has characteristic function $\\varphi_X(t)=\\cos^2t$. What is the law of $X$?",
    "answers": [
      "$P(X=1)=P(X=-1)=1/2$.",
      "$P(X=-2)=P(X=0)=P(X=2)=1/3$.",
      "$P(X=0)=1/2$, $P(X=2)=P(X=-2)=1/4$.",
      "$P(X=0)=P(X=2)=1/2$."
    ],
    "correctAnswer": 2,
    "explanation": "Since $\\cos t=\\frac{e^{it}+e^{-it}}2$, squaring gives $\\cos^2t=\\frac14e^{-2it}+\\frac12+\\frac14e^{2it}$. The coefficients are the masses at $-2$, $0$ and $2$, and uniqueness of characteristic functions identifies the law. Equivalently, $X$ is the sum of two independent fair signs, each with characteristic function $\\cos t$.",
    "objectiveIds": [
      "lo-probability-generating-functions"
    ],
    "knowledgeIds": [
      "result-generating-functions"
    ],
    "hints": [
      "Write the cosine using complex exponentials.",
      "Match each exponential with an atom and its mass."
    ],
    "familyId": "s3b-prob-cosine-squared-law"
  },
  {
    "id": "s3b-prob-typical-growth",
    "category": "Probability",
    "subcategory": "Laws of large numbers",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $X_1,X_2,\\ldots$ be i.i.d. with $P(X_i=3/2)=P(X_i=1/2)=1/2$, and let $W_n=\\prod_{i=1}^nX_i$. Which statement holds?",
    "answers": [
      "$E[W_n]=1$ for all $n$, and $W_n\\to0$ almost surely.",
      "$E[W_n]=1$ for all $n$, and $W_n\\to1$ almost surely.",
      "$E[W_n]\\to0$, and $W_n\\to0$ almost surely.",
      "$E[W_n]=1$ for all $n$, and $W_n\\to\\infty$ almost surely."
    ],
    "correctAnswer": 0,
    "explanation": "Independence gives $E[W_n]=(E[X_1])^n=1$. The strong law applied to logarithms gives $\\frac1n\\log W_n\\to E[\\log X_1]=\\frac12\\log\\frac34<0$ almost surely. Hence $\\log W_n\\to-\\infty$ and $W_n\\to0$ almost surely. Rare large products keep the expectation at one, so the typical path and the mean behave differently.",
    "objectiveIds": [
      "lo-probability-laws-of-large-numbers"
    ],
    "knowledgeIds": [
      "thm-strong-law"
    ],
    "hints": [
      "Compute the expectation of the product separately from its path behaviour.",
      "Turn the product into a sum so that a law of large numbers applies."
    ],
    "familyId": "s3b-prob-typical-growth"
  },
  {
    "id": "s3b-prob-infinite-mean-average",
    "category": "Probability",
    "subcategory": "Laws of large numbers",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $X_1,X_2,\\ldots$ be i.i.d. nonnegative random variables with $E[X_1]=\\infty$. What happens to $\\bar X_n=\\frac1n\\sum_{i=1}^nX_i$?",
    "answers": [
      "It converges almost surely to a finite random limit.",
      "It tends to $\\infty$ almost surely.",
      "It stays bounded in $n$ with positive probability.",
      "It converges in probability to a finite constant."
    ],
    "correctAnswer": 1,
    "explanation": "Fix $K$. The variables $X_i\\wedge K$ are bounded, so the strong law gives $\\liminf_n\\bar X_n\\ge E[X_1\\wedge K]$ almost surely. Take integers $K\\uparrow\\infty$: monotone convergence gives $E[X_1\\wedge K]\\uparrow\\infty$, and countably many null sets have null union. Thus $\\bar X_n\\to\\infty$ almost surely. Nonnegativity matters; symmetric Cauchy averages do not diverge to $+\\infty$.",
    "objectiveIds": [
      "lo-probability-laws-of-large-numbers"
    ],
    "knowledgeIds": [
      "thm-strong-law",
      "thm-monotone-convergence"
    ],
    "hints": [
      "Bound each variable below by a truncated version.",
      "Apply the strong law at each integer truncation level, then raise the level."
    ],
    "familyId": "s3b-prob-infinite-mean-average"
  },
  {
    "id": "s3b-prob-fluctuation-scales",
    "category": "Probability",
    "subcategory": "Central limit theorem",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $S_n$ be a sum of $n$ i.i.d. variables with mean $0$ and variance $4$. Using $\\Phi(1)=0.8413$ and $\\Phi(1/2)=0.6915$, what are the limits of $P(S_n>2\\sqrt n)$ and $P(S_n>0.01n)$?",
    "answers": [
      "$0.3085$ and $0$",
      "$0.1587$ and $0.1587$",
      "$0.1587$ and $0$",
      "$0$ and $0$"
    ],
    "correctAnswer": 2,
    "explanation": "The standard deviation of $S_n$ is $2\\sqrt n$, so the CLT gives $P(S_n>2\\sqrt n)\\to1-\\Phi(1)=0.1587$. The second threshold is $0.005\\sqrt n$ standard deviations, which grows without bound; equivalently, $P(S_n/n>0.01)\\to0$ by the weak law. Using the variance $4$ in place of the standard deviation $2$ gives the incorrect $0.3085$.",
    "objectiveIds": [
      "lo-probability-central-limit-theorem"
    ],
    "knowledgeIds": [
      "thm-iid-clt",
      "thm-weak-law-finite-variance"
    ],
    "hints": [
      "Express each threshold in standard deviations of the sum.",
      "Which threshold stays at a fixed number of standard deviations?"
    ],
    "familyId": "s3b-prob-fluctuation-scales"
  },
  {
    "id": "s3b-prob-rare-event-row-sums",
    "category": "Probability",
    "subcategory": "Central limit theorem",
    "difficulty": "hard",
    "questionType": "counterexample_recognition",
    "prompt": "For each $n$, let $B_{n,1},\\ldots,B_{n,n}$ be independent Bernoulli$(1/n)$ variables and $T_n=\\sum_{k=1}^n(B_{n,k}-1/n)$. Then $\\operatorname{Var}(T_n)\\to1$. What is the limiting law of $T_n$?",
    "answers": [
      "$N(0,1)$",
      "The law of $N-1$ with $N\\sim\\operatorname{Poisson}(1)$",
      "The point mass at $0$",
      "No limiting law exists, since Lindeberg’s condition fails"
    ],
    "correctAnswer": 1,
    "explanation": "The PGF of $\\sum_kB_{n,k}$ is $(1+\\frac{s-1}n)^n\\to e^{s-1}$, the Poisson$(1)$ PGF, so $T_n\\Rightarrow N-1$. Lindeberg’s condition fails: with $s_n^2=1-1/n$, for $0<\\varepsilon<1$ a single success contributes a jump near $1$, which exceeds $\\varepsilon s_n$ for large $n$, and these jumps carry variance tending to one. Failure excludes this normal theorem, not every limit law.",
    "objectiveIds": [
      "lo-probability-central-limit-theorem",
      "lo-probability-generating-functions"
    ],
    "knowledgeIds": [
      "result-rare-event-poisson",
      "thm-lindeberg-feller"
    ],
    "hints": [
      "Is any single success negligible compared with the standard deviation of the sum?",
      "Find the limit of the generating function of the uncentred count."
    ],
    "familyId": "s3b-prob-rare-event-row-sums"
  },
  {
    "id": "s3b-prob-clt-not-in-probability",
    "category": "Probability",
    "subcategory": "Central limit theorem",
    "difficulty": "hard",
    "questionType": "implication",
    "prompt": "Let $X_i$ be i.i.d. with mean $0$ and variance $1$, and let $Z_n=n^{-1/2}\\sum_{i=1}^nX_i$. What is the limiting law of $Z_{2n}-Z_n$? Here $N(m,v)$ has variance $v$.",
    "answers": [
      "The point mass at $0$",
      "$N(0,2)$",
      "$N(0,1/2)$",
      "$N(0,2-\\sqrt2)$"
    ],
    "correctAnswer": 3,
    "explanation": "Write $Z_{2n}=\\frac1{\\sqrt2}(Z_n+Z_n')$, where $Z_n'$ is the normalised sum of the second block of $n$ variables, independent of $Z_n$. Then $Z_{2n}-Z_n=(\\frac1{\\sqrt2}-1)Z_n+\\frac1{\\sqrt2}Z_n'$. The limiting variance is $(1-\\frac1{\\sqrt2})^2+\\frac12=2-\\sqrt2>0$. Convergence of $Z_n$ in probability would force this difference to tend to zero, so $Z_n$ converges in law but not in probability.",
    "objectiveIds": [
      "lo-probability-central-limit-theorem",
      "lo-probability-modes-of-convergence"
    ],
    "knowledgeIds": [
      "thm-iid-clt",
      "def-convergence-probability"
    ],
    "hints": [
      "Split the first $2n$ variables into two independent blocks.",
      "Collect the coefficient of the shared first block before adding variances."
    ],
    "familyId": "s3b-prob-clt-not-in-probability"
  },
  {
    "id": "s3b-prob-markov-needs-nonnegative",
    "category": "Probability",
    "subcategory": "Concentration inequalities",
    "difficulty": "easy",
    "questionType": "counterexample_recognition",
    "prompt": "An integrable real random variable $X$ has $E[X]=1$ and may take negative values. What is the smallest constant $c$ for which $P(X\\ge10)\\le c$ holds for every such $X$?",
    "answers": [
      "$1$",
      "$1/10$",
      "$9/10$",
      "$1/2$"
    ],
    "correctAnswer": 0,
    "explanation": "For any $0<p<1$, let $X=10$ with probability $p$ and $X=\\frac{1-10p}{1-p}$ otherwise. Then $E[X]=1$ and $P(X\\ge10)\\ge p$, with $p$ arbitrarily close to one. Therefore no $c<1$ works, while $c=1$ is trivial. Markov’s bound $1/10$ requires $X\\ge0$; here a rare, very negative value can balance the mean.",
    "objectiveIds": [
      "lo-probability-concentration-inequalities"
    ],
    "knowledgeIds": [
      "result-markov-type-bounds"
    ],
    "hints": [
      "Check which hypothesis of Markov’s inequality is missing.",
      "Can a rare negative value offset a very likely value of $10$?"
    ],
    "familyId": "s3b-prob-markov-needs-nonnegative"
  },
  {
    "id": "s3b-prob-poisson-chernoff",
    "category": "Probability",
    "subcategory": "Concentration inequalities",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For $X\\sim\\operatorname{Poisson}(4)$, $E[e^{\\lambda X}]=\\exp(4(e^\\lambda-1))$. Which bound on $P(X\\ge8)$ results from minimising $e^{-8\\lambda}E[e^{\\lambda X}]$ over $\\lambda>0$?",
    "answers": [
      "$1/2$",
      "$1/4$",
      "$e^{4e-12}\\approx0.324$",
      "$e^4/256\\approx0.213$"
    ],
    "correctAnswer": 3,
    "explanation": "The exponent $4(e^\\lambda-1)-8\\lambda$ is convex, with derivative $4e^\\lambda-8$ equal to zero at $\\lambda=\\log2>0$. Substitution gives $\\exp(4-8\\log2)=e^4/2^8\\approx0.213$. Markov’s inequality gives $1/2$, Chebyshev’s gives $4/16=1/4$, and the unoptimised choice $\\lambda=1$ gives $e^{4e-12}$. All are valid bounds, but only $e^4/256$ is the requested minimum.",
    "objectiveIds": [
      "lo-tail-bound-derivation"
    ],
    "knowledgeIds": [
      "result-markov-type-bounds"
    ],
    "hints": [
      "Minimise the exponent rather than the exponential itself.",
      "Set the derivative with respect to $\\lambda$ to zero and check its sign."
    ],
    "familyId": "s3b-prob-poisson-chernoff"
  },
  {
    "id": "s3b-prob-sharp-one-sided-bound",
    "category": "Probability",
    "subcategory": "Concentration inequalities",
    "difficulty": "hard",
    "questionType": "implication",
    "prompt": "Over all real random variables with mean $0$ and variance $1$, what is the largest possible value of $P(X\\ge2)$?",
    "answers": [
      "$1/4$",
      "$1/8$",
      "$1/5$",
      "$1/2$"
    ],
    "correctAnswer": 2,
    "explanation": "For $b\\ge0$, the event $X\\ge2$ implies $(X+b)^2\\ge(2+b)^2$, so $P(X\\ge2)\\le\\frac{1+b^2}{(2+b)^2}$. At $b=1/2$ this equals $\\frac{5/4}{25/4}=\\frac15$. The bound is attained by $X=2$ with probability $1/5$ and $X=-1/2$ with probability $4/5$, which has mean $0$ and variance $\\frac45+\\frac15=1$. Chebyshev’s $1/4$ bounds both tails together and is not sharp for one tail.",
    "objectiveIds": [
      "lo-tail-bound-derivation"
    ],
    "knowledgeIds": [
      "result-markov-type-bounds"
    ],
    "hints": [
      "Shift $X$ by a nonnegative constant before squaring.",
      "Optimise the shift, then look for a two-point law giving equality."
    ],
    "familyId": "s3b-prob-sharp-one-sided-bound"
  }
] satisfies MultipleChoiceQuestion[];
