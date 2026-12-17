---
id: context-engineering
title: "Context engineering"
summary: "Context engineering controls which instructions, history, retrieved material and tool results reach the model at each step."
example: "Supply the failing assertion and relevant function, then summarize the rest of a long test log."
segments: ["ai-assisted-development/agents"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "OpenAI Cookbook — Short-term memory management"
    url: https://github.com/openai/openai-cookbook/blob/main/examples/agents_sdk/session_memory.ipynb
    type: docs
  - title: "Anthropic — Effective context engineering for AI agents"
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
    type: engineering
---

Select, trim or summarize [[agent-memory]] within the token budget. Excessive compression can remove a constraint that changes the correct action.
