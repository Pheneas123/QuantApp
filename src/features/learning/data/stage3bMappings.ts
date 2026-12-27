import type { ItemMapping } from '../schema';

export const stage3bMappings: Record<string, ItemMapping> = {
  "s3b-prob-intersection-lower-bound": {
    "objectiveIds": [
      "lo-probability-probability-spaces"
    ],
    "familyId": "s3b-prob-intersection-lower-bound"
  },
  "s3b-prob-two-branch-density": {
    "objectiveIds": [
      "lo-probability-random-variables"
    ],
    "familyId": "s3b-prob-two-branch-density"
  },
  "s3b-prob-fair-bit-couplings": {
    "objectiveIds": [
      "lo-probability-random-variables"
    ],
    "familyId": "s3b-prob-fair-bit-couplings"
  },
  "s3b-prob-host-mechanism": {
    "objectiveIds": [
      "lo-probability-conditional-probability"
    ],
    "familyId": "s3b-prob-host-mechanism"
  },
  "s3b-prob-reinforced-urn-backwards": {
    "objectiveIds": [
      "lo-probability-conditional-probability"
    ],
    "familyId": "s3b-prob-reinforced-urn-backwards"
  },
  "s3b-prob-geometric-tie": {
    "objectiveIds": [
      "lo-independent-order-comparison"
    ],
    "familyId": "s3b-prob-geometric-tie"
  },
  "s3b-prob-uniform-median": {
    "objectiveIds": [
      "lo-independent-order-comparison"
    ],
    "familyId": "s3b-prob-uniform-median"
  },
  "s3b-prob-tail-moments": {
    "objectiveIds": [
      "lo-probability-expectation"
    ],
    "familyId": "s3b-prob-tail-moments"
  },
  "s3b-prob-permutation-fixed-points": {
    "objectiveIds": [
      "lo-probability-expectation",
      "lo-variance-sum"
    ],
    "familyId": "s3b-prob-permutation-fixed-points"
  },
  "s3b-prob-exchangeable-share": {
    "objectiveIds": [
      "lo-probability-expectation"
    ],
    "familyId": "s3b-prob-exchangeable-share"
  },
  "s3b-prob-moments-without-mgf": {
    "objectiveIds": [
      "lo-probability-generating-functions"
    ],
    "familyId": "s3b-prob-moments-without-mgf"
  },
  "s3b-prob-cosine-squared-law": {
    "objectiveIds": [
      "lo-probability-generating-functions"
    ],
    "familyId": "s3b-prob-cosine-squared-law"
  },
  "s3b-prob-typical-growth": {
    "objectiveIds": [
      "lo-probability-laws-of-large-numbers"
    ],
    "familyId": "s3b-prob-typical-growth"
  },
  "s3b-prob-infinite-mean-average": {
    "objectiveIds": [
      "lo-probability-laws-of-large-numbers"
    ],
    "familyId": "s3b-prob-infinite-mean-average"
  },
  "s3b-prob-fluctuation-scales": {
    "objectiveIds": [
      "lo-probability-central-limit-theorem"
    ],
    "familyId": "s3b-prob-fluctuation-scales"
  },
  "s3b-prob-rare-event-row-sums": {
    "objectiveIds": [
      "lo-probability-central-limit-theorem",
      "lo-probability-generating-functions"
    ],
    "familyId": "s3b-prob-rare-event-row-sums"
  },
  "s3b-prob-clt-not-in-probability": {
    "objectiveIds": [
      "lo-probability-central-limit-theorem",
      "lo-probability-modes-of-convergence"
    ],
    "familyId": "s3b-prob-clt-not-in-probability"
  },
  "s3b-prob-markov-needs-nonnegative": {
    "objectiveIds": [
      "lo-probability-concentration-inequalities"
    ],
    "familyId": "s3b-prob-markov-needs-nonnegative"
  },
  "s3b-prob-poisson-chernoff": {
    "objectiveIds": [
      "lo-tail-bound-derivation"
    ],
    "familyId": "s3b-prob-poisson-chernoff"
  },
  "s3b-prob-sharp-one-sided-bound": {
    "objectiveIds": [
      "lo-tail-bound-derivation"
    ],
    "familyId": "s3b-prob-sharp-one-sided-bound"
  },
  "s3b-stat-moments-outside-support": {
    "objectiveIds": [
      "lo-statistics-estimation"
    ],
    "familyId": "s3b-stat-moments-outside-support"
  },
  "s3b-stat-inverse-variance-weights": {
    "objectiveIds": [
      "lo-statistics-estimation"
    ],
    "familyId": "s3b-stat-inverse-variance-weights"
  },
  "s3b-stat-constant-versus-mean": {
    "objectiveIds": [
      "lo-statistics-bias-variance-and-mse"
    ],
    "familyId": "s3b-stat-constant-versus-mean"
  },
  "s3b-stat-unbiased-squared-mean": {
    "objectiveIds": [
      "lo-statistics-bias-variance-and-mse",
      "lo-statistics-estimation"
    ],
    "familyId": "s3b-stat-unbiased-squared-mean"
  },
  "s3b-stat-standard-deviation-bias": {
    "objectiveIds": [
      "lo-statistics-bias-variance-and-mse"
    ],
    "familyId": "s3b-stat-standard-deviation-bias"
  },
  "s3b-stat-incomplete-minimal-statistic": {
    "objectiveIds": [
      "lo-statistics-sufficiency"
    ],
    "familyId": "s3b-stat-incomplete-minimal-statistic"
  },
  "s3b-stat-censored-exponential": {
    "objectiveIds": [
      "lo-statistics-maximum-likelihood"
    ],
    "familyId": "s3b-stat-censored-exponential"
  },
  "s3b-stat-simultaneous-coverage": {
    "objectiveIds": [
      "lo-multiple-inference"
    ],
    "familyId": "s3b-stat-simultaneous-coverage"
  },
  "s3b-stat-margin-sample-size": {
    "objectiveIds": [
      "lo-sample-size-planning"
    ],
    "familyId": "s3b-stat-margin-sample-size"
  },
  "s3b-stat-squared-interval-image": {
    "objectiveIds": [
      "lo-statistics-confidence-intervals"
    ],
    "familyId": "s3b-stat-squared-interval-image"
  },
  "s3b-stat-familywise-false-rejection": {
    "objectiveIds": [
      "lo-multiple-inference"
    ],
    "familyId": "s3b-stat-familywise-false-rejection"
  },
  "s3b-stat-power-sample-size": {
    "objectiveIds": [
      "lo-sample-size-planning",
      "lo-statistics-hypothesis-testing"
    ],
    "familyId": "s3b-stat-power-sample-size"
  },
  "s3b-stat-prediction-versus-mean": {
    "objectiveIds": [
      "lo-regression-uncertainty-identification"
    ],
    "familyId": "s3b-stat-prediction-versus-mean"
  },
  "s3b-stat-noisy-predictor-slope": {
    "objectiveIds": [
      "lo-regression-uncertainty-identification",
      "lo-statistics-regression"
    ],
    "familyId": "s3b-stat-noisy-predictor-slope"
  },
  "s3b-stat-redundant-group-indicators": {
    "objectiveIds": [
      "lo-regression-uncertainty-identification"
    ],
    "familyId": "s3b-stat-redundant-group-indicators"
  },
  "s3b-stat-asymmetric-loss-quantile": {
    "objectiveIds": [
      "lo-statistics-bayesian-inference"
    ],
    "familyId": "s3b-stat-asymmetric-loss-quantile"
  },
  "s3b-stat-improper-posterior": {
    "objectiveIds": [
      "lo-statistics-bayesian-inference"
    ],
    "familyId": "s3b-stat-improper-posterior"
  },
  "s3b-stat-median-beats-mean": {
    "objectiveIds": [
      "lo-asymptotic-comparison"
    ],
    "familyId": "s3b-stat-median-beats-mean"
  },
  "s3b-stat-thresholded-mean": {
    "objectiveIds": [
      "lo-asymptotic-comparison"
    ],
    "familyId": "s3b-stat-thresholded-mean"
  },
  "s3b-stat-likelihood-ratio-dimension": {
    "objectiveIds": [
      "lo-asymptotic-comparison",
      "lo-statistics-hypothesis-testing"
    ],
    "familyId": "s3b-stat-likelihood-ratio-dimension"
  }
};
