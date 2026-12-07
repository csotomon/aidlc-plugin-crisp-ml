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
  - anchor: after-step:10
    order: 100
---

## fragment: after-step:10

### Step 10a (crisp-ml): Machine learning requirements

When `crisp-ml-business-understanding` exists, make `requirements.md` consistent
with it. Add non-functional requirements, each with an ID and a measurable
target, for: model performance on the agreed metric, robustness to bad input,
explainability, inference latency and throughput, data quality and freshness,
and monitoring and retraining. Cite the success criterion each one comes from.
Do not restate or change the success criteria here. If a requirement conflicts
with one, raise it as a question.
