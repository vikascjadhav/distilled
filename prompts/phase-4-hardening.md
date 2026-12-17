# Phase 4: Deployment and hardening

Read `SPEC.md` sections 7.7, 12, 13, 14. Prerequisite: Phases 1-3.

Implement **Phase 4 only**, then stop and report:

1. Include `check:structure` in `validate.yml`. Workflows `validate.yml`, `deploy.yml`, `links.yml` per section 12; minimal permissions; pinned action versions after checking current docs.
2. Playwright e2e and axe tests per section 13; responsive checks.
3. Pipeline tests: adding / editing a Markdown concept with no code change.
4. Performance run with 1,000+ temp fixtures (not committed). Report measured build time (including graph layout), bundle sizes (including the enhancement script), and homepage payload. Do not state unmeasured numbers.
5. `README.md`: local start, Pages setup, base path config, privacy caveat (7.7), reading-state caveats, how to use skills with any harness, command contract.
6. Resolve remaining `(verify)` items; update `docs/decisions.md`.

Done when: all workflows are syntactically valid, tests you ran are reported with real results, and anything you could not run locally (e.g. an actual Pages deploy) is listed as not run.
