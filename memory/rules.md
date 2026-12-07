## CRISP-ML(Q) quality rules
- For every task in a phase, write the requirement, the risks that could break it, and the QA method chosen for each unacceptable risk.
- Success criteria are measurable: each has a target value and a way to measure it.
- Split data before fitting any transformation. The test set is never used for tuning.
- Every reported result names the data version, code version and environment it came from.
- A model must beat a stated baseline to justify its added complexity.
- A deployment has a tested fallback and rollback. An updated model passes the same evaluation gate as the first release.
