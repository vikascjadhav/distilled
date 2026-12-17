---
id: openspec
title: "OpenSpec"
summary: "Capture requirements and proposed changes before implementation."
example: "Before changing retry behavior, write down what counts as an accepted payment and who approves the no-duplicate-debit invariant."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "OpenSpec reference"
    url: https://github.com/Fission-AI/OpenSpec
---

For a retry change, record what counts as an accepted payment and who approves the duplicate-debit invariant. The proposed workflow inserts a model check between design review and implementation. This is an engineering choice, not a native OpenSpec integration.
