---
id: mixture-of-experts
title: "Mixture of experts (MoE)"
summary: "A router selects specialized subnetworks to process each input. Sparse MoE activates only a subset per token."
example: "Route each token to two of eight feed-forward experts."
segments: ["language-models/architecture"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "DeepSeek-V2 architecture"
    url: https://github.com/deepseek-ai/DeepSeek-V2/blob/main/README.md
    type: docs
  - title: "Transformers — Switch Transformers"
    url: https://github.com/huggingface/transformers/blob/main/docs/source/en/model_doc/switch_transformers.md
    type: docs
---

Sparse routing expands capacity while limiting active computation. Experts still occupy memory, and uneven routing can overload devices. DeepSeek-V2 combines MoE with [[mla|MLA]].
