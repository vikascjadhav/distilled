---
id: latent-reasoning
title: "Latent reasoning"
summary: "A model carries intermediate computation through continuous hidden representations before emitting an answer."
example: "Feed a hidden state back as the next input embedding for several steps before decoding text."
segments: ["language-models/architecture"]
evidence: "emerging"
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Meta AI — Coconut"
    url: https://github.com/facebookresearch/coconut/blob/main/README.md
    type: docs
---

Coconut explores this approach with a [[transformer]]. Hidden steps consume [[test-time-compute]] and are harder to inspect than written intermediate answers.
