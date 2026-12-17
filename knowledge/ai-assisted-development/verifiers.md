---
id: verifiers
title: "Verifiers"
summary: "Check whether an individual outcome meets a stated criterion."
example: "Make the service return success twice while the processor records two debits; check whether the verifier catches the mismatch."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "Verifiers reference"
    url: https://openai.com/index/introducing-swe-bench-verified/
---

A payment test can pass when the service returns success twice even though the processor debits twice. Check processor records as well as responses. Use known-good and known-bad controls to assess the grader itself. Reward hacking occurs when a solution satisfies the score while missing the intent.
