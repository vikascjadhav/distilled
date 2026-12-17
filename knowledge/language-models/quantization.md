---
id: quantization
title: "Quantization"
summary: "Quantization represents weights, activations or cached values with fewer bits to reduce memory use."
example: "A billion weights require about 2 GB at 16 bits or 0.5 GB at 4 bits before metadata."
segments: ["language-models/inference"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Transformers — Quantization"
    url: https://github.com/huggingface/transformers/blob/main/docs/source/en/quantization/overview.md
    type: docs
---

Scales map low-precision values back to approximate numbers. Rounding can hurt accuracy, and speed depends on hardware support. [[qlora|QLoRA]] uses quantized base weights during training.
