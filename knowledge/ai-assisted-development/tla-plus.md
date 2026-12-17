---
id: tla-plus
title: "TLA+"
summary: "Model states and actions to check safety and liveness."
example: "Model a successful debit with a lost acknowledgment; check that retries do not cause a second debit and accepted payments eventually resolve."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "TLA+ reference"
    url: https://lamport.azurewebsites.net/tla/tla.html
---

Let a timeout lose an acknowledgment after a successful debit. Safety requires at most one execution per payment. Liveness requires accepted payments eventually resolve, assuming recovery and fair retries. TLC explores the configured model and can return a counterexample. PlusCal translates algorithms into TLA+. TLAPS supports proofs. Check the Java integration separately.
