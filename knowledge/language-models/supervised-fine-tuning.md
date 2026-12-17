---
id: supervised-fine-tuning
title: "Supervised fine-tuning (SFT)"
summary: "A pretrained model learns to reproduce desired outputs from labeled examples."
example: "Train on bug reports paired with reviewed patches."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "TRL — Supervised fine-tuning"
    url: https://github.com/huggingface/trl/blob/main/docs/source/sft_trainer.md
    type: docs
---

Training increases the likelihood of target tokens. Weak demonstrations can teach bad habits. [[lora|LoRA]] can reduce how many parameters need updates.
