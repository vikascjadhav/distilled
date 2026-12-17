---
id: qlora
title: "Quantized low-rank adaptation (QLoRA)"
summary: "QLoRA trains low-rank adapters through a frozen base model stored in four-bit precision."
example: "Fine-tune a model on a smaller GPU by keeping base weights in four bits and training adapters at higher precision."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "QLoRA implementation"
    url: https://github.com/artidoro/qlora/blob/main/README.md
    type: docs
---

[[quantization]] reduces storage for the base model. Gradients update only the [[lora|LoRA]] adapters. Activations and optimizer state still need memory.
