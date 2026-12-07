---
slug: crisp-ml-business-data
name: ML Business and Data Understanding
plugin: crisp-ml
phase: ideation
execution: ALWAYS
condition: Always executes under the crisp-ml-pipeline scope. CRISP-ML(Q) phase 1 merges business and data understanding because data availability changes what is feasible.
lead_agent: crisp-ml-data-scientist-agent
support_agents:
  - aidlc-product-agent
mode: inline
summary_confirmation: required
produces:
  - crisp-ml-business-understanding
  - crisp-ml-data-assessment
  - crisp-ml-feasibility-decision
  - crisp-ml-business-data-questions
consumes:
  - artifact: intent-statement
    required: false
    cited: true
requires_stage:
  - intent-capture
sensors:
  - required-sections
  - upstream-coverage
scopes:
  - crisp-ml-pipeline
ars:
  targets: [csu, ve]
  cost: 3
inputs: Intent statement from intent-capture, access to the candidate data sources and their owners
outputs: crisp-ml-business-understanding.md, crisp-ml-data-assessment.md, crisp-ml-feasibility-decision.md, crisp-ml-business-data-questions.md (under this stage's record dir, engine-resolved)
---
# ML Business and Data Understanding
MANDATORY: Follow stage-protocol.md for approval gates, question format, and completion messages.
CRISP-ML(Q) phase 1. For each task below, write the requirement, the risks that
could break it, and the QA method chosen for each risk that is not acceptable.
## Steps
### Step 1: Load Prior Context
- Read the intent statement from `<record>/ideation/intent-capture/` if it exists.
- Load guardrails from `aidlc/spaces/<active-space>/memory/{org,team,project}.md`.
### Step 2: Generate Clarifying Questions
Create `<record>/ideation/crisp-ml-business-data/crisp-ml-business-data-questions.md` covering:
- What business problem is solved, for whom, and how is it handled today without ML?
- Which business, ML and economic success criteria apply? Give a measurable target and a measurement method for each.
- What data exists (sources, owners, volume, history, labels, refresh rate), and what is missing?
- Legal, privacy, ethical and regulatory limits on the data and on automated decisions?
- Required latency, throughput, explainability, robustness and budget for the deployed model?
- Who owns the model after release, and who accepts the residual risks?
Follow stage-protocol.md question flow.
### Step 3: Collect and Analyze Answers
Run ambiguity detection and contradiction analysis. A success criterion with no number or no way to measure it is ambiguous.
### Step 4: Write the Business Understanding
Write `crisp-ml-business-understanding.md` following its template: business objective, ML objective derived from it, success criteria (business, ML, economic), constraints, and a task risk table (task, requirement, risk, severity, probability, QA method).
### Step 5: Assess and Verify the Data
Write `crisp-ml-data-assessment.md` following its template: data description, data requirements (quality, volume, representativeness, expected drift), verification of each requirement against what exists, collection plan for gaps, and data versioning approach. Do not invent data facts. Mark anything unverified as an open item.
### Step 6: Decide Feasibility
Write `crisp-ml-feasibility-decision.md` following its template. Assess data availability, applicability of ML against a simpler solution, legal constraints, robustness, scalability, explainability and resource demand. Include a baseline or proof-of-concept plan and end with one decision: GO, GO WITH CONDITIONS (list them) or NO-GO, with the evidence behind it.
### Step 7: Completion Handoff
Hand completion to `stage-protocol.md` via
`{{INVOKE}} engine orchestrate report --stage crisp-ml-business-data --result <outcome>`.
That `report` call owns every lifecycle transition and advancement; never perform one in prose, and never narrate this bookkeeping to the user.
### Step 8: Present Completion & Request Approval
Completion emoji: :bar_chart:
Review path: `<record>/ideation/crisp-ml-business-data/`
Standard approval gate (Approve / Request Changes). A NO-GO decision is a valid outcome: present it as such and let the person decide.
## Sensors
This stage's outputs are markdown artefacts under `<record>/ideation/crisp-ml-business-data/`.
Imports: `required-sections`, `upstream-coverage`.
Upstream targets: `intent-statement`.
## Learn
When `directive.protocol_modules` lists `learnings`, follow
`stage-protocol-learnings.md`: keep the diary at `directive.memory_path` while
working, and take the learnings step before the approval gate; that module says
when it asks the person anything. When the module is absent, skip both the diary
and the step.
