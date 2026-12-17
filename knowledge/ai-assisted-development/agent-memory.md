---
id: agent-memory
title: "Agent memory"
summary: "Stored information lets an agent reuse earlier observations or decisions across steps or sessions."
example: "Save the repository’s test command and check it again when the build configuration changes."
segments: ["ai-assisted-development/agents"]
aliases: ["Memory"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "OpenAI Cookbook — Short-term memory management"
    url: https://github.com/openai/openai-cookbook/blob/main/examples/agents_sdk/session_memory.ipynb
    type: docs
  - title: "OpenAI Cookbook — Long-term memory notes"
    url: https://github.com/openai/openai-cookbook/blob/main/examples/agents_sdk/context_personalization.ipynb
    type: docs
---

Short-term memory tracks recent turns. Longer-lived notes can survive a session. [[context-engineering]] selects what to retrieve and must exclude stale or private information.
