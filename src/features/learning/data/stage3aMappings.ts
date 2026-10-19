import type { ItemMapping } from '../schema';

export const stage3aMappings: Record<string, ItemMapping> = {
  "s3a-prob-countable-uniform": {
    "objectiveIds": [
      "lo-probability-probability-spaces"
    ],
    "familyId": "s3a-prob-countable-uniform"
  },
  "s3a-prob-self-information": {
    "objectiveIds": [
      "lo-probability-independence"
    ],
    "familyId": "s3a-prob-self-information"
  },
  "s3a-prob-discrete-pit": {
    "objectiveIds": [
      "lo-probability-random-variables"
    ],
    "familyId": "s3a-prob-discrete-pit"
  },
  "s3a-prob-random-reflection": {
    "objectiveIds": [
      "lo-probability-random-variables",
      "lo-probability-independence"
    ],
    "familyId": "s3a-prob-random-reflection"
  },
  "s3a-prob-uncountable-null-union": {
    "objectiveIds": [
      "lo-probability-probability-spaces"
    ],
    "familyId": "s3a-prob-uncountable-null-union"
  },
  "s3a-stat-unbiased-inconsistent": {
    "objectiveIds": [
      "lo-statistics-estimation"
    ],
    "familyId": "s3a-stat-unbiased-inconsistent"
  },
  "s3a-stat-open-mle": {
    "objectiveIds": [
      "lo-statistics-maximum-likelihood"
    ],
    "familyId": "s3a-stat-open-mle"
  },
  "s3a-stat-nonidentifiable-mle": {
    "objectiveIds": [
      "lo-statistics-maximum-likelihood"
    ],
    "familyId": "s3a-stat-nonidentifiable-mle"
  },
  "s3a-stat-rao-blackwell-equality": {
    "objectiveIds": [
      "lo-statistics-sufficiency"
    ],
    "familyId": "s3a-stat-rao-blackwell-equality"
  },
  "s3a-stat-composite-null-tail": {
    "objectiveIds": [
      "lo-statistics-hypothesis-testing"
    ],
    "familyId": "s3a-stat-composite-null-tail"
  },
  "s3a-measure-uncountable-supremum": {
    "objectiveIds": [
      "lo-measure-theory-measurable-functions"
    ],
    "familyId": "s3a-measure-uncountable-supremum"
  },
  "s3a-measure-signed-monotone-shift": {
    "objectiveIds": [
      "lo-measure-theory-convergence-theorems"
    ],
    "familyId": "s3a-measure-signed-monotone-shift"
  },
  "s3a-measure-counting-lp": {
    "objectiveIds": [
      "lo-lp-measure-space"
    ],
    "familyId": "s3a-measure-counting-lp"
  },
  "s3a-measure-differentiate-integral": {
    "objectiveIds": [
      "lo-measure-theory-convergence-theorems"
    ],
    "familyId": "s3a-measure-differentiate-integral"
  },
  "s3a-measure-null-infinite-section": {
    "objectiveIds": [
      "lo-measure-theory-product-measures"
    ],
    "familyId": "s3a-measure-null-infinite-section"
  },
  "s3a-process-marginals-not-process-law": {
    "objectiveIds": [
      "lo-stochastic-processes-general-definitions"
    ],
    "familyId": "s3a-process-marginals-not-process-law"
  },
  "s3a-process-first-return": {
    "objectiveIds": [
      "lo-random-walk-first-return"
    ],
    "familyId": "s3a-process-first-return"
  },
  "s3a-process-kernel-joint-positivity": {
    "objectiveIds": [
      "lo-stochastic-processes-gaussian-processes"
    ],
    "familyId": "s3a-process-kernel-joint-positivity"
  },
  "s3a-process-immigration-death": {
    "objectiveIds": [
      "lo-stochastic-processes-birth-death-processes"
    ],
    "familyId": "s3a-process-immigration-death"
  },
  "s3a-process-nonlinear-clock": {
    "objectiveIds": [
      "lo-stochastic-processes-levy-processes"
    ],
    "familyId": "s3a-process-nonlinear-clock"
  },
  "s3a-calc-weak-coupling": {
    "objectiveIds": [
      "lo-stochastic-calculus-strong-and-weak-solutions"
    ],
    "familyId": "s3a-calc-weak-coupling"
  },
  "s3a-calc-local-explosion": {
    "objectiveIds": [
      "lo-stochastic-calculus-existence-and-uniqueness"
    ],
    "familyId": "s3a-calc-local-explosion"
  },
  "s3a-calc-forward-variable-diffusion": {
    "objectiveIds": [
      "lo-stochastic-calculus-kolmogorov-equations",
      "lo-stochastic-calculus-infinitesimal-generators"
    ],
    "familyId": "s3a-calc-forward-variable-diffusion"
  },
  "s3a-calc-drift-martingale-problem": {
    "objectiveIds": [
      "lo-stochastic-calculus-martingale-problems"
    ],
    "familyId": "s3a-calc-drift-martingale-problem"
  },
  "s3a-calc-random-sign-brownian": {
    "objectiveIds": [
      "lo-stochastic-calculus-continuous-martingales"
    ],
    "familyId": "s3a-calc-random-sign-brownian"
  },
  "s3a-prog-decltype-alias": {
    "objectiveIds": [
      "lo-cpp-copy-alias-proxy"
    ],
    "familyId": "s3a-prog-decltype-alias"
  },
  "s3a-prog-temporary-scope": {
    "objectiveIds": [
      "lo-programming-c-object-oriented-programming-and-memory"
    ],
    "familyId": "s3a-prog-temporary-scope"
  },
  "s3a-prog-bool-proxy": {
    "objectiveIds": [
      "lo-cpp-copy-alias-proxy"
    ],
    "familyId": "s3a-prog-bool-proxy"
  },
  "s3a-prog-heap-order": {
    "objectiveIds": [
      "lo-programming-c-stl-and-algorithms"
    ],
    "familyId": "s3a-prog-heap-order"
  },
  "s3a-prog-monotone-stack": {
    "objectiveIds": [
      "lo-programming-algorithms-and-complexity"
    ],
    "familyId": "s3a-prog-monotone-stack"
  },
  "s3a-ml-loss-target": {
    "objectiveIds": [
      "lo-conditional-prediction-loss"
    ],
    "familyId": "s3a-ml-loss-target"
  },
  "s3a-ml-negative-ensemble-weight": {
    "objectiveIds": [
      "lo-machine-learning-supervised-learning"
    ],
    "familyId": "variance-transfer"
  },
  "s3a-ml-relu-plateau": {
    "objectiveIds": [
      "lo-machine-learning-optimisation-and-training"
    ],
    "familyId": "s3a-ml-relu-plateau"
  },
  "s3a-ml-duplicate-naive-bayes": {
    "objectiveIds": [
      "lo-naive-bayes-dependence"
    ],
    "familyId": "s3a-ml-duplicate-naive-bayes"
  },
  "s3a-ml-covariate-shift-risk": {
    "objectiveIds": [
      "lo-covariate-shift-risk"
    ],
    "familyId": "s3a-ml-covariate-shift-risk"
  }
};
