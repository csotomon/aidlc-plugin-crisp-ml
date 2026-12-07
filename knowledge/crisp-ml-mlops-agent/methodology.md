# CRISP-ML(Q) Methodology: Phases 5 and 6
For each task: state the requirement, name the risks, rate them, and pick a QA
method for every risk that is not acceptable.
## Phase 5: Deployment
- Evaluate the model under production conditions: inference hardware, latency, throughput, input validation, resource cost.
- Choose a rollout strategy: shadow (predictions logged, not used), canary (small share of traffic), A/B (compare against the incumbent). Prepare a fallback (previous model or rule-based default) and a rollback procedure, and test both.
- Provide documentation and training for the people who use or operate the model.
- Typical risks and methods: behavior differs from offline results (shadow or canary run), inference too slow or costly (load test on target hardware), unsafe inputs (input validation and rejection rules), no way back (tested rollback).
## Phase 6: Monitoring and Maintenance
- Monitor input data statistics against training data, prediction distributions, model performance when labels arrive, and resource use. Set thresholds and an owner for each alert.
- Decide when the model is stale: drift thresholds, performance floor, scheduled review. Retrain or replace, then run the same evaluation gate as the first release before promotion.
- Typical risks and methods: undetected data or concept drift (statistical drift tests on inputs and predictions), feedback loops (hold-out traffic, periodic audit), slow updates (automated, versioned retraining pipeline), regressions after update (shadow deployment of the candidate and a promotion gate).
