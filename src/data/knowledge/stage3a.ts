import type { KnowledgeObject } from './schema';

export default [
  {
    "id": "result-lp-general-measure",
    "name": "Lᵖ norms on general measure spaces",
    "type": "key_result",
    "category": "Measure Theory",
    "subcategory": "Lebesgue integration",
    "statement": "For $1\\le p<\\infty$, $\\|f\\|_p=(\\int|f|^p\\,d\\mu)^{1/p}$ and convergence in this norm means $\\|f_n-f\\|_p\\to0$ with all functions in $L^p(\\mu)$. On counting measure these integrals are sums. For finite total mass and $1\\le p<q<\\infty$, Hölder gives $\\|f\\|_p\\le\\mu(S)^{1/p-1/q}\\|f\\|_q$. The finite-mass assumption cannot be discarded: $f(k)=1/k$ lies in $\\ell^2(\\mathbb N)$ but not $\\ell^1(\\mathbb N)$.",
    "assumptions": "Any measure space; the stated inclusion bound requires finite total measure.",
    "tags": [
      "stage-3a"
    ]
  },
  {
    "id": "result-birth-death-balance",
    "name": "Birth–death stationary recurrence",
    "type": "key_result",
    "category": "Stochastic Processes",
    "subcategory": "Birth-death processes",
    "statement": "For a nonexplosive birth–death chain, positive masses satisfying $\\pi_n\\lambda_n=\\pi_{n+1}\\mu_{n+1}$ and $\\sum_n\\pi_n=1$ give a reversible stationary law. Recursively, $\\pi_n=\\pi_0\\prod_{j=0}^{n-1}\\lambda_j/\\mu_{j+1}$. With $\\lambda_n=\\alpha$ and $\\mu_n=n\\beta$, this gives $\\pi_n=e^{-\\alpha/\\beta}(\\alpha/\\beta)^n/n!$.",
    "assumptions": "Conservative nonexplosive birth–death chain on the nonnegative integers; positive birth rates and positive death rates above zero; no death from zero; the recurrence must normalise.",
    "tags": [
      "stage-3a"
    ]
  },
  {
    "id": "prog-decltype-deduction",
    "name": "C++ decltype and expression parentheses",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Modern C++",
    "statement": "In C++20, decltype of an unparenthesised ordinary variable name gives its declared type. For another expression, an lvalue of type T gives T&, an xvalue gives T&&, and a prvalue gives T. Thus for int x, decltype(auto) a=x makes an int copy while decltype(auto) b=(x) binds an int& alias.",
    "assumptions": "C++20; ordinary variables, excluding the separate structured-binding rules; alias referents must remain alive.",
    "tags": [
      "stage-3a"
    ]
  },
  {
    "id": "prog-temporary-extension",
    "name": "C++ directly bound temporary lifetime",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "C++ object-oriented programming and memory",
    "statement": "Directly binding a local const reference to a class temporary extends that temporary’s lifetime to the lifetime of the reference. The temporary is destroyed on leaving that local scope. This does not repair a returned reference to an expired local object, and copying a reference does not re-extend a temporary’s lifetime.",
    "assumptions": "C++20; direct local reference binding to a temporary expression, without an exception such as a returned reference or a reference parameter.",
    "tags": [
      "stage-3a"
    ]
  },
  {
    "id": "prog-bool-proxy",
    "name": "C++ vector<bool> proxy access",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "Debugging and code analysis",
    "statement": "In C++20, mutable vector<bool>::operator[] returns a proxy reference type rather than bool&. An auto variable initialised from that result retains the proxy, and assigning a bool through it updates the bit. An explicitly initialised bool instead stores a converted value. A proxy does not keep the vector storage alive or protect it from invalidation.",
    "assumptions": "C++20; valid index, live vector and no intervening operation invalidating the proxy.",
    "tags": [
      "stage-3a"
    ]
  },
  {
    "id": "prog-priority-queue-order",
    "name": "C++ priority queue comparator direction",
    "type": "key_result",
    "category": "Programming",
    "subcategory": "C++ STL and algorithms",
    "statement": "In C++20, priority_queue<T, vector<T>, less<T>> places the greatest element at top. Replacing less<T> with greater<T> places the least element at top. pop removes the current top, and push restores the heap order after insertion. top and pop require a nonempty queue.",
    "assumptions": "C++20; the comparator supplies a strict weak ordering; ordinary integer comparisons in these examples.",
    "tags": [
      "stage-3a"
    ]
  },
  {
    "id": "result-covariate-shift",
    "name": "Risk weighting under covariate shift",
    "type": "key_result",
    "category": "Machine Learning",
    "subcategory": "Evaluation and generalisation",
    "statement": "If the target feature law is absolutely continuous with respect to the training feature law and the conditional outcome law given X is unchanged, then for a fixed predictor and integrable loss, $E_{te}[\\ell(X,Y)]=E_{tr}[w(X)\\ell(X,Y)]$, where $w=dP_{te,X}/dP_{tr,X}$. For discrete features, w is the target mass divided by training mass. A support gap or changed conditional law invalidates this identity.",
    "assumptions": "The predictor is fixed for the evaluation; common conditional outcome law; target feature support covered by training; integrable weighted loss. Estimating ratios adds uncertainty not represented by the identity.",
    "tags": [
      "stage-3a"
    ]
  },
  {
    "id": "result-diffusion-adjoint",
    "name": "Variable-diffusion forward adjoint",
    "type": "key_result",
    "category": "Stochastic Calculus",
    "subcategory": "Kolmogorov equations",
    "statement": "For formal generator $Lf=bf'+\\tfrac12af''$, the forward density operator is $L^*p=-\\partial_y(bp)+\\tfrac12\\partial_{yy}(ap)$. Its coefficients are inside the derivatives. This follows by transferring derivatives from compactly supported smooth test functions in the weak equation. The backward operator acts on the starting-state variable instead.",
    "assumptions": "A diffusion with sufficiently smooth transition density and coefficients for the displayed classical derivatives; the weak identity and integrations by parts must be justified. Boundary conditions require separate treatment on bounded domains.",
    "tags": [
      "stage-3a"
    ]
  }
] satisfies KnowledgeObject[];
