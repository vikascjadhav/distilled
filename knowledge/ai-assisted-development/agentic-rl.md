---
id: agentic-rl
title: "Agentic reinforcement learning (Agentic RL)"
summary: "An agent learns a policy by acting in an environment and receiving feedback across multiple steps."
example: "Reward an agent when its search, edit and test sequence produces a correct patch."
segments: ["ai-assisted-development/agents"]
evidence: "emerging"
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Microsoft Agent Lightning"
    url: https://github.com/microsoft/agent-lightning/blob/main/README.md
    type: docs
  - title: "OpenAI Spinning Up — Key concepts in RL"
    url: https://github.com/openai/spinningup/blob/master/docs/spinningup/rl_intro.rst
    type: docs
---

The [[agent-harness-and-feedback-loop|agent harness]] records a [[trajectory|trajectory]]. Sparse final rewards make [[credit-assignment]] difficult, especially when tools fail independently of the agent.
