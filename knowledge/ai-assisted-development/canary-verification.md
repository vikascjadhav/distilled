---
id: canary-verification
title: "Canary verification"
summary: "Compare a limited rollout with a control before expanding traffic."
example: "Send a small share of traffic to a new release, compare payment integrity and service metrics, then reconcile before expanding."
status: draft
created: 2026-12-17
updated: 2026-12-17
segments: [ai-assisted-development/verification]
references:
  - title: "Canary verification reference"
    url: https://sre.google/workbook/canarying-releases/
---

Monitor duplicate debits and unresolved payments alongside latency and errors. Allow time for reconciliation before increasing traffic. Rare failures can escape a small canary.
