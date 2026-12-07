---
name: crisp-ml-pipeline
plugin: crisp-ml
depth: Comprehensive
keywords:
  - machine learning
  - ml model
  - crisp-ml
  - model training
description: Develop, evaluate, deploy and maintain a machine learning model following CRISP-ML(Q)
skeleton: off
runner: true
---
# crisp-ml-pipeline scope
Runs the six CRISP-ML(Q) phases for a machine learning application: Business
and Data Understanding (Ideation), Data Engineering, Model Engineering and
Model Evaluation (Construction), Deployment and Monitoring and Maintenance
(Operation).
## Why these stages, why skip those
The scope is opt-in. It runs the plugin's six stages plus two core stages that
feed them: Intent Capture (the intent statement the business-data stage reads)
and Requirements Analysis (which gains ML-specific questions through the
plugin's contribution). Other core stages stay governed by their own scope
lists.
## Membership
Keyword triggers: `machine learning`, `ml model`, `crisp-ml`, `model training`.
Stage membership comes from each stage's `scopes:` list and from the plugin's
contributions to `intent-capture` and `requirements-analysis`.
