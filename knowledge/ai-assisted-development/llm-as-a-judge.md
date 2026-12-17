---
id: llm-as-a-judge
title: "LLM-as-a-judge"
summary: "A language model evaluates outputs against a rubric or compares candidates."
example: "Ask a judge to rate whether a bug explanation identifies the cause and cites evidence."
segments: ["ai-assisted-development/verification"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "FastChat — MT-Bench judging"
    url: https://github.com/lm-sys/FastChat/blob/main/fastchat/llm_judge/README.md
    type: docs
  - title: "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena"
    url: https://arxiv.org/abs/2306.05685
    type: paper
---

Position and verbosity can bias judgments. Swap answer order and compare with human ratings. In [[agent-evaluation]], prefer deterministic [[verifiers|verifiers]] for executable requirements.
