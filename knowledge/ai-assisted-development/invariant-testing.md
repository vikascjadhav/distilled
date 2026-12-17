---
id: invariant-testing
title: "Invariant testing"
summary: "Check a condition after each relevant state transition."
example: "Lose an acknowledgment after a debit, restart the service, and redeliver the request; inspect the downstream ledger for a duplicate."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "Invariant testing reference"
    url: https://jqwik.net/
---

Drive the service through acknowledgment loss, restart and redelivery. After each transition inspect the downstream ledger for duplicate debits. A local uniqueness constraint cannot protect a second external execution without downstream idempotency or an equivalent protocol.
