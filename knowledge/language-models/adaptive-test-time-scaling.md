---
id: adaptive-test-time-scaling
title: "Adaptive test-time scaling"
summary: "A system adjusts its inference budget according to the problem or evidence collected so far."
example: "Stop after a verified solution, otherwise sample more candidates up to a fixed limit."
segments: ["language-models/inference"]
evidence: "emerging"
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters"
    url: https://arxiv.org/abs/2408.03314
    type: paper
---

A controller can use difficulty estimates or verifier scores to allocate [[test-time-compute]]. Poor [[calibration-and-action-policy|calibration]] can stop a hard task too early.
