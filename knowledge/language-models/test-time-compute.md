---
id: test-time-compute
title: "Test-time compute"
summary: "The computation a model spends solving a particular request during inference."
example: "Generate several patches, run tests and return the best passing candidate."
segments: ["language-models/inference"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "s1 — Simple test-time scaling"
    url: https://github.com/simplescaling/s1/blob/main/README.md
    type: docs
  - title: "OpenAI — Training verifiers to solve math word problems"
    url: https://github.com/openai/grade-school-math/blob/master/README.md
    type: docs
---

Longer reasoning or more candidates can help when [[verifiers|verifiers]] distinguish good answers. Extra attempts add cost and can repeat the same mistake. [[adaptive-test-time-scaling]] varies the budget.
