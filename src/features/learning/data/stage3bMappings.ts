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
  },
  "s3b-measure-singleton-generated": {
    "objectiveIds": [
      "lo-measure-theory-sigma-algebras"
    ],
    "familyId": "s3b-measure-singleton-generated"
  },
  "s3b-measure-increasing-union-sigma": {
    "objectiveIds": [
      "lo-measure-theory-sigma-algebras"
    ],
    "familyId": "s3b-measure-increasing-union-sigma"
  },
  "s3b-measure-measurable-absolute-value": {
    "objectiveIds": [
      "lo-measure-theory-measurable-functions"
    ],
    "familyId": "s3b-measure-measurable-absolute-value"
  },
  "s3b-measure-convergence-set": {
    "objectiveIds": [
      "lo-measure-theory-measurable-functions"
    ],
    "familyId": "s3b-measure-convergence-set"
  },
  "s3b-measure-information-in-square": {
    "objectiveIds": [
      "lo-measure-theory-measurable-functions"
    ],
    "familyId": "s3b-measure-information-in-square"
  },
  "s3b-measure-positive-length-cantor": {
    "objectiveIds": [
      "lo-lebesgue-length-computation"
    ],
    "familyId": "s3b-measure-positive-length-cantor"
  },
  "s3b-measure-affine-image-length": {
    "objectiveIds": [
      "lo-lebesgue-length-computation"
    ],
    "familyId": "s3b-measure-affine-image-length"
  },
  "s3b-measure-rational-modification": {
    "objectiveIds": [
      "lo-measure-theory-lebesgue-integration"
    ],
    "familyId": "s3b-measure-rational-modification"
  },
  "s3b-measure-worst-small-set": {
    "objectiveIds": [
      "lo-measure-theory-lebesgue-integration"
    ],
    "familyId": "s3b-measure-worst-small-set"
  },
  "s3b-measure-exponential-series-integral": {
    "objectiveIds": [
      "lo-measure-theory-convergence-theorems"
    ],
    "familyId": "s3b-measure-exponential-series-integral"
  },
  "s3b-measure-product-region-area": {
    "objectiveIds": [
      "lo-measure-theory-product-measures"
    ],
    "familyId": "s3b-measure-product-region-area"
  },
  "s3b-measure-split-off-singular-part": {
    "objectiveIds": [
      "lo-measure-theory-radon-nikodym-theorem",
      "lo-law-decomposition"
    ],
    "familyId": "s3b-measure-split-off-singular-part"
  },
  "s3b-measure-sliding-intervals": {
    "objectiveIds": [
      "lo-convergence-in-measure"
    ],
    "familyId": "s3b-measure-sliding-intervals"
  },
  "s3b-measure-continuity-versus-equality": {
    "objectiveIds": [
      "lo-measure-theory-almost-sure-almost-everywhere-concepts"
    ],
    "familyId": "s3b-measure-continuity-versus-equality"
  },
  "s3b-measure-continuous-equal-everywhere": {
    "objectiveIds": [
      "lo-measure-theory-almost-sure-almost-everywhere-concepts"
    ],
    "familyId": "s3b-measure-continuous-equal-everywhere"
  },
  "s3b-measure-summable-exceptional-sets": {
    "objectiveIds": [
      "lo-convergence-in-measure"
    ],
    "familyId": "s3b-measure-summable-exceptional-sets"
  },
  "s3b-measure-generator-without-intersections": {
    "objectiveIds": [
      "lo-measure-theory-probability-measures"
    ],
    "familyId": "s3b-measure-generator-without-intersections"
  },
  "s3b-measure-distribution-function-jumps": {
    "objectiveIds": [
      "lo-law-decomposition"
    ],
    "familyId": "s3b-measure-distribution-function-jumps"
  },
  "s3b-measure-singular-continuous-law": {
    "objectiveIds": [
      "lo-law-decomposition"
    ],
    "familyId": "s3b-measure-singular-continuous-law"
  },
  "s3b-measure-diagonal-joint-law": {
    "objectiveIds": [
      "lo-law-decomposition",
      "lo-measure-theory-product-measures"
    ],
    "familyId": "s3b-measure-diagonal-joint-law"
  },
  "s3b-process-biased-ruin": {
    "objectiveIds": [
      "lo-random-walk-ruin-maximum"
    ],
    "familyId": "s3b-process-biased-ruin"
  },
  "s3b-process-fair-walk-duration": {
    "objectiveIds": [
      "lo-random-walk-ruin-maximum"
    ],
    "familyId": "s3b-process-fair-walk-duration"
  },
  "s3b-process-discrete-walk-maximum": {
    "objectiveIds": [
      "lo-random-walk-ruin-maximum"
    ],
    "familyId": "s3b-process-discrete-walk-maximum"
  },
  "s3b-process-hitting-time-scaling": {
    "objectiveIds": [
      "lo-brownian-scaling-exit"
    ],
    "familyId": "s3b-process-hitting-time-scaling"
  },
  "s3b-process-midpoint-given-endpoint": {
    "objectiveIds": [
      "lo-gaussian-process-conditioning"
    ],
    "familyId": "s3b-process-midpoint-given-endpoint"
  },
  "s3b-process-two-sided-exit": {
    "objectiveIds": [
      "lo-brownian-scaling-exit",
      "lo-stochastic-processes-stopping-times"
    ],
    "familyId": "s3b-process-two-sided-exit"
  },
  "s3b-process-ou-conditional-mean": {
    "objectiveIds": [
      "lo-gaussian-process-conditioning"
    ],
    "familyId": "s3b-process-ou-conditional-mean"
  },
  "s3b-process-bridge-independence": {
    "objectiveIds": [
      "lo-gaussian-process-conditioning"
    ],
    "familyId": "s3b-process-bridge-independence"
  },
  "s3b-process-single-server-queue": {
    "objectiveIds": [
      "lo-stochastic-processes-birth-death-processes"
    ],
    "familyId": "s3b-process-single-server-queue"
  },
  "s3b-process-time-to-empty": {
    "objectiveIds": [
      "lo-birth-death-hitting"
    ],
    "familyId": "s3b-process-time-to-empty"
  },
  "s3b-process-branching-extinction": {
    "objectiveIds": [
      "lo-birth-death-hitting"
    ],
    "familyId": "s3b-process-branching-extinction"
  },
  "s3b-process-mixed-levy-moments": {
    "objectiveIds": [
      "lo-stochastic-processes-levy-processes"
    ],
    "familyId": "s3b-process-mixed-levy-moments"
  },
  "s3b-process-bounded-increment-law": {
    "objectiveIds": [
      "lo-stochastic-processes-levy-processes"
    ],
    "familyId": "s3b-process-bounded-increment-law"
  },
  "s3b-process-brownian-at-poisson-times": {
    "objectiveIds": [
      "lo-stochastic-processes-levy-processes"
    ],
    "familyId": "s3b-process-brownian-at-poisson-times"
  },
  "s3b-process-race-of-streams": {
    "objectiveIds": [
      "lo-poisson-superposition-inspection"
    ],
    "familyId": "s3b-process-race-of-streams"
  },
  "s3b-process-interval-around-inspection": {
    "objectiveIds": [
      "lo-poisson-superposition-inspection"
    ],
    "familyId": "s3b-process-interval-around-inspection"
  },
  "s3b-process-time-varying-rate": {
    "objectiveIds": [
      "lo-stochastic-processes-poisson-processes"
    ],
    "familyId": "s3b-process-time-varying-rate"
  },
  "s3b-process-reflected-information": {
    "objectiveIds": [
      "lo-stochastic-processes-filtrations"
    ],
    "familyId": "s3b-process-reflected-information"
  },
  "s3b-process-graph-return-time": {
    "objectiveIds": [
      "lo-stochastic-processes-markov-chains"
    ],
    "familyId": "s3b-process-graph-return-time"
  },
  "s3b-process-time-versus-visits": {
    "objectiveIds": [
      "lo-stochastic-processes-continuous-time-markov-chains"
    ],
    "familyId": "s3b-process-time-versus-visits"
  },
  "s3b-calc-conditional-square": {
    "objectiveIds": [
      "lo-stochastic-calculus-brownian-motion-properties"
    ],
    "familyId": "s3b-calc-conditional-square"
  },
  "s3b-calc-conditional-exponential": {
    "objectiveIds": [
      "lo-stochastic-calculus-brownian-motion-properties"
    ],
    "familyId": "s3b-calc-conditional-exponential"
  },
  "s3b-calc-square-root-drift-nonuniqueness": {
    "objectiveIds": [
      "lo-sde-uniqueness-beyond-lipschitz"
    ],
    "familyId": "s3b-calc-square-root-drift-nonuniqueness"
  },
  "s3b-calc-square-root-diffusion-uniqueness": {
    "objectiveIds": [
      "lo-sde-uniqueness-beyond-lipschitz"
    ],
    "familyId": "s3b-calc-square-root-diffusion-uniqueness"
  },
  "s3b-calc-represent-squared-terminal": {
    "objectiveIds": [
      "lo-stochastic-calculus-martingale-representation"
    ],
    "familyId": "s3b-calc-represent-squared-terminal"
  },
  "s3b-calc-representation-needs-filtration": {
    "objectiveIds": [
      "lo-stochastic-calculus-martingale-representation"
    ],
    "familyId": "s3b-calc-representation-needs-filtration"
  },
  "s3b-calc-discounted-quadratic-payoff": {
    "objectiveIds": [
      "lo-stochastic-calculus-feynman-kac"
    ],
    "familyId": "s3b-calc-discounted-quadratic-payoff"
  },
  "s3b-calc-running-cost": {
    "objectiveIds": [
      "lo-stochastic-calculus-feynman-kac"
    ],
    "familyId": "s3b-calc-running-cost"
  },
  "s3b-calc-drifted-exit-probability": {
    "objectiveIds": [
      "lo-generator-applications"
    ],
    "familyId": "s3b-calc-drifted-exit-probability"
  },
  "s3b-calc-read-coefficients": {
    "objectiveIds": [
      "lo-stochastic-calculus-infinitesimal-generators"
    ],
    "familyId": "s3b-calc-read-coefficients"
  },
  "s3b-calc-quartic-potential-density": {
    "objectiveIds": [
      "lo-kolmogorov-solutions"
    ],
    "familyId": "s3b-calc-quartic-potential-density"
  },
  "s3b-calc-backward-in-starting-point": {
    "objectiveIds": [
      "lo-kolmogorov-solutions"
    ],
    "familyId": "s3b-calc-backward-in-starting-point"
  },
  "s3b-calc-coefficients-from-martingales": {
    "objectiveIds": [
      "lo-stochastic-calculus-martingale-problems"
    ],
    "familyId": "s3b-calc-coefficients-from-martingales"
  },
  "s3b-calc-volatility-survives-measure-change": {
    "objectiveIds": [
      "lo-stochastic-calculus-girsanov-theorem"
    ],
    "familyId": "s3b-calc-volatility-survives-measure-change"
  },
  "s3b-calc-tilted-second-moment": {
    "objectiveIds": [
      "lo-stochastic-calculus-girsanov-theorem"
    ],
    "familyId": "s3b-calc-tilted-second-moment"
  },
  "s3b-calc-strict-local-martingale": {
    "objectiveIds": [
      "lo-stochastic-calculus-local-martingales"
    ],
    "familyId": "s3b-calc-strict-local-martingale"
  },
  "s3b-calc-maximum-of-gaussian-martingale": {
    "objectiveIds": [
      "lo-stochastic-calculus-continuous-martingales"
    ],
    "familyId": "s3b-calc-maximum-of-gaussian-martingale"
  },
  "s3b-calc-absolute-value-decomposition": {
    "objectiveIds": [
      "lo-stochastic-calculus-semimartingales"
    ],
    "familyId": "s3b-calc-absolute-value-decomposition"
  },
  "s3b-calc-affine-sde-second-moment": {
    "objectiveIds": [
      "lo-stochastic-calculus-stochastic-differential-equations",
      "lo-ito-transform"
    ],
    "familyId": "s3b-calc-affine-sde-second-moment"
  },
  "s3b-calc-skewed-ito-integral": {
    "objectiveIds": [
      "lo-stochastic-calculus-ito-integral"
    ],
    "familyId": "s3b-calc-skewed-ito-integral"
  },
  "s3b-prog-switch-fallthrough": {
    "objectiveIds": [
      "lo-cpp-conversions-control-flow"
    ],
    "familyId": "s3b-prog-switch-fallthrough"
  },
  "s3b-prog-signed-unsigned-comparison": {
    "objectiveIds": [
      "lo-cpp-conversions-control-flow"
    ],
    "familyId": "s3b-prog-signed-unsigned-comparison"
  },
  "s3b-prog-accumulate-initial-type": {
    "objectiveIds": [
      "lo-cpp-algorithm-contracts"
    ],
    "familyId": "s3b-prog-accumulate-initial-type"
  },
  "s3b-prog-sort-comparator-contract": {
    "objectiveIds": [
      "lo-cpp-algorithm-contracts"
    ],
    "familyId": "s3b-prog-sort-comparator-contract"
  },
  "s3b-prog-member-initialisation-order": {
    "objectiveIds": [
      "lo-cpp-object-construction"
    ],
    "familyId": "s3b-prog-member-initialisation-order"
  },
  "s3b-prog-nonvirtual-destructor": {
    "objectiveIds": [
      "lo-cpp-object-construction"
    ],
    "familyId": "s3b-prog-nonvirtual-destructor"
  },
  "s3b-prog-structured-binding-copy": {
    "objectiveIds": [
      "lo-cpp-ranges-bindings"
    ],
    "familyId": "s3b-prog-structured-binding-copy"
  },
  "s3b-prog-lazy-transform-view": {
    "objectiveIds": [
      "lo-cpp-ranges-bindings"
    ],
    "familyId": "s3b-prog-lazy-transform-view"
  },
  "s3b-prog-for-else-no-break": {
    "objectiveIds": [
      "lo-python-scope-control"
    ],
    "familyId": "s3b-prog-for-else-no-break"
  },
  "s3b-prog-unbound-local": {
    "objectiveIds": [
      "lo-python-scope-control"
    ],
    "familyId": "s3b-prog-unbound-local"
  },
  "s3b-prog-equal-numeric-keys": {
    "objectiveIds": [
      "lo-python-containers-aliasing"
    ],
    "familyId": "s3b-prog-equal-numeric-keys"
  },
  "s3b-prog-repeated-row-alias": {
    "objectiveIds": [
      "lo-python-containers-aliasing"
    ],
    "familyId": "s3b-prog-repeated-row-alias"
  },
  "s3b-prog-elementwise-versus-matmul": {
    "objectiveIds": [
      "lo-numpy-dtypes-products"
    ],
    "familyId": "s3b-prog-elementwise-versus-matmul"
  },
  "s3b-prog-uint8-array-wraparound": {
    "objectiveIds": [
      "lo-numpy-dtypes-products"
    ],
    "familyId": "s3b-prog-uint8-array-wraparound"
  },
  "s3b-prog-quadratic-merge-recurrence": {
    "objectiveIds": [
      "lo-programming-algorithms-and-complexity"
    ],
    "familyId": "s3b-prog-quadratic-merge-recurrence"
  },
  "s3b-prog-dijkstra-negative-edge": {
    "objectiveIds": [
      "lo-shortest-path-conditions"
    ],
    "familyId": "s3b-prog-dijkstra-negative-edge"
  },
  "s3b-prog-unsigned-countdown": {
    "objectiveIds": [
      "lo-programming-debugging-and-code-analysis"
    ],
    "familyId": "s3b-prog-unsigned-countdown"
  },
  "s3b-prog-remove-during-iteration": {
    "objectiveIds": [
      "lo-programming-debugging-and-code-analysis"
    ],
    "familyId": "s3b-prog-remove-during-iteration"
  },
  "s3b-prog-finite-difference-step": {
    "objectiveIds": [
      "lo-numerical-error-control"
    ],
    "familyId": "s3b-prog-finite-difference-step"
  },
  "s3b-prog-one-minus-cosine": {
    "objectiveIds": [
      "lo-numerical-error-control"
    ],
    "familyId": "s3b-prog-one-minus-cosine"
  },
  "s3b-ml-bias-variance-total": {
    "objectiveIds": [
      "lo-bias-variance-validation"
    ],
    "familyId": "s3b-ml-bias-variance-total"
  },
  "s3b-ml-nested-cv-fit-count": {
    "objectiveIds": [
      "lo-bias-variance-validation"
    ],
    "familyId": "s3b-ml-nested-cv-fit-count"
  },
  "s3b-ml-separable-logistic-regression": {
    "objectiveIds": [
      "lo-classifier-fitting-splits"
    ],
    "familyId": "s3b-ml-separable-logistic-regression"
  },
  "s3b-ml-gini-split-gain": {
    "objectiveIds": [
      "lo-classifier-fitting-splits"
    ],
    "familyId": "s3b-ml-gini-split-gain"
  },
  "s3b-ml-explained-variance-share": {
    "objectiveIds": [
      "lo-latent-structure-diagnostics"
    ],
    "familyId": "s3b-ml-explained-variance-share"
  },
  "s3b-ml-mixture-responsibility": {
    "objectiveIds": [
      "lo-latent-structure-diagnostics"
    ],
    "familyId": "s3b-ml-mixture-responsibility"
  },
  "s3b-ml-gradient-norm-clipping": {
    "objectiveIds": [
      "lo-update-modifications"
    ],
    "familyId": "s3b-ml-gradient-norm-clipping"
  },
  "s3b-ml-proximal-l1-step": {
    "objectiveIds": [
      "lo-update-modifications"
    ],
    "familyId": "s3b-ml-proximal-l1-step"
  },
  "s3b-ml-attention-score-scaling": {
    "objectiveIds": [
      "lo-network-signal-symmetry"
    ],
    "familyId": "s3b-ml-attention-score-scaling"
  },
  "s3b-ml-identical-hidden-units": {
    "objectiveIds": [
      "lo-network-signal-symmetry"
    ],
    "familyId": "s3b-ml-identical-hidden-units"
  },
  "s3b-ml-two-step-return": {
    "objectiveIds": [
      "lo-returns-and-iteration"
    ],
    "familyId": "s3b-ml-two-step-return"
  },
  "s3b-ml-value-iteration-error-bound": {
    "objectiveIds": [
      "lo-returns-and-iteration"
    ],
    "familyId": "s3b-ml-value-iteration-error-bound"
  },
  "s3b-ml-kl-direction-bimodal": {
    "objectiveIds": [
      "lo-bayesian-model-tools"
    ],
    "familyId": "s3b-ml-kl-direction-bimodal"
  },
  "s3b-ml-coin-bayes-factor": {
    "objectiveIds": [
      "lo-bayesian-model-tools"
    ],
    "familyId": "s3b-ml-coin-bayes-factor"
  },
  "s3b-ml-backpropagation-through-time": {
    "objectiveIds": [
      "lo-recurrent-and-state-space"
    ],
    "familyId": "s3b-ml-backpropagation-through-time"
  },
  "s3b-ml-scalar-kalman-update": {
    "objectiveIds": [
      "lo-recurrent-and-state-space"
    ],
    "familyId": "s3b-ml-scalar-kalman-update"
  },
  "s3b-ml-brier-calibration": {
    "objectiveIds": [
      "lo-probability-forecast-evaluation"
    ],
    "familyId": "s3b-ml-brier-calibration"
  },
  "s3b-ml-precision-under-prevalence": {
    "objectiveIds": [
      "lo-probability-forecast-evaluation"
    ],
    "familyId": "s3b-ml-precision-under-prevalence"
  },
  "s3b-ml-target-encoding-leak": {
    "objectiveIds": [
      "lo-deployment-decisions"
    ],
    "familyId": "s3b-ml-target-encoding-leak"
  },
  "s3b-ml-cost-sensitive-threshold": {
    "objectiveIds": [
      "lo-deployment-decisions"
    ],
    "familyId": "s3b-ml-cost-sensitive-threshold"
  }
};
