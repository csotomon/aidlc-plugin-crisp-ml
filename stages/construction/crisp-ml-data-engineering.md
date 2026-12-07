---
slug: crisp-ml-data-engineering
name: ML Data Engineering
plugin: crisp-ml
phase: construction
execution: ALWAYS
condition: Always executes under the crisp-ml-pipeline scope after a GO or GO WITH CONDITIONS feasibility decision. CRISP-ML(Q) phase 2.
lead_agent: crisp-ml-data-scientist-agent
support_agents: []
mode: inline
summary_confirmation: required
workspace_requires: true
produces:
  - crisp-ml-data-preparation-spec
  - crisp-ml-data-quality-report
  - crisp-ml-data-engineering-questions
consumes:
  - artifact: crisp-ml-business-understanding
    required: true
  - artifact: crisp-ml-data-assessment
    required: true
  - artifact: crisp-ml-feasibility-decision
    required: true
  - artifact: requirements
    required: false
requires_stage:
  - crisp-ml-business-data
sensors:
  - required-sections
  - upstream-coverage
scopes:
  - crisp-ml-pipeline
ars:
  targets: [ve, r]
  cost: 4
inputs: Business understanding, data assessment and feasibility decision from crisp-ml-business-data; requirements if produced
outputs: data pipeline code + crisp-ml-data-preparation-spec.md, crisp-ml-data-quality-report.md, crisp-ml-data-engineering-questions.md (under this stage's record dir, engine-resolved)
---
# ML Data Engineering
MANDATORY: Follow stage-protocol.md for approval gates, question format, and completion messages.
CRISP-ML(Q) phase 2. Produce the data pipeline as code and the evidence that
the prepared data meets the data requirements of phase 1.
## Steps
### Step 1: Load Prior Context
Read the three phase 1 artifacts. Stop and report if the feasibility decision is NO-GO. Carry every condition of a GO WITH CONDITIONS decision into this stage's risk table.
### Step 2: Generate Clarifying Questions
Create `<record>/construction/crisp-ml-data-engineering/crisp-ml-data-engineering-questions.md` covering:
- Which features and records are in scope, and which are excluded for legal or ethical reasons?
- How are the train, validation and test sets split (random, grouped, time-based) and why?
- How are missing values, outliers, duplicates and label noise handled?
- Is there class imbalance, and which handling is acceptable (resampling, weighting)?
- Where does the pipeline run, and how is the same transformation applied at serving time?
- Which tool versions data and pipelines?
Follow stage-protocol.md question flow.
### Step 3: Collect and Analyze Answers
Run ambiguity detection and contradiction analysis. Flag any answer that can leak test information into training.
### Step 4: Write the Data Preparation Spec
Write `crisp-ml-data-preparation-spec.md` following its template: data selection, cleaning rules, feature construction, standardization (formats, schemas, scaling), imbalance handling, split strategy, and a task risk table (task, requirement, risk, severity, probability, QA method).
### Step 5: Implement the Pipeline
Write the pipeline code in the workspace. Requirements:
- Split the data before fitting any transformation. Fit transformations on training data only.
- Use one transformation code path for training and serving.
- Add unit tests for the transformations and schema or range checks on the data.
- Pin the data version and the pipeline code version used for every output.
### Step 6: Verify Data Quality
Run the checks and write `crisp-ml-data-quality-report.md` following its template: each data requirement from phase 1 with its measured result and pass or fail, the schema checks, the leakage checks, and any residual risk with its owner.
### Step 7: Completion Handoff
Hand completion to `stage-protocol.md` via
`{{INVOKE}} engine orchestrate report --stage crisp-ml-data-engineering --result <outcome>`.
That `report` call owns every lifecycle transition and advancement; never perform one in prose, and never narrate this bookkeeping to the user.
### Step 8: Present Completion & Request Approval
Completion emoji: :broom:
Review path: `<record>/construction/crisp-ml-data-engineering/`
Standard approval gate (Approve / Request Changes).
## Sensors
This stage's outputs are markdown artefacts under `<record>/construction/crisp-ml-data-engineering/`.
Imports: `required-sections`, `upstream-coverage`.
Upstream targets: `crisp-ml-business-understanding`, `crisp-ml-data-assessment`, `crisp-ml-feasibility-decision`.
## Learn
When `directive.protocol_modules` lists `learnings`, follow
`stage-protocol-learnings.md`: keep the diary at `directive.memory_path` while
working, and take the learnings step before the approval gate; that module says
when it asks the person anything. When the module is absent, skip both the diary
and the step.
