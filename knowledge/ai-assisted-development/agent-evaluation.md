---
id: agent-evaluation
title: "Agent evaluation"
summary: "Measure an agent across tasks, environments and repeated attempts."
example: "Compare agents on the same representative tasks with matching tools, permissions, and feedback budgets; report variation across repeated runs."
aliases: [Evals]
status: draft
created: 2026-12-17
updated: 2026-12-18
segments: [ai-assisted-development/verification]
references:
  - title: "Agent evaluation reference"
    url: https://openai.com/index/introducing-swe-bench-verified/
---

When comparing two coding agents, hold the tools, permissions and feedback budget constant. Report variation across attempts. A verifier grades one outcome. Meta-evaluation asks whether the benchmark represents real work, distinguishes capabilities and resists contamination. Audit synthetic tasks before scaling them.
