---
id: self-supervised-learning
title: "Self-supervised learning"
summary: "The training data supplies its own prediction targets."
example: "Hide a word in a sentence and train the model to recover it."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Transformers — BERT"
    url: https://github.com/huggingface/transformers/blob/main/docs/source/en/model_doc/bert.md
    type: docs
---

In causal [[pre-training]], the next token supplies the label. A good prediction can still repeat a factual error in the source.
