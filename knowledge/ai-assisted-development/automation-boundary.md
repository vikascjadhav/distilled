---
id: automation-boundary
title: Automation boundary
summary: A context-specific decision about which agent actions can run automatically, need a human gate, or remain human-owned.
example: "Allow a reversible, independently checked update to run automatically; route exceptions to review and keep high-impact choices with a person."
status: draft
created: 2026-12-17
updated: 2026-12-17
references:
  - title: "The Revolution vs The Renaissance — Thariq Shihipar, OpenAI"
    url: https://latent.space/p/the_revolution_vs_the_renaissance_thariq_shihipar_openai/
    type: other
  - title: "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile"
    url: https://doi.org/10.6028/NIST.AI.600-1
    type: docs
---

An automation boundary assigns a level of autonomy to a specific task and environment. Automate when success can be checked independently and errors are contained or reversible. Use a human gate when the agent can gather evidence but exceptions or consequences need judgment. Keep decisions human-owned when goals are contested or the cost of error is unacceptable under the organization’s risk rules.

Before granting autonomy, define success, identify who or what can judge it, assess the impact of failure, and determine whether an action can be reversed. The [Latent Space episode with Thariq Shihipar](https://latent.space/p/the_revolution_vs_the_renaissance_thariq_shihipar_openai/) labels a chapter “The land/water test” at 26:34; this checklist is a practical interpretation, not a formal test defined by the episode. Apply it alongside risk governance such as NIST’s [Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1), and revisit the boundary as evidence changes. A clear metric alone does not establish acceptable risk. Define what evidence supports a decision with [[verifiers]] and [[agent-evaluation]].
