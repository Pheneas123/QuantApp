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
  }
};
