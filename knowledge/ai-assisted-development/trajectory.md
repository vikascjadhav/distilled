---
id: trajectory
title: "Trajectory"
summary: "A trajectory records one run as a sequence of states or observations, actions and any rewards."
example: "Read a failure, inspect the file, edit it, rerun the test and observe a pass."
segments: ["ai-assisted-development/agents"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "OpenAI Spinning Up — Key concepts in RL"
    url: https://github.com/openai/spinningup/blob/master/docs/spinningup/rl_intro.rst
    type: docs
  - title: "Hugging Face — The agent cycle"
    url: https://github.com/huggingface/agents-course/blob/main/units/en/unit1/agent-steps-and-structure.mdx
    type: docs
---

An action changes the environment and produces another observation. [[agent-evaluation]] can inspect the sequence for unsafe shortcuts even when the final result passes.
