---
id: formal-verification
title: "Formal verification"
summary: "Check a precise claim about a design under explicit assumptions."
example: "Model a payment flow and check a claim such as ‘one accepted payment causes at most one debit’ under explicit retry assumptions."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "NASA Software Safety Guidebook: Formal Methods"
    url: https://standards.nasa.gov/sites/default/files/standards/NASA/Baseline/0/nasa-gb-871913.pdf#page=68
    type: docs
  - title: "The Lean Language Reference"
    url: https://lean-lang.org/doc/reference/latest
    type: docs
  - title: "Rocq Prover documentation"
    url: https://rocq-prover.org/docs
    type: docs
  - title: "Programming and Proving in Isabelle/HOL"
    url: https://isabelle.in.tum.de/website-Isabelle2024/dist/Isabelle2024/doc/tutorial.pdf
    type: docs
  - title: "A High-Level View of TLA+"
    url: https://lamport.azurewebsites.net/tla/high-level-view.html
    type: docs
---

Formal verification uses mathematical specifications and proof or model-checking techniques to establish that software or a design satisfies stated properties under explicit assumptions. The claim is only as useful as its specification and its connection to the implemented system. A proof about an atomic processor operation gives little assurance if the real integration splits it into two requests.

The tools use different formalisms: Lean, Rocq (formerly Coq) and Isabelle/HOL are proof-assistant environments; TLA+ is a mathematical specification language commonly explored with model checking. These are examples, not interchangeable programming languages. See [[tla-plus]] for a system-modeling example.
