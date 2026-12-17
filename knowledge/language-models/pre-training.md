---
id: pre-training
title: "Pre-training"
summary: "A model learns broad patterns from a large corpus before task-specific adaptation."
example: "Predict the next token in millions of code files."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Transformers — Causal language modeling"
    url: https://github.com/huggingface/transformers/blob/main/docs/source/en/tasks/language_modeling.md
    type: docs
---

Most language models start with [[self-supervised-learning]]. Corpus quality and duplication affect what transfers to [[post-training]].
