---
id: independent-holdout-testing
title: "Independent holdout testing"
summary: "Keep release scenarios outside the implementation agent’s feedback loop."
example: "Keep concurrent retries after lost acknowledgments in a release-only scenario the implementation agent cannot inspect or change."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "Independent holdout testing reference"
    url: https://openai.com/index/introducing-swe-bench-verified/
---

Reserve concurrent retries after lost acknowledgments for a protected release job. Independence depends on who can inspect cases, change the grader and override failures. This is a proposed assurance pattern. Repository placement alone gives insufficient evidence of independence.
