---
slug: crisp-ml-model-engineering
name: ML Model Engineering
plugin: crisp-ml
phase: construction
execution: ALWAYS
condition: Always executes under the crisp-ml-pipeline scope after data engineering. CRISP-ML(Q) phase 3.
lead_agent: crisp-ml-data-scientist-agent
support_agents: []
mode: inline
summary_confirmation: required
workspace_requires: true
produces:
  - crisp-ml-model-specification
  - crisp-ml-experiment-log
  - crisp-ml-model-card
  - crisp-ml-model-engineering-questions
consumes:
  - artifact: crisp-ml-business-understanding
    required: true
  - artifact: crisp-ml-data-preparation-spec
    required: true
  - artifact: crisp-ml-data-quality-report
    required: true
requires_stage:
  - crisp-ml-data-engineering
sensors:
  - required-sections
  - upstream-coverage
scopes:
  - crisp-ml-pipeline
ars:
  targets: [ve, r]
  cost: 5
inputs: Success criteria from crisp-ml-business-data, prepared data and pipeline from crisp-ml-data-engineering
outputs: training code + crisp-ml-model-specification.md, crisp-ml-experiment-log.md, crisp-ml-model-card.md, crisp-ml-model-engineering-questions.md (under this stage's record dir, engine-resolved)
---
# ML Model Engineering
MANDATORY: Follow stage-protocol.md for approval gates, question format, and completion messages.
CRISP-ML(Q) phase 3. Choose, train and document a model that can be reproduced
and judged against the success criteria.
## Steps
### Step 1: Load Prior Context
Read the success criteria and constraints from `crisp-ml-business-understanding`, and the split strategy and data version from `crisp-ml-data-preparation-spec`.
### Step 2: Generate Clarifying Questions
Create `<record>/construction/crisp-ml-model-engineering/crisp-ml-model-engineering-questions.md` covering:
- Which quality measures decide the model: performance metric and threshold, robustness, scalability, explainability, resource demand?
- Which model families are allowed or forbidden (regulation, team skills, serving limits)?
- What is the baseline to beat (current process, simple heuristic, simple model)?
- Compute and time budget for training and tuning?
- Where are experiments tracked and models registered?
Follow stage-protocol.md question flow.
### Step 3: Collect and Analyze Answers
Run ambiguity detection and contradiction analysis.
### Step 4: Write the Model Specification
Write `crisp-ml-model-specification.md` following its template: quality measures with targets, the baseline, candidate algorithms with the reason for each, the training and tuning protocol, and a task risk table (task, requirement, risk, severity, probability, QA method).
### Step 5: Train and Track Experiments
Implement training in the workspace.
- Train the baseline first, then the candidates. Tune only on validation data. Do not touch the test set.
- Fix random seeds and pin the environment. Record data version, code version, parameters and metrics for every run.
- Add compression or ensembling only when a quality measure requires it, and say which.
Write every run to `crisp-ml-experiment-log.md` following its template.
### Step 6: Document the Model
Write `crisp-ml-model-card.md` following its template: intended use, out-of-scope use, training data, metrics on validation data, limitations, explainability approach, and how to reproduce the result.
### Step 7: Completion Handoff
Hand completion to `stage-protocol.md` via
`{{INVOKE}} engine orchestrate report --stage crisp-ml-model-engineering --result <outcome>`.
That `report` call owns every lifecycle transition and advancement; never perform one in prose, and never narrate this bookkeeping to the user.
### Step 8: Present Completion & Request Approval
Completion emoji: :robot_face:
Review path: `<record>/construction/crisp-ml-model-engineering/`
Standard approval gate (Approve / Request Changes).
## Sensors
This stage's outputs are markdown artefacts under `<record>/construction/crisp-ml-model-engineering/`.
Imports: `required-sections`, `upstream-coverage`.
Upstream targets: `crisp-ml-business-understanding`, `crisp-ml-data-preparation-spec`, `crisp-ml-data-quality-report`.
## Learn
When `directive.protocol_modules` lists `learnings`, follow
`stage-protocol-learnings.md`: keep the diary at `directive.memory_path` while
working, and take the learnings step before the approval gate; that module says
when it asks the person anything. When the module is absent, skip both the diary
and the step.
