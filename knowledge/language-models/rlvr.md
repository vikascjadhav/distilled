---
id: rlvr
title: "Reinforcement learning with verifiable rewards (RLVR)"
summary: "A model learns from rewards computed by checking generated answers against explicit criteria."
example: "Run a proposed patch against hidden tests and reward correct behavior."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Allen Institute for AI — Open Instruct"
    url: https://github.com/allenai/open-instruct/blob/main/README.md
    type: docs
  - title: "TRL — GRPO trainer"
    url: https://github.com/huggingface/trl/blob/main/docs/source/grpo_trainer.md
    type: docs
---

[[verifiers|Verifiers]] define the signal. [[grpo|GRPO]] is one way to learn from it. Incomplete checks invite [[reward-hacking]], so measure generalization on independent tasks.
