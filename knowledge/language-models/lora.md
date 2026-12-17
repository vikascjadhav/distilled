---
id: lora
title: "Low-rank adaptation (LoRA)"
summary: "LoRA freezes base weights and trains small matrix pairs that represent low-rank weight updates."
example: "Adapt a model to code review by training adapters on attention projections."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Microsoft — LoRA"
    url: https://github.com/microsoft/LoRA/blob/main/README.md
    type: docs
---

The product of two thin matrices supplies the update. Lower rank saves training memory but limits update capacity. [[qlora|QLoRA]] also compresses the frozen model.
