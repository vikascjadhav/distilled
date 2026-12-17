# Phase prompts

Run in order, one phase per agent session. Each prompt tells the agent to read only the SPEC sections it needs, implement that phase only, then stop and report.

1. `phase-1-foundation.md` : scaffold, schemas, scripts, AGENTS.md, skills (no research)
2. `phase-2-interface.md` : portal UI, search, reading state
3. `phase-3-relationships.md` : graph, syntheses, learning paths
4. `phase-4-hardening.md` : CI/CD, tests, a11y, performance, docs
5. `phase-5-pilot-content.md` : research-heavy pilot domain (needs network access)

Phase 5 is deliberately last and separate: it is the most hallucination-prone and token-heavy step, and it exercises the finished skills and validators.

Shared structure rule: any directory outside the SPEC section 4 layout, and any new cluster or segment, needs owner approval first (SPEC 5.7). Ask; do not create.

Shared closing rule for every phase: report what was implemented, commands run with real results, `(verify)` items resolved, deviations, known limitations, and open questions. Do not claim anything passed unless it ran and passed.
