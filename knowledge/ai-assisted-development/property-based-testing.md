---
id: property-based-testing
title: "Property-based testing"
summary: "Generate inputs and shrink failing cases for a general property."
example: "Generate retry sequences with varied payment keys and delivery order; require each key to map to at most one debit."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "Finding bugs with Claude and property-based testing"
    url: https://www.anthropic.com/research/property-based-testing
    type: engineering
  - title: "Hypothesis documentation"
    url: https://hypothesis.readthedocs.io/en/latest/
    type: docs
  - title: "jqwik User Guide: Property-Based Testing in Java"
    url: https://jqwik.net/docs/current/user-guide
    type: docs
  - title: "QuickCheck: A Lightweight Tool for Random Testing of Haskell Programs"
    url: https://doi.org/10.1145/351240.351266
    type: paper
---

Property-based testing states a general property over an input domain, then generates many cases to search for counterexamples; frameworks may shrink a failing case to a smaller example. Passing generated cases is evidence, not a proof over every possible input. In Java, jqwik is one implementation; Hypothesis documents the approach for Python, and QuickCheck is a foundational Haskell tool.

For example, generate retry sequences with varying payment keys and delivery order. Require each key to identify at most one debit. A small failing sequence can distinguish a broken deduplication rule from an unrealistic test assumption. For exhaustive proofs under a formal model, see [[formal-verification]].
