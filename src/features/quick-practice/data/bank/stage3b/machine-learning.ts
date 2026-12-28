import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3b-ml-bias-variance-total",
    "category": "Machine Learning",
    "subcategory": "Machine learning foundations",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "At a fixed input, $Y=f(x)+\\varepsilon$ with $E[\\varepsilon]=0$ and $\\operatorname{Var}(\\varepsilon)=1$. Over independent training sets, a fitted prediction has bias $2$ and variance $3$. What is its expected squared error for a new $Y$ at this input?",
    "answers": [
      "$6$",
      "$7$",
      "$8$",
      "$14$"
    ],
    "correctAnswer": 2,
    "explanation": "The expected squared error is $\\text{bias}^2+\\text{variance}+\\text{noise}=2^2+3+1=8$. The cross terms vanish because the noise in the new outcome is centred and independent of the training data. Adding the bias unsquared gives $6$, and omitting the noise gives $7$.",
    "objectiveIds": [
      "lo-bias-variance-validation"
    ],
    "knowledgeIds": [
      "result-prediction-error",
      "result-bias-variance"
    ],
    "hints": [
      "Three nonnegative terms contribute.",
      "Bias enters through its square."
    ],
    "familyId": "s3b-ml-bias-variance-total"
  },
  {
    "id": "s3b-ml-nested-cv-fit-count",
    "category": "Machine Learning",
    "subcategory": "Machine learning foundations",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "Nested cross-validation uses $5$ outer folds and $3$ inner folds to choose among $4$ settings. After each inner search, the best setting is refitted once on the whole outer training set. How many model fits are performed in total?",
    "answers": [
      "$65$",
      "$60$",
      "$20$",
      "$17$"
    ],
    "correctAnswer": 0,
    "explanation": "Each outer fold needs $4\\times3=12$ inner fits and one refit, so $13$ fits. Five outer folds give $5\\times13=65$. The value $60$ omits the refits. The inner loop selects the setting and the outer loop estimates the performance of the whole selection procedure, so different outer folds may select different settings.",
    "objectiveIds": [
      "lo-bias-variance-validation"
    ],
    "knowledgeIds": [
      "result-nested-cv"
    ],
    "hints": [
      "Count the fits inside one outer fold.",
      "Include the refit on the outer training set."
    ],
    "familyId": "s3b-ml-nested-cv-fit-count"
  },
  {
    "id": "s3b-ml-separable-logistic-regression",
    "category": "Machine Learning",
    "subcategory": "Supervised learning",
    "difficulty": "hard",
    "questionType": "counterexample_recognition",
    "prompt": "Training data are $x=-1$ with $y=0$ and $x=1$ with $y=1$. An unregularised logistic model $p=\\sigma(wx)$ is fitted by maximum likelihood over $w\\in\\mathbb R$. Which statement is correct?",
    "answers": [
      "The unique maximiser is $w=0$.",
      "The likelihood is unbounded, so the loss tends to $-\\infty$.",
      "Every $w>0$ is a maximiser, because it classifies both points correctly.",
      "No finite maximiser exists; adding $\\lambda w^2$ to the loss with $\\lambda>0$ gives a unique finite minimiser."
    ],
    "correctAnswer": 3,
    "explanation": "The negative log-likelihood is $2\\log(1+e^{-w})$. It is strictly decreasing with infimum $0$, which no finite $w$ attains, so gradient descent makes $w$ grow without limit. The likelihood itself is at most $1$. With $\\lambda w^2$ added, the loss is strictly convex and tends to infinity as $|w|\\to\\infty$, so it has exactly one minimiser. Correct classification alone does not maximise the likelihood.",
    "objectiveIds": [
      "lo-classifier-fitting-splits"
    ],
    "knowledgeIds": [
      "result-separable-logistic"
    ],
    "hints": [
      "Write the loss as a function of $w$.",
      "Is its infimum attained?"
    ],
    "familyId": "s3b-ml-separable-logistic-regression"
  },
  {
    "id": "s3b-ml-gini-split-gain",
    "category": "Machine Learning",
    "subcategory": "Supervised learning",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A classification-tree node has $4$ positive and $4$ negative examples. A split sends $3$ positives and $1$ negative to the left and the rest to the right. With Gini impurity $2p(1-p)$ and children weighted by size, what is the impurity decrease?",
    "answers": [
      "$1/4$",
      "$1/8$",
      "$3/8$",
      "$1/2$"
    ],
    "correctAnswer": 1,
    "explanation": "The parent impurity is $2\\cdot\\frac12\\cdot\\frac12=\\frac12$. The children have positive fractions $\\frac34$ and $\\frac14$, so each has impurity $2\\cdot\\frac34\\cdot\\frac14=\\frac38$. The weighted child impurity is $\\frac38$, and the decrease is $\\frac12-\\frac38=\\frac18$. The value $\\frac38$ is what remains after the split, not the improvement.",
    "objectiveIds": [
      "lo-classifier-fitting-splits"
    ],
    "knowledgeIds": [
      "result-gini-gain"
    ],
    "hints": [
      "Compute the impurity of the parent and of each child.",
      "Weight the children by their share of examples."
    ],
    "familyId": "s3b-ml-gini-split-gain"
  },
  {
    "id": "s3b-ml-explained-variance-share",
    "category": "Machine Learning",
    "subcategory": "Unsupervised learning",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "The covariance matrix of centred data has eigenvalues $5$, $3$, $1$ and $1$. What fraction of the total variance do the first two principal components retain?",
    "answers": [
      "$2/4$",
      "$34/36$",
      "$5/10$",
      "$8/10$"
    ],
    "correctAnswer": 3,
    "explanation": "The total variance is the trace of the covariance matrix, which equals the sum of the eigenvalues: $5+3+1+1=10$. The first two components retain $5+3=8$, a fraction of $8/10$. Eigenvalues of the covariance matrix are already variances, so squaring them, which gives $34/36$, is wrong.",
    "objectiveIds": [
      "lo-latent-structure-diagnostics"
    ],
    "knowledgeIds": [
      "ml-pca",
      "result-pca-explained-variance"
    ],
    "hints": [
      "Relate the total variance to the eigenvalues.",
      "Add the two largest."
    ],
    "familyId": "s3b-ml-explained-variance-share"
  },
  {
    "id": "s3b-ml-mixture-responsibility",
    "category": "Machine Learning",
    "subcategory": "Unsupervised learning",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A Gaussian mixture has equal weights and components $N(0,1)$ and $N(2,1)$. In the $E$-step of the EM algorithm, what responsibility does the second component receive for the observation $x=2$?",
    "answers": [
      "$\\frac1{1+e^{-2}}$",
      "$1$",
      "$\\frac1{1+e^{-4}}$",
      "$\\frac12$"
    ],
    "correctAnswer": 0,
    "explanation": "The responsibility is the posterior probability $\\frac{\\phi(x-2)}{\\phi(x)+\\phi(x-2)}$, as the weights are equal. At $x=2$ the densities are proportional to $e^{-2}$ and $1$, which gives $\\frac1{1+e^{-2}}\\approx0.881$. The assignment is soft: a value of $1$ would be the hard assignment used by $k$-means.",
    "objectiveIds": [
      "lo-latent-structure-diagnostics"
    ],
    "knowledgeIds": [
      "result-gaussian-mixture-em"
    ],
    "hints": [
      "Apply Bayes’ theorem to the component label.",
      "Compare the two densities at $x=2$."
    ],
    "familyId": "s3b-ml-mixture-responsibility"
  },
  {
    "id": "s3b-ml-gradient-norm-clipping",
    "category": "Machine Learning",
    "subcategory": "Optimisation and training",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "Gradient clipping by global Euclidean norm uses the threshold $5$. What does it return for the gradient $(6,8)$?",
    "answers": [
      "$(5,5)$",
      "$(3,4)$",
      "$(6,8)$",
      "$(1.2,1.6)$"
    ],
    "correctAnswer": 1,
    "explanation": "The norm is $\\sqrt{36+64}=10$, which exceeds $5$, so the whole vector is multiplied by $5/10$ to give $(3,4)$. The direction is unchanged. Clipping each coordinate at $5$ would give $(5,5)$, which has a different direction and a norm above $5$.",
    "objectiveIds": [
      "lo-update-modifications"
    ],
    "knowledgeIds": [
      "result-gradient-clipping"
    ],
    "hints": [
      "Compare the norm with the threshold.",
      "Rescale the whole vector."
    ],
    "familyId": "s3b-ml-gradient-norm-clipping"
  },
  {
    "id": "s3b-ml-proximal-l1-step",
    "category": "Machine Learning",
    "subcategory": "Optimisation and training",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "For the objective $g(w)+0.6|w|$, one proximal-gradient step first computes $v=w-\\eta g'(w)$ and then returns $\\operatorname{sign}(v)\\max(|v|-0.6\\eta,0)$. With $w=1$, $g'(1)=1.5$ and $\\eta=0.5$, what is the result?",
    "answers": [
      "$-0.05$",
      "$0.25$",
      "$0$",
      "$-0.35$"
    ],
    "correctAnswer": 2,
    "explanation": "The gradient step gives $v=1-0.5\\cdot1.5=0.25$. The threshold is $0.6\\cdot0.5=0.3$, which exceeds $|v|$, so the result is exactly $0$. Soft thresholding is how an $L^1$ penalty produces exact zeros. Subtracting without the maximum would give $-0.05$, which crosses zero incorrectly.",
    "objectiveIds": [
      "lo-update-modifications"
    ],
    "knowledgeIds": [
      "result-soft-threshold"
    ],
    "hints": [
      "Take the gradient step on $g$ alone.",
      "Compare $|v|$ with the threshold."
    ],
    "familyId": "s3b-ml-proximal-l1-step"
  },
  {
    "id": "s3b-ml-attention-score-scaling",
    "category": "Machine Learning",
    "subcategory": "Neural networks and deep learning",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "The components of the query $q$ and key $k$ in $\\mathbb R^{64}$ are all independent with mean $0$ and variance $1$. What are the variances of $q\\cdot k$ and of $q\\cdot k/\\sqrt{64}$?",
    "answers": [
      "$64$ and $8$",
      "$8$ and $1$",
      "$64$ and $1$",
      "$1$ and $1/64$"
    ],
    "correctAnswer": 2,
    "explanation": "Each product $q_ik_i$ has mean $0$ and variance $E[q_i^2]E[k_i^2]=1$. The $64$ products are independent, so the sum has variance $64$. Dividing by $\\sqrt{64}=8$ divides the variance by $64$ and gives $1$. Without the scaling, large scores can push the softmax towards a one-hot output with very small gradients.",
    "objectiveIds": [
      "lo-network-signal-symmetry"
    ],
    "knowledgeIds": [
      "result-attention-scaling"
    ],
    "hints": [
      "Find the variance of one product.",
      "A scale factor enters the variance squared."
    ],
    "familyId": "s3b-ml-attention-score-scaling"
  },
  {
    "id": "s3b-ml-identical-hidden-units",
    "category": "Machine Learning",
    "subcategory": "Neural networks and deep learning",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "A network with one hidden layer has two tanh units with identical input weights, biases and output weights. It is trained by deterministic full-batch gradient descent with one common learning rate. What happens to these two units?",
    "answers": [
      "They separate after the first step, because backpropagation visits them in a different order.",
      "One of them becomes zero.",
      "They separate if the learning rate is small enough.",
      "They receive equal gradients and stay identical at every step."
    ],
    "correctAnswer": 3,
    "explanation": "The two units have the same activations and the same output weights, so the chain rule gives equal gradients for their corresponding parameters. Equal parameters updated by equal amounts remain equal, and induction covers every step. The pair behaves like one unit with a doubled contribution. Random initialisation breaks this symmetry; dropout can also break it during training.",
    "objectiveIds": [
      "lo-network-signal-symmetry"
    ],
    "knowledgeIds": [
      "result-hidden-unit-symmetry"
    ],
    "hints": [
      "Compare the gradients of corresponding parameters.",
      "Use induction over the steps."
    ],
    "familyId": "s3b-ml-identical-hidden-units"
  },
  {
    "id": "s3b-ml-two-step-return",
    "category": "Machine Learning",
    "subcategory": "Reinforcement learning",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "An episode gives $R_1=1$ and $R_2=2$ and then reaches the nonterminal state $S_2$, whose current value estimate is $8$. With $\\gamma=1/2$, what is the two-step target $R_1+\\gamma R_2+\\gamma^2V(S_2)$ for $S_0$, and what is the $\\mathrm{TD}(0)$ target if $V(S_1)=4$?",
    "answers": [
      "$4$ and $3$",
      "$6$ and $3$",
      "$4$ and $5$",
      "$2$ and $3$"
    ],
    "correctAnswer": 0,
    "explanation": "The two-step target is $1+\\frac12\\cdot2+\\frac14\\cdot8=4$. The $\\mathrm{TD}(0)$ target is $R_1+\\gamma V(S_1)=1+\\frac12\\cdot4=3$. The bootstrap value after two steps is discounted twice; discounting it once gives $6$. The two targets differ because they replace the unknown later rewards by estimates at different times.",
    "objectiveIds": [
      "lo-returns-and-iteration"
    ],
    "knowledgeIds": [
      "result-n-step-return"
    ],
    "hints": [
      "Discount each term by its delay.",
      "The bootstrap value gets the largest delay."
    ],
    "familyId": "s3b-ml-two-step-return"
  },
  {
    "id": "s3b-ml-value-iteration-error-bound",
    "category": "Machine Learning",
    "subcategory": "Reinforcement learning",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "The Bellman optimality operator of a finite discounted problem is a $\\gamma$-contraction in the maximum norm, with $\\gamma=0.9$. If $\\|V_0-V^*\\|_\\infty=10$, what is the smallest $k$ for which this property guarantees $\\|V_k-V^*\\|_\\infty\\le1$? Use $\\ln10\\approx2.3026$ and $\\ln0.9\\approx-0.1054$.",
    "answers": [
      "$10$",
      "$21$",
      "$22$",
      "$9$"
    ],
    "correctAnswer": 2,
    "explanation": "Since $V^*$ is the fixed point, $\\|V_k-V^*\\|_\\infty\\le0.9^k\\cdot10$. The guarantee needs $0.9^k\\le0.1$, so $k\\ge2.3026/0.1054\\approx21.85$ and hence $k=22$. Rounding down to $21$ leaves the bound at about $1.09$. A linear estimate of one unit per step is not valid, because the bound shrinks geometrically.",
    "objectiveIds": [
      "lo-returns-and-iteration"
    ],
    "knowledgeIds": [
      "result-value-iteration-contraction"
    ],
    "hints": [
      "Apply the contraction $k$ times.",
      "Solve for $k$ and round in the right direction."
    ],
    "familyId": "s3b-ml-value-iteration-error-bound"
  },
  {
    "id": "s3b-ml-kl-direction-bimodal",
    "category": "Machine Learning",
    "subcategory": "Probabilistic and Bayesian machine learning",
    "difficulty": "hard",
    "questionType": "counterexample_recognition",
    "prompt": "Let $p=\\frac12N(-3,1)+\\frac12N(3,1)$. A single Gaussian $q$ is fitted to $p$. Which statement about the two directions of KL divergence is correct?",
    "answers": [
      "Both $\\mathrm{KL}(p\\|q)$ and $\\mathrm{KL}(q\\|p)$ are minimised by $N(0,10)$.",
      "$\\mathrm{KL}(p\\|q)$ is minimised by $N(0,10)$; $q=N(3,1)$ has $\\mathrm{KL}(q\\|p)\\le\\log2$, which is smaller than for $q=N(0,10)$.",
      "$\\mathrm{KL}(p\\|q)$ is minimised by $N(3,1)$; $\\mathrm{KL}(q\\|p)$ is minimised by $N(0,10)$.",
      "$\\mathrm{KL}(p\\|q)$ is minimised by $N(0,1)$, the average of the two components."
    ],
    "correctAnswer": 1,
    "explanation": "Minimising $\\mathrm{KL}(p\\|q)$ over Gaussians maximises $E_p[\\log q]$, which matches the mean $0$ and the variance $1+3^2=10$. For $q=N(3,1)$, $p\\ge\\frac12q$ gives $\\mathrm{KL}(q\\|p)\\le\\log2\\approx0.693$. For $N(0,10)$, numerical integration gives $\\mathrm{KL}(q\\|p)\\approx0.938$, because $q$ puts mass between and beyond the modes, where $p$ is small. Reverse KL therefore favours covering one mode here, and forward KL favours covering both.",
    "objectiveIds": [
      "lo-bayesian-model-tools"
    ],
    "knowledgeIds": [
      "result-kl-directions"
    ],
    "hints": [
      "For $\\mathrm{KL}(p\\|q)$, match moments.",
      "For $\\mathrm{KL}(q\\|p)$, bound $p$ below by one of its components."
    ],
    "familyId": "s3b-ml-kl-direction-bimodal"
  },
  {
    "id": "s3b-ml-coin-bayes-factor",
    "category": "Machine Learning",
    "subcategory": "Probabilistic and Bayesian machine learning",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A coin gives heads on all $4$ independent tosses. Model $M_0$ fixes $P(\\text{heads})=\\frac12$. Model $M_1$ gives $P(\\text{heads})$ a uniform prior on $[0,1]$. What is the Bayes factor for $M_1$ against $M_0$?",
    "answers": [
      "$16$",
      "$5/16$",
      "$4$",
      "$16/5$"
    ],
    "correctAnswer": 3,
    "explanation": "The marginal likelihood of $M_1$ averages the likelihood over the prior: $\\int_0^1\\theta^4\\,d\\theta=\\frac15$. For $M_0$ it is $(\\frac12)^4=\\frac1{16}$. The Bayes factor is $\\frac{1/5}{1/16}=\\frac{16}5=3.2$. Using the maximum likelihood value $\\theta=1$ instead of the average gives $16$, which ignores the penalty for spreading the prior over other values.",
    "objectiveIds": [
      "lo-bayesian-model-tools"
    ],
    "knowledgeIds": [
      "result-bayes-factor"
    ],
    "hints": [
      "Average the likelihood over each prior.",
      "Divide in the stated order."
    ],
    "familyId": "s3b-ml-coin-bayes-factor"
  },
  {
    "id": "s3b-ml-backpropagation-through-time",
    "category": "Machine Learning",
    "subcategory": "Time series and sequential machine learning",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A linear recurrent model has $h_0=1$ and $h_t=wh_{t-1}$ with the same weight $w$ at every step. At $w=2$, what are $\\partial h_3/\\partial h_0$ and the total derivative $dh_3/dw$?",
    "answers": [
      "$8$ and $4$",
      "$8$ and $12$",
      "$12$ and $8$",
      "$6$ and $12$"
    ],
    "correctAnswer": 1,
    "explanation": "Since $h_3=w^3h_0$, $\\partial h_3/\\partial h_0=w^3=8$ and $dh_3/dw=3w^2h_0=12$. Backpropagation through time gives the same value by adding one contribution of $w^2h_0=4$ for each of the three uses of $w$. Reporting $4$ keeps only one use. For $|w|\\ne1$ the factor $w^t$ vanishes or explodes as $t$ grows.",
    "objectiveIds": [
      "lo-recurrent-and-state-space"
    ],
    "knowledgeIds": [
      "result-bptt"
    ],
    "hints": [
      "Unroll the recursion.",
      "A shared weight contributes at every step."
    ],
    "familyId": "s3b-ml-backpropagation-through-time"
  },
  {
    "id": "s3b-ml-scalar-kalman-update",
    "category": "Machine Learning",
    "subcategory": "Time series and sequential machine learning",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A state follows $X_t=X_{t-1}+\\eta_t$ and is observed as $Y_t=X_t+\\varepsilon_t$, with independent Gaussian noises of variances $1$ and $4$. The previous filtered distribution is $N(2,3)$. After observing $Y_t=6$, what is the new filtered distribution?",
    "answers": [
      "$N(4,2)$",
      "$N(4,4)$",
      "$N(26/7,12/7)$",
      "$N(6,4)$"
    ],
    "correctAnswer": 0,
    "explanation": "Prediction leaves the mean at $2$ and increases the variance to $3+1=4$. The Kalman gain is $K=\\frac4{4+4}=\\frac12$. The updated mean is $2+\\frac12(6-2)=4$ and the updated variance is $(1-\\frac12)\\cdot4=2$. Omitting the prediction step uses $K=\\frac37$ and gives $N(\\frac{26}7,\\frac{12}7)$.",
    "objectiveIds": [
      "lo-recurrent-and-state-space"
    ],
    "knowledgeIds": [
      "result-kalman-scalar"
    ],
    "hints": [
      "Predict first: what happens to the variance?",
      "Weigh the prediction against the observation by their variances."
    ],
    "familyId": "s3b-ml-scalar-kalman-update"
  },
  {
    "id": "s3b-ml-brier-calibration",
    "category": "Machine Learning",
    "subcategory": "Evaluation and generalisation",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In a group of cases an event has probability $0.6$. A model assigns probability $0.8$ to every case, and another assigns $0.6$. What are their expected Brier scores, the mean squared differences between the forecast and the $0/1$ outcome?",
    "answers": [
      "$0.04$ and $0$",
      "$0.24$ and $0.24$",
      "$0.20$ and $0.40$",
      "$0.28$ and $0.24$"
    ],
    "correctAnswer": 3,
    "explanation": "For a forecast $f$ and event probability $p$, the expected score is $p(1-f)^2+(1-p)f^2=(f-p)^2+p(1-p)$. For $f=0.8$ it is $0.04+0.24=0.28$, and for $f=0.6$ it is $0.24$. The calibrated forecast has the smaller expected loss, but its score is not $0$, because the outcome remains uncertain.",
    "objectiveIds": [
      "lo-probability-forecast-evaluation"
    ],
    "knowledgeIds": [
      "result-brier-score"
    ],
    "hints": [
      "Average over the two outcomes.",
      "Separate miscalibration from outcome uncertainty."
    ],
    "familyId": "s3b-ml-brier-calibration"
  },
  {
    "id": "s3b-ml-precision-under-prevalence",
    "category": "Machine Learning",
    "subcategory": "Evaluation and generalisation",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "At a fixed threshold, a classifier has a true-positive rate of $0.9$ and a false-positive rate of $0.1$. Its precision is $0.9$ on a balanced test set. If these rates stay the same, what is the precision in a population with $1\\%$ positives?",
    "answers": [
      "$0.9$",
      "$1/12$",
      "$0.01$",
      "$1/11$"
    ],
    "correctAnswer": 1,
    "explanation": "Precision is $\\frac{0.9\\pi}{0.9\\pi+0.1(1-\\pi)}$ for prevalence $\\pi$. With $\\pi=0.01$ this is $\\frac{0.009}{0.009+0.099}=\\frac1{12}\\approx0.083$. The ROC curve depends only on the two rates, so it does not change with prevalence, but precision does. A balanced test set can therefore greatly overstate the precision seen in deployment.",
    "objectiveIds": [
      "lo-probability-forecast-evaluation"
    ],
    "knowledgeIds": [
      "result-precision-prevalence"
    ],
    "hints": [
      "Consider a population of $1000$ cases.",
      "Compare true positives with all predicted positives."
    ],
    "familyId": "s3b-ml-precision-under-prevalence"
  },
  {
    "id": "s3b-ml-target-encoding-leak",
    "category": "Machine Learning",
    "subcategory": "Applied machine learning and implementation",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "In a training table, each value of a categorical column occurs exactly once. The column is replaced by the mean target of its category, computed on the full training table, and a model is then trained on the same rows. What goes wrong?",
    "answers": [
      "The encoded column equals the target on every training row, so the model learns a leak.",
      "The encoded column is constant, so it carries no information.",
      "Nothing: test rows were not used.",
      "The encoding has infinite variance."
    ],
    "correctAnswer": 0,
    "explanation": "The mean over a category with one row is that row’s own target, so the new feature reproduces the label exactly. The model can fit the training data perfectly by copying it, and the relation disappears for new rows. Encodings should be computed out of fold, so that a row’s own target is excluded, usually with shrinkage towards the overall mean. Leakage can occur without using any test row.",
    "objectiveIds": [
      "lo-deployment-decisions"
    ],
    "knowledgeIds": [
      "result-target-encoding"
    ],
    "hints": [
      "Compute the encoding for a category with one row.",
      "Compare it with that row’s label."
    ],
    "familyId": "s3b-ml-target-encoding-leak"
  },
  {
    "id": "s3b-ml-cost-sensitive-threshold",
    "category": "Machine Learning",
    "subcategory": "Applied machine learning and implementation",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A calibrated classifier gives the probability $p$ that a case is positive. A false positive costs $1$, a false negative costs $4$, and correct decisions cost $0$. For which $p$ does predicting positive minimise the expected cost?",
    "answers": [
      "$p\\ge0.5$",
      "$p\\ge0.8$",
      "$p\\ge0.2$",
      "$p\\ge0.25$"
    ],
    "correctAnswer": 2,
    "explanation": "Predicting positive has expected cost $1-p$, and predicting negative has expected cost $4p$. Positive is at least as good when $1-p\\le4p$, that is $p\\ge\\frac15$. The threshold is $\\frac{c_{FP}}{c_{FP}+c_{FN}}$. The usual value $0.5$ is optimal only for equal costs. Using the cost ratio $\\frac14$ as the probability threshold confuses odds with probability.",
    "objectiveIds": [
      "lo-deployment-decisions"
    ],
    "knowledgeIds": [
      "result-cost-threshold"
    ],
    "hints": [
      "Write the expected cost of each decision.",
      "Compare them as functions of $p$."
    ],
    "familyId": "s3b-ml-cost-sensitive-threshold"
  }
] satisfies MultipleChoiceQuestion[];
