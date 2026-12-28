import type { LearningObjective } from '../schema';

// Existing broad objectives do not state these competencies; no prerequisite edges inferred.
export const stage3bObjectives = [
  {
    "id": "lo-independent-order-comparison",
    "category": "Probability",
    "subcategories": [
      "Common distributions"
    ],
    "description": "Compute tie probabilities and order-statistic laws for independent variables by summing or counting.",
    "knowledgeIds": [
      "result-geometric-competition",
      "result-uniform-order-statistics"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-tail-bound-derivation",
    "category": "Probability",
    "subcategories": [
      "Concentration inequalities"
    ],
    "description": "Derive optimised Markov-type tail bounds and test sharpness with explicit laws.",
    "knowledgeIds": [
      "result-markov-type-bounds"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-multiple-inference",
    "category": "Statistics",
    "subcategories": [
      "Confidence intervals",
      "Hypothesis testing"
    ],
    "description": "Bound or compute the probability of any error across several tests or intervals.",
    "knowledgeIds": [
      "result-simultaneous-inference"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-sample-size-planning",
    "category": "Statistics",
    "subcategories": [
      "Confidence intervals",
      "Hypothesis testing"
    ],
    "description": "Choose a sample size meeting a precision or power requirement for a normal mean.",
    "knowledgeIds": [
      "result-normal-sample-size"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-regression-uncertainty-identification",
    "category": "Statistics",
    "subcategories": [
      "Regression"
    ],
    "description": "Quantify prediction uncertainty and diagnose noisy or linearly dependent predictors.",
    "knowledgeIds": [
      "result-regression-prediction-variance",
      "result-measurement-error",
      "result-rank-deficient-least-squares"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-asymptotic-comparison",
    "category": "Statistics",
    "subcategories": [
      "Asymptotic statistics"
    ],
    "description": "Compare estimators and nested models through their limiting laws.",
    "knowledgeIds": [
      "result-sample-median",
      "result-wilks"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-lebesgue-length-computation",
    "category": "Measure Theory",
    "subcategories": [
      "Measures"
    ],
    "description": "Compute Lebesgue measure using countable additivity, translation and scaling.",
    "knowledgeIds": [
      "result-positive-length-cantor",
      "result-lebesgue-affine"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-convergence-in-measure",
    "category": "Measure Theory",
    "subcategories": [
      "Almost sure / almost everywhere concepts"
    ],
    "description": "Relate convergence in measure, almost everywhere convergence and summable exceptional sets.",
    "knowledgeIds": [
      "result-convergence-in-measure"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-law-decomposition",
    "category": "Measure Theory",
    "subcategories": [
      "Probability measures",
      "Radon-Nikodym theorem"
    ],
    "description": "Separate atomic, absolutely continuous and singular parts of a measure.",
    "knowledgeIds": [
      "result-lebesgue-decomposition",
      "result-distribution-function-law",
      "result-singular-continuous-law"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-random-walk-ruin-maximum",
    "category": "Stochastic Processes",
    "subcategories": [
      "Random walks"
    ],
    "description": "Compute exit probabilities, expected durations and maxima of simple random walks.",
    "knowledgeIds": [
      "result-gambler-ruin",
      "result-walk-reflection"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-brownian-scaling-exit",
    "category": "Stochastic Processes",
    "subcategories": [
      "Brownian motion"
    ],
    "description": "Use Brownian scaling and stopped martingales to analyse hitting and exit times.",
    "knowledgeIds": [
      "result-brownian-scaling",
      "result-brownian-exit"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-gaussian-process-conditioning",
    "category": "Stochastic Processes",
    "subcategories": [
      "Gaussian processes",
      "Brownian motion"
    ],
    "description": "Condition Gaussian processes on observed values and verify independence through covariance.",
    "knowledgeIds": [
      "result-brownian-bridge",
      "result-gaussian-process-regression"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-birth-death-hitting",
    "category": "Stochastic Processes",
    "subcategories": [
      "Birth-death processes"
    ],
    "description": "Find expected descent times and extinction probabilities with first-jump equations.",
    "knowledgeIds": [
      "result-birth-death-hitting"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-poisson-superposition-inspection",
    "category": "Stochastic Processes",
    "subcategories": [
      "Poisson processes"
    ],
    "description": "Merge Poisson processes and analyse event order and gaps around a fixed time.",
    "knowledgeIds": [
      "result-poisson-superposition",
      "result-poisson-inspection"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-sde-uniqueness-beyond-lipschitz",
    "category": "Stochastic Calculus",
    "subcategories": [
      "Existence and uniqueness"
    ],
    "description": "Decide uniqueness of one-dimensional equations when the Lipschitz condition fails.",
    "knowledgeIds": [
      "result-sde-lipschitz-failure"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-generator-applications",
    "category": "Stochastic Calculus",
    "subcategories": [
      "Infinitesimal generators"
    ],
    "description": "Use functions annihilated by a generator to compute exit probabilities.",
    "knowledgeIds": [
      "result-scale-function"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-kolmogorov-solutions",
    "category": "Stochastic Calculus",
    "subcategories": [
      "Kolmogorov equations"
    ],
    "description": "Solve simple stationary forward equations and verify backward-equation solutions.",
    "knowledgeIds": [
      "result-stationary-density",
      "result-backward-equation"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-cpp-conversions-control-flow",
    "category": "Programming",
    "subcategories": [
      "C++ fundamentals"
    ],
    "description": "Trace C++ switch statements and comparisons between signed and unsigned integers.",
    "knowledgeIds": [
      "prog-switch-fallthrough",
      "prog-signed-unsigned"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-cpp-algorithm-contracts",
    "category": "Programming",
    "subcategories": [
      "C++ STL and algorithms"
    ],
    "description": "Check accumulator types and comparator requirements for standard algorithms.",
    "knowledgeIds": [
      "prog-algorithm-contracts"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-cpp-object-construction",
    "category": "Programming",
    "subcategories": [
      "C++ object-oriented programming and memory"
    ],
    "description": "Diagnose member initialisation order and deletion through a base pointer.",
    "knowledgeIds": [
      "prog-member-order",
      "prog-polymorphic-deletion"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-cpp-ranges-bindings",
    "category": "Programming",
    "subcategories": [
      "Modern C++"
    ],
    "description": "Trace structured bindings and lazily evaluated range views.",
    "knowledgeIds": [
      "prog-structured-bindings",
      "prog-lazy-views"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-python-scope-control",
    "category": "Programming",
    "subcategories": [
      "Python fundamentals"
    ],
    "description": "Trace Python local scope and loop else clauses.",
    "knowledgeIds": [
      "prog-python-loop-else",
      "prog-python-local-scope"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-python-containers-aliasing",
    "category": "Programming",
    "subcategories": [
      "Python data structures"
    ],
    "description": "Predict key matching in dictionaries and aliasing in repeated lists.",
    "knowledgeIds": [
      "prog-python-dict-keys",
      "prog-python-repetition"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-numpy-dtypes-products",
    "category": "Programming",
    "subcategories": [
      "NumPy and scientific Python"
    ],
    "description": "Distinguish elementwise and matrix products and predict integer result types.",
    "knowledgeIds": [
      "prog-numpy-products",
      "prog-numpy-integer-dtypes"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-shortest-path-conditions",
    "category": "Programming",
    "subcategories": [
      "Algorithms and complexity"
    ],
    "description": "Trace Dijkstra’s algorithm and identify when its assumptions fail.",
    "knowledgeIds": [
      "prog-dijkstra-condition"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-numerical-error-control",
    "category": "Programming",
    "subcategories": [
      "Numerical and quantitative programming"
    ],
    "description": "Balance truncation and rounding error and remove cancellation from formulas.",
    "knowledgeIds": [
      "prog-finite-difference-error",
      "prog-cancellation-identities"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-bias-variance-validation",
    "category": "Machine Learning",
    "subcategories": [
      "Machine learning foundations"
    ],
    "description": "Decompose squared prediction error and plan nested cross-validation.",
    "knowledgeIds": [
      "result-prediction-error",
      "result-nested-cv"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-classifier-fitting-splits",
    "category": "Machine Learning",
    "subcategories": [
      "Supervised learning"
    ],
    "description": "Analyse logistic fits on separable data and compute tree split gains.",
    "knowledgeIds": [
      "result-separable-logistic",
      "result-gini-gain"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-latent-structure-diagnostics",
    "category": "Machine Learning",
    "subcategories": [
      "Unsupervised learning"
    ],
    "description": "Compute retained variance and mixture responsibilities.",
    "knowledgeIds": [
      "result-pca-explained-variance",
      "result-gaussian-mixture-em"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-update-modifications",
    "category": "Machine Learning",
    "subcategories": [
      "Optimisation and training"
    ],
    "description": "Apply gradient clipping and proximal updates for an L1 penalty.",
    "knowledgeIds": [
      "result-gradient-clipping",
      "result-soft-threshold"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-network-signal-symmetry",
    "category": "Machine Learning",
    "subcategories": [
      "Neural networks and deep learning"
    ],
    "description": "Analyse the scale of attention scores and the symmetry of hidden units.",
    "knowledgeIds": [
      "result-attention-scaling",
      "result-hidden-unit-symmetry"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-returns-and-iteration",
    "category": "Machine Learning",
    "subcategories": [
      "Reinforcement learning"
    ],
    "description": "Calculate multi-step targets and bound the error of value iteration.",
    "knowledgeIds": [
      "result-n-step-return",
      "result-value-iteration-contraction"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-bayesian-model-tools",
    "category": "Machine Learning",
    "subcategories": [
      "Probabilistic and Bayesian machine learning"
    ],
    "description": "Compare models by marginal likelihood and interpret the direction of KL divergence.",
    "knowledgeIds": [
      "result-kl-directions",
      "result-bayes-factor"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-recurrent-and-state-space",
    "category": "Machine Learning",
    "subcategories": [
      "Time series and sequential machine learning"
    ],
    "description": "Differentiate through recurrent steps and update a scalar Kalman filter.",
    "knowledgeIds": [
      "result-bptt",
      "result-kalman-scalar"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-probability-forecast-evaluation",
    "category": "Machine Learning",
    "subcategories": [
      "Evaluation and generalisation"
    ],
    "description": "Evaluate forecast probabilities and transfer precision between prevalences.",
    "knowledgeIds": [
      "result-brier-score",
      "result-precision-prevalence"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-deployment-decisions",
    "category": "Machine Learning",
    "subcategories": [
      "Applied machine learning and implementation"
    ],
    "description": "Detect target-encoding leakage and choose decision thresholds from costs.",
    "knowledgeIds": [
      "result-target-encoding",
      "result-cost-threshold"
    ],
    "prerequisiteIds": []
  }
] satisfies LearningObjective[];
