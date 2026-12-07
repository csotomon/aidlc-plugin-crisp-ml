---
slug: crisp-ml-model-evaluation
name: ML Model Evaluation
plugin: crisp-ml
phase: construction
execution: ALWAYS
condition: Always executes under the crisp-ml-pipeline scope after model engineering. CRISP-ML(Q) phase 4, the quality gate before deployment.
lead_agent: aidlc-quality-agent
support_agents:
  - crisp-ml-data-scientist-agent
  - crisp-ml-mlops-agent
mode: inline
summary_confirmation: required
produces:
  - crisp-ml-evaluation-report
  - crisp-ml-release-decision
  - crisp-ml-model-evaluation-questions
consumes:
  - artifact: crisp-ml-business-understanding
    required: true
  - artifact: crisp-ml-model-specification
    required: true
  - artifact: crisp-ml-experiment-log
    required: true
  - artifact: crisp-ml-model-card
    required: true
requires_stage:
  - crisp-ml-model-engineering
sensors:
  - required-sections
  - upstream-coverage
scopes:
  - crisp-ml-pipeline
ars:
  targets: [ve, r]
  cost: 4
inputs: Success criteria, model specification, experiment log and model card
outputs: crisp-ml-evaluation-report.md, crisp-ml-release-decision.md, crisp-ml-model-evaluation-questions.md (under this stage's record dir, engine-resolved)
---
# ML Model Evaluation
MANDATORY: Follow stage-protocol.md for approval gates, question format, and completion messages.
CRISP-ML(Q) phase 4. Decide with evidence whether the model may be deployed.
The evaluation uses data and test conditions fixed before the model was tuned.
## Steps
### Step 1: Load Prior Context
Read the success criteria, the quality measures and targets from the model specification, and the selected model from the experiment log.
### Step 2: Generate Clarifying Questions
Create `<record>/construction/crisp-ml-model-evaluation/crisp-ml-model-evaluation-questions.md` covering:
- Is there a test set that was never used for tuning, and is it representative of production data?
- Which groups or segments need their own metrics (fairness, regional, rare classes)?
- Which perturbations are realistic (noise, missing fields, out-of-range values, adversarial input)?
- Which explanations must users or auditors be able to obtain?
- Who signs the release decision?
Follow stage-protocol.md question flow.
### Step 3: Collect and Analyze Answers
Run ambiguity detection and contradiction analysis.
### Step 4: Run the Evaluation
Run and record, never estimate:
- Performance of the selected model and of the baseline on the held-out test set, with confidence intervals where the sample allows.
- Robustness under the agreed perturbations.
- Metrics per group or segment, and the gaps between them.
- Explainability checks against the agreed need.
- Resource demand (latency, memory, cost) against the targets.
- Compliance with the legal and ethical constraints from phase 1.
### Step 5: Write the Evaluation Report
Write `crisp-ml-evaluation-report.md` following its template. For every success criterion from phase 1 show target, measured value, evidence location and pass or fail.
### Step 6: Write the Release Decision
Write `crisp-ml-release-decision.md` following its template: one decision, RELEASE, RELEASE WITH CONDITIONS or DO NOT RELEASE, the evidence for it, the residual risks with owners, and the loop-back target when the decision is not RELEASE (data engineering, model engineering or business understanding).
### Step 7: Completion Handoff
Hand completion to `stage-protocol.md` via
`{{INVOKE}} engine orchestrate report --stage crisp-ml-model-evaluation --result <outcome>`.
That `report` call owns every lifecycle transition and advancement; never perform one in prose, and never narrate this bookkeeping to the user.
### Step 8: Present Completion & Request Approval
Completion emoji: :white_check_mark:
Review path: `<record>/construction/crisp-ml-model-evaluation/`
Standard approval gate (Approve / Request Changes). A DO NOT RELEASE decision is a valid outcome. Present it with its loop-back target.
## Sensors
This stage's outputs are markdown artefacts under `<record>/construction/crisp-ml-model-evaluation/`.
Imports: `required-sections`, `upstream-coverage`.
Upstream targets: `crisp-ml-business-understanding`, `crisp-ml-model-specification`, `crisp-ml-experiment-log`, `crisp-ml-model-card`.
## Learn
When `directive.protocol_modules` lists `learnings`, follow
`stage-protocol-learnings.md`: keep the diary at `directive.memory_path` while
working, and take the learnings step before the approval gate; that module says
when it asks the person anything. When the module is absent, skip both the diary
and the step.
