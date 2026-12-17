---
id: scaling-laws
title: "Scaling laws"
summary: "Empirical relationships estimate how model loss changes with parameter count, data volume and training compute."
example: "Estimate whether a fixed budget is better spent on more tokens or a larger model."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Scaling Laws for Neural Language Models"
    url: https://arxiv.org/abs/2001.08361
    type: paper
---

Fit curves to comparable [[pre-training]] runs. Extrapolations depend on the data and architecture. Lower loss alone cannot predict reliability on a specific task.
