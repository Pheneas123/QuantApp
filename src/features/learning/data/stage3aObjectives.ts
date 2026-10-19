import type { LearningObjective } from '../schema';

// Existing broad objectives do not state these competencies; no prerequisite edges inferred.
export const stage3aObjectives = [
  {
    "id": "lo-random-walk-first-return",
    "category": "Stochastic Processes",
    "subcategories": [
      "Random walks"
    ],
    "description": "Compute first-return probabilities by excluding paths with earlier returns.",
    "knowledgeIds": [
      "def-stopping-time"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-lp-measure-space",
    "category": "Measure Theory",
    "subcategories": [
      "Lebesgue integration"
    ],
    "description": "Calculate Lp norms and test whether norm inclusions require finite total measure.",
    "knowledgeIds": [
      "result-lp-general-measure"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-cpp-copy-alias-proxy",
    "category": "Programming",
    "subcategories": [
      "Modern C++",
      "Debugging and code analysis"
    ],
    "description": "Trace C++20 copies and aliases, including decltype deduction and container proxy references.",
    "knowledgeIds": [
      "prog-decltype-deduction",
      "prog-bool-proxy"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-conditional-prediction-loss",
    "category": "Machine Learning",
    "subcategories": [
      "Machine learning foundations"
    ],
    "description": "Derive optimal feature-conditional predictions under squared and absolute loss.",
    "knowledgeIds": [
      "def-statistical-risk"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-naive-bayes-dependence",
    "category": "Machine Learning",
    "subcategories": [
      "Probabilistic and Bayesian machine learning"
    ],
    "description": "Compute posterior odds and diagnose violations of naive Bayes conditional independence.",
    "knowledgeIds": [
      "result-bayes-partitions"
    ],
    "prerequisiteIds": []
  },
  {
    "id": "lo-covariate-shift-risk",
    "category": "Machine Learning",
    "subcategories": [
      "Evaluation and generalisation"
    ],
    "description": "Reweight a fixed predictor’s risk under covariate shift and verify support and conditional-law assumptions.",
    "knowledgeIds": [
      "result-covariate-shift"
    ],
    "prerequisiteIds": []
  }
] satisfies LearningObjective[];
