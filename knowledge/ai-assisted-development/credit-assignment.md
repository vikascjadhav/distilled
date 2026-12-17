---
id: credit-assignment
title: "Credit assignment"
summary: "Credit assignment estimates which decisions contributed to a later reward or failure."
example: "A useful search revealed the defect ten steps before the patch passed. How much credit should that search receive?"
segments: ["ai-assisted-development/agents"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "OpenAI Spinning Up — Key concepts in RL"
    url: https://github.com/openai/spinningup/blob/master/docs/spinningup/rl_intro.rst
    type: docs
  - title: "Microsoft Agent Lightning"
    url: https://github.com/microsoft/agent-lightning/blob/main/README.md
    type: docs
---

Return estimates connect earlier actions to later rewards in a [[trajectory|trajectory]]. A [[process-reward-model|process reward model]] can provide more local feedback, but a score alone cannot establish causality.
