---
id: test-time-training
title: "Test-time training (TTT)"
summary: "A model updates parameters at inference time using a learning signal available for the current task."
example: "Fit a temporary adapter on transformations of a puzzle’s demonstrations before solving the unseen case."
segments: ["language-models/inference"]
evidence: "emerging"
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Test-time training for abstract reasoning"
    url: https://github.com/ekinakyurek/marc/blob/main/README.md
    type: docs
---

Unlike extra sampling under [[test-time-compute]], this changes learned parameters. Isolate updates between tasks to avoid leakage and overfitting.
