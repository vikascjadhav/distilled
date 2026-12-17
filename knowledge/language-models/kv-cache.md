---
id: kv-cache
title: "Key-value cache (KV cache)"
summary: "An autoregressive model reuses attention keys and values from previous tokens during decoding."
example: "After processing a prompt, append the new token’s keys and values on each generation step."
segments: ["language-models/inference"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Transformers — Cache strategies"
    url: https://github.com/huggingface/transformers/blob/main/docs/source/en/kv_cache.md
    type: docs
---

Caching saves recomputation but consumes memory as context and batch size grow. [[mla|MLA]] and cache [[quantization]] reduce storage in different ways.
