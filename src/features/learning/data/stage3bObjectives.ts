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
  }
] satisfies LearningObjective[];
