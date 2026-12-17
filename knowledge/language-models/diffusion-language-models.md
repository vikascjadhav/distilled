---
id: diffusion-language-models
title: "Diffusion language models"
summary: "These models generate text by repeatedly refining a corrupted or partially masked sequence."
example: "Start with masked tokens, predict several positions together and revisit uncertain ones."
segments: ["language-models/architecture"]
evidence: "emerging"
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Large Language Diffusion Models (LLaDA)"
    url: https://github.com/ML-GSAI/LLaDA/blob/main/README.md
    type: docs
---

LLaDA learns to reconstruct masked tokens at different noise levels. Parallel updates still require repeated model passes, so latency depends on the refinement schedule and [[test-time-compute]].
