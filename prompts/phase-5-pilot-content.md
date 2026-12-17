# Phase 5: Pilot knowledge domain (needs network access)

Read `AGENTS.md`, `SPEC.md` sections 5.2, 6, 10 (skills table). Use the `learn`, `synthesize` and `verify` skills. Prerequisite: Phases 1-4.

Domain: **AI-generated software verification** (under `knowledge/ai-assisted-development/`, segment `ai-assisted-development/verification`).

Concepts to evaluate: specification-driven verification, OpenSpec, formal verification, TLA+, invariant testing, property-based testing, fuzz testing, mutation testing, independent holdout testing, canary testing.

Rules:
- `ai-assisted-development/verification` is the only pre-approved segment. If concepts need any other directory or segment, stop and ask me with the SPEC 5.7 proposal format; do not create it.
- Locate and read real sources first. If a term has no authoritative source (I am not certain "independent holdout testing" is an established term; OpenSpec's canonical source must be located, not assumed), create the concept as `draft`, `evidence: emerging` or `hypothesis`, say so in the body, and do not present it as established.
- Common example: a payment microservice (idempotency, duplicate-debit prevention, concurrent requests, retries/timeouts, invalid input, production rollout checks). Keep examples short and consistent across concepts.
- Everything starts `draft` with no `last_verified`. Promote to `verified` only after fetching and reading the cited sources in this session.
- Synthesis `ai-generated-software-verification`: relate specification, design verification, implementation verification, independent assurance, production verification. Include a comparison of repository-based vs independently maintained verification. Treat "test independence depends on ownership and access permissions, not repository location" as a **hypothesis to evaluate against sources**; state what supports it, what does not, and set `evidence` accordingly.
- Learning path `reliable-ai-generated-software`, ordered by real prerequisites.
- No filler. Run `npm run validate` and `npm run dedupe`, fix findings, then report using the skill change-summary shape including an `Unverified:` list.
- Without network access: write nothing beyond clearly marked drafts, and say that sources were not checked.
