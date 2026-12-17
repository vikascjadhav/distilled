# Phase 1: Knowledge foundation

Read `SPEC.md` sections 1, 3, 4, 5 (including 5.4 and 5.7), 6, 8, 9, 10, 11, 14. Ignore the rest for now.

Implement **Phase 1 only**, then stop and report:

1. Inspect any existing repo files; preserve useful work.
2. Resolve the `(verify)` items relevant here (Node LTS, Astro loader `generateId` / root-level directories, Agent Skills format, markdownlint-cli2). Record outcomes in `docs/decisions.md`.
3. Scaffold the layout from section 4: package.json, `.nvmrc`, tsconfig, Astro config (minimal), `src/content.config.ts` with the three schemas and ID-driven entry IDs, templates (required front matter only, per SPEC 5.2), `_domain.yaml` files only for domains that will have content (none empty).
3b. Seed `structure.approved.yaml` with exactly the section 4 layout directories (and no segments except any the owner confirms), add `.github/CODEOWNERS` protecting `structure.approved.yaml` and `AGENTS.md` (owner handle is an open decision: ask me), and document the branch-protection step as a manual owner action. If you need any directory beyond section 4, stop and ask first.
4. Implement all scripts in the section 8 command contract that apply without the UI: `manifest`, `find`, `validate`, `dedupe`, `stamp`, `check:updated`, `check:structure`, `validate:links`, `new`, `skills:link`. Include the revision-hash algorithm from 5.5 exactly.
5. Unit tests (Vitest) for parsing, ID resolution, relationships, `[[id]]` wikilink extraction/resolution, learning-path step extraction, segment resolution, `follows` cycles, `check:structure`, cycles, duplicates, revision hash, path-order validation.
6. Write `AGENTS.md` (section 11), the six skills (section 10), and `docs/harness-setup.md`. Only fill harness-specific placement for harnesses you confirmed from current official docs; label others unverified.
7. Add **one** minimal fixture concept under `tests/fixtures/` (not in `knowledge/`) to prove the pipeline. Do not write real knowledge content in this phase.

Done when: `npm run manifest`, `npm run validate`, `npm test` all run and you can report their actual output.
