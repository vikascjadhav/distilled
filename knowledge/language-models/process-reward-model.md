---
id: process-reward-model
title: "Process reward model (PRM)"
summary: "A learned evaluator scores intermediate steps in a solution."
example: "Flag the first invalid algebraic transformation even when the final number is correct."
segments: ["language-models/training"]
aliases: ["Process-level rewards", "Process supervision"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "OpenAI — PRM800K step labels"
    url: https://github.com/openai/prm800k/blob/main/README.md
    type: docs
---

Process-level rewards can guide search or [[credit-assignment]]. A PRM is one type of [[reward-model]]. Its judgments depend on step labels and how a solution is split.
