---
id: property-based-testing
title: "Property-based testing"
summary: "Generate inputs and shrink failing cases for a general property."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "Property-based testing reference"
    url: https://hypothesis.readthedocs.io/
---

Generate retry sequences with varying payment keys and delivery order. Require each key to identify at most one debit. A small failing sequence helps distinguish a broken deduplication rule from an unrealistic test assumption.
