# Phase 3: Relationships

Read `SPEC.md` sections 5.3, 7.6, 9 (path-order rule). Prerequisite: Phases 1-2.

Implement **Phase 3 only**, then stop and report:

0. Add `Cluster › Segment` to graph tooltips and the list alternative.
1. Extend `npm run manifest`: per-document `graph/<id>.json` with 1-hop and 2-hop nodes, typed edges, caps, and a deterministic `d3-force` layout (SPEC 7.6). Verify the d3-force API from current docs; install only the `d3-force` module.
2. `KnowledgeGraph.astro`: static SVG from that JSON, `<a>` nodes, CSS-only 2-hop toggle, always-rendered list alternative, encoding per SPEC 7.6. Then the small lazy enhancement script for pan/zoom/reset. Do not add Cytoscape unless a measured need is recorded in `docs/decisions.md`.
3. Lazy client-side Mermaid with source fallback.
4. Synthesis pages: render linked concepts from metadata; no duplicated explanations.
5. Learning-path pages: ordered steps parsed from the `## Path` list, completion computed from reading state, prerequisite/order validation surfaced.
6. Related, prerequisite and "appears in synthesis" blocks generated from the manifest.

Done when: graph and path features work on fixture data and the graph works with JavaScript disabled, the enhancement script is confirmed to load lazily (report how), and a repeat build yields identical graph JSON.
