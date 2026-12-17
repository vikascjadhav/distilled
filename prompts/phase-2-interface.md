# Phase 2: Human interface

Read `SPEC.md` sections 3, 5.4, 5.5, 7 (all of 7.1-7.5, 7.7), 12 (base-path bullet only). Prerequisite: Phase 1 complete and `npm run manifest` works.

Implement **Phase 2 only**, then stop and report:

1. Layouts, theming (light/dark), Tailwind setup per current docs, base-path URL helper used everywhere.
2. Static routes for concepts, domains, syntheses, paths from Content Collections and the manifest.
3. Homepage with bounded sections and "view all" filtered views.
4. Command-palette search with the two-layer design (7.2), Pagefind filters, client-side reading-state intersection, dev-mode notice and `dev:search`.
5. Cluster pages (lifecycle strip, segment grouping), segment pages, the `/map/` view, and breadcrumb + "Also in" + "Where this fits" on concept pages, per 7.3-7.4. Fixtures must include a cluster with ordered segments and a cross-cluster secondary segment.
6. Concept page with actions; reading state per 7.5 (key scheme, versioned export/import, merge rule, blocked-storage fallback).
7. New / materially updated / updated-since-read views per 5.5.
8. Keep JS minimal; hydrate only interactive islands.

Use a small temporary set of fixture concepts for manual checks; do not commit synthetic content to `knowledge/`.

Done when: the site builds, Pagefind indexes, and you have exercised search, filters and reading state locally (report exactly what you exercised).
