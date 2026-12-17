---
id: mutation-testing
title: "Mutation testing"
summary: "Introduce artificial defects and measure which tests detect them."
example: "Remove the duplicate-key check in a test copy; the test suite should catch the resulting duplicate debit."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "Mutation testing reference"
    url: https://pitest.org/
---

Remove the duplicate-key check in a test copy. If every test still passes, investigate whether the mutation changes observable behavior and whether the suite inspects it.
