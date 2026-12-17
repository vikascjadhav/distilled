---
id: mla
title: "Multi-head Latent Attention (MLA)"
summary: "MLA compresses key and value information into a shared low-dimensional representation to shrink the attention cache."
example: "Store one compressed vector per token plus positional information instead of full per-head key and value vectors."
segments: ["language-models/architecture"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "DeepSeek-V2 architecture"
    url: https://github.com/deepseek-ai/DeepSeek-V2/blob/main/README.md
    type: docs
---

A [[transformer|transformer]] learns projections that recover the needed attention information. This changes the architecture, so a conventional [[kv-cache|KV cache]] cannot simply switch it on.
