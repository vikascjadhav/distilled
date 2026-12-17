---
id: grpo
title: "Group Relative Policy Optimization (GRPO)"
summary: "GRPO updates a policy using each sampled response’s reward relative to others for the same prompt."
example: "Of four candidate patches, two pass. Those two score above the group mean."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "TRL — GRPO trainer"
    url: https://github.com/huggingface/trl/blob/main/docs/source/grpo_trainer.md
    type: docs
---

Group comparisons replace a separate value model in standard GRPO. Equal scores give no relative preference. [[rlvr|RLVR]] can supply the rewards.
