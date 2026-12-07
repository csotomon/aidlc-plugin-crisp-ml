---
target: requirements-analysis
plugin: crisp-ml
adds:
  scopes:
    - crisp-ml-pipeline
  consumes:
    - artifact: crisp-ml-business-understanding
      required: false
    - artifact: crisp-ml-data-assessment
      required: false
  requires_stage:
    - crisp-ml-business-data
fragments:
  - anchor: end-of-steps
    order: 100
---

## fragment: end-of-steps

### Step (crisp-ml): Machine learning requirements

When `crisp-ml-business-understanding` exists, make `requirements.md` consistent
with it. Add non-functional requirements, each with an ID and a measurable
target, for: model performance on the agreed metric, robustness to bad input,
explainability, inference latency and throughput, data quality and freshness,
and monitoring and retraining. Cite the success criterion each one comes from.
Do not restate or change the success criteria here. If a requirement conflicts
with one, raise it as a question.
