---
id: post-training
title: "Post-training"
summary: "Further training shapes a pretrained model’s behavior for tasks, preferences or constraints."
example: "Teach a code model to follow patch instructions, then reward passing tests."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "DeepSeek-R1 and its distilled models"
    url: https://github.com/deepseek-ai/DeepSeek-R1/blob/main/README.md
    type: docs
  - title: "Allen Institute for AI — Open Instruct"
    url: https://github.com/allenai/open-instruct/blob/main/README.md
    type: docs
---

[[supervised-fine-tuning]] supplies demonstrations. [[rlhf|RLHF]] uses feedback from people, while [[rlvr|RLVR]] uses checkable outcomes. A pipeline can combine these signals.
