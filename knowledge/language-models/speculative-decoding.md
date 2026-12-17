---
id: speculative-decoding
title: "Speculative decoding"
summary: "A fast draft model proposes several tokens for a target model to verify in one pass."
example: "Accept three matching draft tokens, correct the fourth and discard the remaining draft."
segments: ["language-models/inference"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Transformers — Assisted decoding"
    url: https://github.com/huggingface/transformers/blob/main/docs/source/en/assisted_decoding.md
    type: docs
---

Exact sampling uses an acceptance rule and correction to preserve the target distribution. Frequent rejection can erase the speedup. Measure latency at the intended [[kv-cache|KV cache]] size.
