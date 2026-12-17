---
id: dpo
title: "Direct Preference Optimization (DPO)"
summary: "DPO learns directly from pairs of preferred and rejected responses to the same prompt."
example: "Prefer a patch that fixes the bug over one that skips the failing test."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "TRL — DPO trainer"
    url: https://github.com/huggingface/trl/blob/main/docs/source/dpo_trainer.md
    type: docs
---

Training increases the preferred answer’s relative log odds compared with a reference policy. Unlike conventional [[rlhf|RLHF]], DPO needs no separate reward model or online rollout loop. Biased labels still matter.
