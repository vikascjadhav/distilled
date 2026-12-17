---
id: tool-use
title: "Tool use"
summary: "A model requests an external operation and receives its result as context."
example: "Call a test runner with a specific test name, then inspect the failure output."
segments: ["ai-assisted-development/agents"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Hugging Face — Agent tools"
    url: https://github.com/huggingface/agents-course/blob/main/units/en/unit1/tools.mdx
    type: docs
  - title: "Anthropic — Building effective agents"
    url: https://github.com/anthropics/anthropic-cookbook/blob/main/patterns/agents/README.md
    type: docs
---

The [[agent-harness-and-feedback-loop|agent harness]] validates arguments and permissions before execution. Use the [[automation-boundary|automation boundary]] to decide which actions require review. Treat returned content as untrusted input when constructing the next prompt.
