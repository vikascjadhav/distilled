---
id: ai-generated-software-verification
title: "Verifying AI-generated software"
summary: "Follow a payment retry from requirement to production evidence."
status: draft
created: 2026-12-17
updated: 2026-12-17
evidence: hypothesis
---

A processor debits once but loses the acknowledgment. Before changing retry logic, use [[openspec]] to agree on the observable outcome. [[tla-plus]] can expose a design that permits a second debit. Its conclusions depend on durable keys, processor deduplication and recovery assumptions.

Check Java behavior with JUnit integration tests and [[property-based-testing]]. Architecture tests enforce dependencies, contract tests check service compatibility, and performance and chaos tests probe load and recovery. [[mutation-testing]] checks whether tests notice injected defects.

Keep release checks under separate review. Our hypothesis is that permissions and execution ownership determine independence. [[independent-holdout-testing]] reduces exposure, but an agent with override privileges can still weaken a gate. During [[canary-verification]], reconcile actual debits before expanding the rollout.

This workflow is a synthesis of supplied notes. Podcast timestamps and attribution remain unverified.
