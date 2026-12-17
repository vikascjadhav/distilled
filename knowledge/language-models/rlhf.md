---
id: rlhf
title: "Reinforcement learning from human feedback (RLHF)"
summary: "Human judgments guide reinforcement learning toward preferred behavior."
example: "Reviewers rank summaries for accuracy and clarity."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "OpenAI — Learning to summarize from human feedback"
    url: https://github.com/openai/summarize-from-feedback/blob/master/README.md
    type: docs
  - title: "Training language models to follow instructions with human feedback"
    url: https://arxiv.org/abs/2203.02155
    type: paper
---

A common pipeline fits a [[reward-model|reward model]] to rankings, then optimizes a policy against its scores. Reviewers can prefer fluent errors. [[dpo|DPO]] uses preference pairs directly.
