---
id: transformer
title: "Transformer"
summary: "A neural architecture uses attention to combine information across token positions."
example: "In a code snippet, a variable use can attend to its declaration."
segments: ["language-models/architecture"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Attention Is All You Need"
    url: https://arxiv.org/abs/1706.03762
    type: paper
  - title: "Transformers — Cache strategies"
    url: https://github.com/huggingface/transformers/blob/main/docs/source/en/kv_cache.md
    type: docs
---

Attention compares queries with keys and mixes the corresponding values. Dense attention becomes costly on long inputs. During generation a [[kv-cache|KV cache]] avoids repeating earlier projections.
