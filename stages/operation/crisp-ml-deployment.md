---
slug: crisp-ml-deployment
name: ML Deployment
plugin: crisp-ml
phase: operation
execution: ALWAYS
condition: Always executes under the crisp-ml-pipeline scope after a RELEASE or RELEASE WITH CONDITIONS decision. CRISP-ML(Q) phase 5.
lead_agent: crisp-ml-mlops-agent
support_agents: []
mode: inline
summary_confirmation: required
produces:
  - crisp-ml-deployment-plan
  - crisp-ml-deployment-validation
  - crisp-ml-deployment-questions
consumes:
  - artifact: crisp-ml-release-decision
    required: true
  - artifact: crisp-ml-evaluation-report
    required: true
  - artifact: crisp-ml-model-card
    required: true
requires_stage:
  - crisp-ml-model-evaluation
sensors:
  - required-sections
  - upstream-coverage
scopes:
  - crisp-ml-pipeline
ars:
  targets: [ve, r]
  cost: 4
inputs: Release decision, evaluation report and model card
outputs: crisp-ml-deployment-plan.md, crisp-ml-deployment-validation.md, crisp-ml-deployment-questions.md (under this stage's record dir, engine-resolved)
---
# ML Deployment
MANDATORY: Follow stage-protocol.md for approval gates, question format, and completion messages.
CRISP-ML(Q) phase 5. Put the model into its production environment with a way
back, and show it behaves there as it did in evaluation.
## Steps
### Step 1: Load Prior Context
Read the release decision. Stop and report if it is DO NOT RELEASE. Carry every condition of a RELEASE WITH CONDITIONS decision into the deployment plan.
### Step 2: Generate Clarifying Questions
Create `<record>/operation/crisp-ml-deployment/crisp-ml-deployment-questions.md` covering:
- Serving pattern (batch, online, edge) and the target hardware and runtime?
- Latency, throughput and availability requirements?
- Which rollout is acceptable: shadow, canary, A/B, or full switch?
- What is the fallback if the model fails or misbehaves (previous model, rule-based default, human review)?
- Who operates the model, and what documentation or training do they need?
Follow stage-protocol.md question flow.
### Step 3: Collect and Analyze Answers
Run ambiguity detection and contradiction analysis.
### Step 4: Write the Deployment Plan
Write `crisp-ml-deployment-plan.md` following its template: serving design, rollout strategy with promotion and abort criteria, fallback and rollback procedure, input validation rules, operator documentation, and a task risk table (task, requirement, risk, severity, probability, QA method).
### Step 5: Validate in the Target Environment
Run the checks the plan defines and write `crisp-ml-deployment-validation.md` following its template: results on target hardware, load test, input validation tests, a fallback and rollback drill, and the rollout stage reached. Record results as measured. Mark any check not run as not run.
### Step 6: Completion Handoff
Hand completion to `stage-protocol.md` via
`{{INVOKE}} engine orchestrate report --stage crisp-ml-deployment --result <outcome>`.
That `report` call owns every lifecycle transition and advancement; never perform one in prose, and never narrate this bookkeeping to the user.
### Step 7: Present Completion & Request Approval
Completion emoji: :rocket:
Review path: `<record>/operation/crisp-ml-deployment/`
Standard approval gate (Approve / Request Changes).
## Sensors
This stage's outputs are markdown artefacts under `<record>/operation/crisp-ml-deployment/`.
Imports: `required-sections`, `upstream-coverage`.
Upstream targets: `crisp-ml-release-decision`, `crisp-ml-evaluation-report`, `crisp-ml-model-card`.
## Learn
When `directive.protocol_modules` lists `learnings`, follow
`stage-protocol-learnings.md`: keep the diary at `directive.memory_path` while
working, and take the learnings step before the approval gate; that module says
when it asks the person anything. When the module is absent, skip both the diary
and the step.
