---
id: synthetic-data
title: "Synthetic data"
summary: "A program or model generates examples for training or evaluation."
example: "Generate edge cases for a parser and check expected outputs against a reference implementation."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Self-Instruct: Aligning Language Models with Self-Generated Instructions"
    url: https://arxiv.org/abs/2212.10560
    type: paper
  - title: "DeepSeek-R1 and its distilled models"
    url: https://github.com/deepseek-ai/DeepSeek-R1/blob/main/README.md
    type: docs
---

Filter duplicates and validate labels before [[supervised-fine-tuning]]. Keep generated variants of training problems out of [[independent-holdout-testing|independent holdout testing]].
