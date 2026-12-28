import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3a-measure-uncountable-supremum",
    "category": "Measure Theory",
    "subcategory": "Measurable functions",
    "difficulty": "medium",
    "questionType": "counterexample_recognition",
    "prompt": "Let $A\\subset[0,1]$ be non-Borel. For each $a\\in A$, put $f_a(x)=1_{\\{a\\}}(x)$ on the Borel measurable space $[0,1]$. What is true of $f(x)=\\sup_{a\\in A}f_a(x)$?",
    "answers": [
      "Every $f_a$ and $f$ are Borel measurable.",
      "Some $f_a$ must be nonmeasurable.",
      "Every $f_a$ is Borel measurable, but $f$ is not.",
      "$f$ is identically zero."
    ],
    "correctAnswer": 2,
    "explanation": "Each singleton is closed, so each indicator is Borel measurable. The pointwise supremum is $1_A$, whose inverse image of $(1/2,\\infty)$ is the non-Borel set $A$. Closure of measurable functions under countable suprema does not extend to arbitrary uncountable index sets.",
    "objectiveIds": [
      "lo-measure-theory-measurable-functions"
    ],
    "knowledgeIds": [
      "def-measurable-function"
    ],
    "hints": [
      "Write the supremum as one indicator function.",
      "Test a strict superlevel set."
    ],
    "familyId": "s3a-measure-uncountable-supremum"
  },
  {
    "id": "s3a-measure-signed-monotone-shift",
    "category": "Measure Theory",
    "subcategory": "Convergence theorems",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "On $(0,1)$ with Lebesgue measure, $f_n(x)=-x^{-1/2}+(1-1/n)x^{-1/3}$ for $n\\ge1$. Which justification and value of $\\lim_n\\int_0^1f_n(x)\\,dx$ are correct?",
    "answers": [
      "The limit is $-1/2$; apply monotone convergence to $f_n+x^{-1/2}$.",
      "The limit is $+\\infty$; increasing functions always have divergent integrals.",
      "The limit is $0$; pointwise limits ignore the negative term.",
      "No interchange is possible because $f_n$ can be negative."
    ],
    "correctAnswer": 0,
    "explanation": "The integrable lower bound is $-x^{-1/2}$, of integral $-2$. After adding $x^{-1/2}$ the sequence is nonnegative and increasing to $x^{-1/3}$, of integral $3/2$. Monotone convergence applies to the shifted sequence. Subtracting the finite shift gives the limit $-2+3/2=-1/2$.",
    "objectiveIds": [
      "lo-measure-theory-convergence-theorems"
    ],
    "knowledgeIds": [
      "thm-monotone-convergence"
    ],
    "hints": [
      "Find a common integrable lower bound.",
      "Apply the nonnegative theorem only after shifting."
    ],
    "familyId": "s3a-measure-signed-monotone-shift"
  },
  {
    "id": "s3a-measure-counting-lp",
    "category": "Measure Theory",
    "subcategory": "Lebesgue integration",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "On $\\mathbb N$ with counting measure let $f(k)=1/k$ and $f_n(k)=1_{\\{k\\le n\\}}/k$. Which statement holds?",
    "answers": [
      "$f_n\\to f$ in both $L^1$ and $L^2$.",
      "$f_n\\to f$ in $L^1$ but not $L^2$.",
      "$f_n$ converges in neither space.",
      "$f_n\\to f$ in $L^2$, but $f\\notin L^1$."
    ],
    "correctAnswer": 3,
    "explanation": "$\\|f-f_n\\|_2^2=\\sum_{k>n}k^{-2}\\le\\int_n^\\infty x^{-2}\\,dx=1/n$, so $L^2$ convergence holds. But $\\sum_{k\\ge1}1/k=\\infty$, so $f$ is not in $L^1$ and no $L^1$ convergence to $f$ is possible. The finite-measure implication $L^2\\subset L^1$ cannot be transferred to counting measure on an infinite set.",
    "objectiveIds": [
      "lo-lp-measure-space"
    ],
    "knowledgeIds": [
      "result-lp-general-measure"
    ],
    "hints": [
      "Translate the norms into series.",
      "Compare the squared tail with an integral."
    ],
    "familyId": "s3a-measure-counting-lp"
  },
  {
    "id": "s3a-measure-differentiate-integral",
    "category": "Measure Theory",
    "subcategory": "Convergence theorems",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "For $\\theta>0$, let $I(\\theta)=\\int_0^\\infty e^{-\\theta x}\\,dx$. Which argument correctly justifies $I'(1)=-1$ by bringing a derivative inside the integral?",
    "answers": [
      "All difference quotients are bounded by $1$, an integrable bound on $[0,\\infty)$.",
      "For $0<|h|<1/2$, the mean value theorem bounds the difference quotient in absolute value by $xe^{-x/2}$, which is integrable.",
      "Pointwise differentiability alone always permits this interchange.",
      "The derivative is positive because the integrand is positive."
    ],
    "correctAnswer": 1,
    "explanation": "For each $x$, the quotient $(e^{-(1+h)x}-e^{-x})/h$ tends to $-xe^{-x}$. The mean value theorem puts its absolute value below $xe^{-x/2}$ for the stated $h$. That envelope has integral four, so dominated convergence gives $I'(1)=-\\int_0^\\infty xe^{-x}\\,dx=-1$. Positivity of a function does not fix the sign of its derivative.",
    "objectiveIds": [
      "lo-measure-theory-convergence-theorems"
    ],
    "knowledgeIds": [
      "thm-dominated-convergence"
    ],
    "hints": [
      "Apply the mean value theorem in the parameter, not $x$.",
      "Keep the parameter in a fixed neighbourhood of one."
    ],
    "familyId": "s3a-measure-differentiate-integral"
  },
  {
    "id": "s3a-measure-null-infinite-section",
    "category": "Measure Theory",
    "subcategory": "Product measures",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "With Lebesgue measure on $[0,1]\\times\\mathbb R$, let $f(x,y)=1_{\\{0\\}}(x)$. The integral in $y$ is infinite at $x=0$. What is the double integral of $f$?",
    "answers": [
      "$+\\infty$, since one section has infinite integral.",
      "Undefined, because $0\\cdot\\infty$ cannot occur in integration.",
      "$0$, by Tonelli; the infinite inner integral is confined to a null set.",
      "$1$, since the section at zero is constant one."
    ],
    "correctAnswer": 2,
    "explanation": "The function is measurable and nonnegative, so Tonelli applies without a prior finite-integrability assumption. The inner integral is zero for $x\\ne0$ and infinity at $x=0$; this extended nonnegative function has Lebesgue integral zero because its support is null. Equivalently, integrating over $x$ first gives zero for every $y$. Infinite values on null sets do not force a positive integral.",
    "objectiveIds": [
      "lo-measure-theory-product-measures"
    ],
    "knowledgeIds": [
      "thm-tonelli"
    ],
    "hints": [
      "Integrate in $x$ first as a cross-check.",
      "Recall how a nonnegative function supported on a null set is integrated."
    ],
    "familyId": "s3a-measure-null-infinite-section"
  }
] satisfies MultipleChoiceQuestion[];
