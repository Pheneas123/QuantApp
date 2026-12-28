import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3a-prob-countable-uniform",
    "category": "Probability",
    "subcategory": "Probability spaces",
    "difficulty": "medium",
    "questionType": "counterexample_recognition",
    "prompt": "Can a countably additive probability on $\\mathbb N=\\{1,2,\\ldots\\}$ with all subsets measurable assign the same mass $c$ to every singleton?",
    "answers": [
      "Yes, with $c=0$.",
      "Yes, with any sufficiently small $c>0$.",
      "No such probability exists.",
      "Yes, with $c=1$."
    ],
    "correctAnswer": 2,
    "explanation": "If $c=0$, countable additivity gives $P(\\mathbb N)=\\sum_{n\\ge1}0=0$. If $c>0$, choose an integer $m>1/c$; the first $m$ points have mass $mc>1$. Nonnegativity excludes $c<0$. Hence there is no uniform probability on a countably infinite set with this $\\sigma$-algebra.",
    "objectiveIds": [
      "lo-probability-probability-spaces"
    ],
    "knowledgeIds": [
      "def-probability-space"
    ],
    "hints": [
      "Separate zero singleton mass from positive singleton mass.",
      "Apply additivity to initial segments and then to their union."
    ],
    "familyId": "s3a-prob-countable-uniform"
  },
  {
    "id": "s3a-prob-self-information",
    "category": "Probability",
    "subcategory": "Independence",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $X$ be a real random variable and $A=\\{X\\le a\\}$ for a fixed real $a$. If $1_A$ is independent of $X$, what must be true of $p=P(A)$?",
    "answers": [
      "$p=1/2$.",
      "$p\\in\\{0,1\\}$.",
      "Every $p\\in[0,1]$ is possible.",
      "$p=0$ only."
    ],
    "correctAnswer": 1,
    "explanation": "The event $A$ is in both $\\sigma(X)$ and $\\sigma(1_A)$. Independence therefore gives $p=P(A\\cap A)=p^2$, so $p$ is zero or one. Both endpoints are attainable by a constant $X$ on the appropriate side of $a$. A nontrivial deterministic piece of information about $X$ cannot be independent of $X$.",
    "objectiveIds": [
      "lo-probability-independence"
    ],
    "knowledgeIds": [
      "def-mutual-independence"
    ],
    "hints": [
      "Which $\\sigma$-algebras contain the event $A$?",
      "Apply independence to $A$ paired with itself."
    ],
    "familyId": "s3a-prob-self-information"
  },
  {
    "id": "s3a-prob-discrete-pit",
    "category": "Probability",
    "subcategory": "Random variables",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Let $X\\sim\\operatorname{Bernoulli}(p)$ with $0<p<1$ and let $F_X(x)=P(X\\le x)$. What is the law of $F_X(X)$?",
    "answers": [
      "Uniform on $(0,1)$.",
      "Bernoulli$(p)$.",
      "It equals $1$ almost surely.",
      "It equals $1-p$ with probability $1-p$ and $1$ with probability $p$."
    ],
    "correctAnswer": 3,
    "explanation": "The only inputs are $X=0$ and $X=1$, with masses $1-p$ and $p$. Since $F_X(0)=1-p$ and $F_X(1)=1$, pushing those masses through $F_X$ gives the stated two-atom law. The usual unrandomised probability integral transform needs a continuous CDF to yield a uniform law; it does not apply here.",
    "objectiveIds": [
      "lo-probability-random-variables"
    ],
    "knowledgeIds": [
      "def-pushforward-measure"
    ],
    "hints": [
      "Evaluate the CDF at each possible value of $X$.",
      "Keep the original probability mass attached to each transformed value."
    ],
    "familyId": "s3a-prob-discrete-pit"
  },
  {
    "id": "s3a-prob-random-reflection",
    "category": "Probability",
    "subcategory": "Random variables",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "Let $U$ be uniform on $(0,1)$ and $B$ an independent fair bit. Put $Y=U$ when $B=0$ and $Y=1-U$ when $B=1$. Which statement is correct?",
    "answers": [
      "$Y$ is independent of $B$, but $Y$ is not independent of $U$.",
      "$Y$ is independent of both $B$ and $U$.",
      "$Y$ is independent of $U$, but not of $B$.",
      "$Y$ is independent of neither $B$ nor $U$."
    ],
    "correctAnswer": 0,
    "explanation": "Conditionally on either value of $B$, $Y$ is uniform, so its law does not depend on $B$. However, $P(Y=U)=1/2$: the $B=0$ branch gives equality, while the $B=1$ branch requires $U=1/2$, a null event. Independent continuous uniforms have zero probability of equality, so $Y$ and $U$ are dependent despite each being uniform.",
    "objectiveIds": [
      "lo-probability-random-variables",
      "lo-probability-independence"
    ],
    "knowledgeIds": [
      "def-pushforward-measure"
    ],
    "hints": [
      "Compare the conditional laws of $Y$ given the two bit values.",
      "Compare the probability of $Y=U$ with that of two independent continuous uniforms."
    ],
    "familyId": "s3a-prob-random-reflection"
  },
  {
    "id": "s3a-prob-uncountable-null-union",
    "category": "Probability",
    "subcategory": "Probability spaces",
    "difficulty": "easy",
    "questionType": "counterexample_recognition",
    "prompt": "On $([0,1],\\mathcal B,\\lambda)$, each singleton has probability zero. A student concludes that $P(\\bigcup_{x\\in[0,1]}\\{x\\})=0$ by additivity. What is the precise error?",
    "answers": [
      "Singletons are not Borel sets.",
      "The union is not measurable.",
      "Countable additivity was applied to an uncountable union.",
      "The uniform law has positive singleton masses."
    ],
    "correctAnswer": 2,
    "explanation": "The union is $[0,1]$, which is Borel and has probability one. Every singleton is Borel and null. Countable additivity controls countably many disjoint sets, not this uncountable family. In particular, a countable collection of points is null, but the entire interval is not.",
    "objectiveIds": [
      "lo-probability-probability-spaces"
    ],
    "knowledgeIds": [
      "def-probability-space"
    ],
    "hints": [
      "Identify the union as a familiar event.",
      "Check the number of sets permitted by the additivity axiom."
    ],
    "familyId": "s3a-prob-uncountable-null-union"
  }
] satisfies MultipleChoiceQuestion[];
