---
id: reward-model
title: "Reward model"
summary: "A learned scorer estimates how well a response or action satisfies a training objective."
example: "Score two proposed summaries using patterns learned from reviewer rankings."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "TRL — Reward modeling"
    url: https://github.com/huggingface/trl/blob/main/docs/source/reward_trainer.md
    type: docs
---

Pairwise training favors the chosen response over the rejected one. A high score signals predicted preference. Use [[verifiers|verifiers]] for properties that can be checked directly.
