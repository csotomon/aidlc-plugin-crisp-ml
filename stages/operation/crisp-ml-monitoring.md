---
slug: crisp-ml-monitoring
name: ML Monitoring and Maintenance
plugin: crisp-ml
phase: operation
execution: ALWAYS
condition: Always executes under the crisp-ml-pipeline scope after deployment. CRISP-ML(Q) phase 6, which counters model degradation in a changing environment.
lead_agent: crisp-ml-mlops-agent
support_agents:
  - crisp-ml-data-scientist-agent
mode: inline
summary_confirmation: required
produces:
  - crisp-ml-monitoring-plan
  - crisp-ml-maintenance-plan
  - crisp-ml-monitoring-questions
consumes:
  - artifact: crisp-ml-deployment-plan
    required: true
  - artifact: crisp-ml-evaluation-report
    required: true
  - artifact: crisp-ml-data-preparation-spec
    required: true
  - artifact: crisp-ml-business-understanding
    required: true
requires_stage:
  - crisp-ml-deployment
sensors:
  - required-sections
  - upstream-coverage
scopes:
  - crisp-ml-pipeline
ars:
  targets: [ve, r, ua]
  cost: 3
inputs: Deployment plan, evaluation report, data preparation spec and success criteria
outputs: crisp-ml-monitoring-plan.md, crisp-ml-maintenance-plan.md, crisp-ml-monitoring-questions.md (under this stage's record dir, engine-resolved)
---
# ML Monitoring and Maintenance
MANDATORY: Follow stage-protocol.md for approval gates, question format, and completion messages.
CRISP-ML(Q) phase 6. A deployed model degrades as data and the world change.
Define how that is detected and what happens next.
## Steps
### Step 1: Load Prior Context
Read the success criteria, the baseline statistics of the training data from the data preparation spec, and the metrics and thresholds from the evaluation report.
### Step 2: Generate Clarifying Questions
Create `<record>/operation/crisp-ml-monitoring/crisp-ml-monitoring-questions.md` covering:
- When do true labels become available, and with what delay?
- Which monitoring stack exists, and who receives alerts?
- How fast does the domain change (seasonality, policy, user behavior)?
- Who may approve a retrained model, and how often may the model change?
- What is the retraining budget (compute, labeling, people)?
Follow stage-protocol.md question flow.
### Step 3: Collect and Analyze Answers
Run ambiguity detection and contradiction analysis.
### Step 4: Write the Monitoring Plan
Write `crisp-ml-monitoring-plan.md` following its template: signals (input data statistics against training data, prediction distribution, performance when labels arrive, latency and resource use), the metric and test for each, thresholds, alert owner and response time, and a task risk table (task, requirement, risk, severity, probability, QA method).
### Step 5: Write the Maintenance Plan
Write `crisp-ml-maintenance-plan.md` following its template: staleness triggers (drift threshold, performance floor, schedule), the retraining pipeline and data refresh, the evaluation gate an updated model must pass (the same as crisp-ml-model-evaluation), shadow or canary promotion of the candidate, rollback, and retirement criteria.
### Step 6: Completion Handoff
Hand completion to `stage-protocol.md` via
`{{INVOKE}} engine orchestrate report --stage crisp-ml-monitoring --result <outcome>`.
That `report` call owns every lifecycle transition and advancement; never perform one in prose, and never narrate this bookkeeping to the user.
### Step 7: Present Completion & Request Approval
Completion emoji: :chart_with_upwards_trend:
Review path: `<record>/operation/crisp-ml-monitoring/`
Standard approval gate (Approve / Request Changes).
## Sensors
This stage's outputs are markdown artefacts under `<record>/operation/crisp-ml-monitoring/`.
Imports: `required-sections`, `upstream-coverage`.
Upstream targets: `crisp-ml-deployment-plan`, `crisp-ml-evaluation-report`, `crisp-ml-data-preparation-spec`, `crisp-ml-business-understanding`.
## Learn
When `directive.protocol_modules` lists `learnings`, follow
`stage-protocol-learnings.md`: keep the diary at `directive.memory_path` while
working, and take the learnings step before the approval gate; that module says
when it asks the person anything. When the module is absent, skip both the diary
and the step.
