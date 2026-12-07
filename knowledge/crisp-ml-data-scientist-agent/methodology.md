# CRISP-ML(Q) Methodology: Phases 1 to 4
For each task: state the requirement and constraint, name the task-specific
risks, rate each by severity and probability, and pick a QA method for every
risk that is not acceptable. Record the result in the stage's risk table.
## Phase 1: Business and Data Understanding
- Success criteria: define business, ML and economic criteria, each measurable, with a target and a way to measure it.
- Feasibility: data availability, applicability of ML versus a rule-based or simpler solution, legal constraints, robustness, scalability, explainability, resource demand.
- Data: describe it, verify it against requirements (volume, quality, representativeness, expected drift), and version it.
- Typical risks and methods: non-representative or biased data (sampling and bias review), unclear success criteria (stakeholder sign-off), missing legal basis (privacy and compliance review), unproven value (proof of concept with a baseline).
## Phase 2: Data Engineering
- Select features and data; handle class imbalance; clean (noise, outliers, missing values); construct features; standardize formats and schemas.
- Typical risks and methods: training/serving skew (one shared transformation code path), data leakage (split before any fit, time-aware splits), schema drift (schema validation and unit tests on data), irreproducible data (data versioning and pipeline code under version control), overfitting through augmentation (augment training data only).
## Phase 3: Model Engineering
- Define quality measures for performance, robustness, scalability, explainability and resource demand; select a simple baseline first; train with tracked experiments; consider compression or ensembles only when a measure requires it.
- Typical risks and methods: overfitting (cross-validation, regularization, early stopping), irreproducibility (fixed seeds, pinned environment, experiment tracking), unexplainable decisions (feature importance, local explanations), unmanaged complexity (baseline comparison, model card).
## Phase 4: Evaluation
- Evaluate on data the model never saw, under the test conditions defined in Phase 3. Test robustness with noisy, missing and out-of-range inputs. Check explainability and fairness across relevant groups. Compare with the success criteria of Phase 1 and issue a go/no-go decision.
- Typical risks and methods: optimistic estimates (untouched test set, no tuning on it), brittle behavior (perturbation and adversarial tests), hidden bias (per-group metrics), unmet requirements (traceability from criteria to evidence).
