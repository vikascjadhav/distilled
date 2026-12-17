---
id: fuzz-testing
title: "Fuzz testing"
summary: "Explore unexpected inputs and execution paths."
example: "Send varied malformed payment requests to a decoder; every rejected request must leave the ledger unchanged."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "Fuzz testing reference"
    url: https://github.com/CodeIntelligenceTesting/jazzer
---

Feed a payment request decoder varied inputs and check that rejection leaves the ledger unchanged. The input generator explores behavior while the invariant supplies the correctness criterion.
