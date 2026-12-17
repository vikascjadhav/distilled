---
id: calibration-and-action-policy
title: Calibration and action policy
summary: Calibration measures confidence reliability; an action policy separately decides what actions that evidence permits.
example: "Among enough predictions labeled 80% confident, check whether about 80% are correct; a separate policy decides which actions that evidence permits."
aliases: [Calibration]
segments: [ai-assisted-development/verification]
status: draft
created: 2026-12-17
updated: 2026-12-18
references:
  - title: "On Calibration of Modern Neural Networks"
    url: https://proceedings.mlr.press/v70/guo17a.html
    type: paper
  - title: "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile"
    url: https://doi.org/10.6028/NIST.AI.600-1
    type: docs
---

Calibration asks whether confidence estimates match observed correctness rates across enough comparable, labeled cases. For example, predictions near 80% confidence should be correct about 80% of the time within that group. Guo et al. study calibration methods for classifiers; their results do not establish that a language model’s verbal confidence is a measured probability ([paper](https://proceedings.mlr.press/v70/guo17a.html)).

An action policy is a separate rule that maps evidence and context to permitted actions—for example, allow a low-impact reversible update, require human review for an exception, or block a consequential action. Calibration can inform that policy, but it cannot choose the acceptable risk or grant authority by itself. Check calibration on held-out data and relevant case types, then set policy using impact, reversibility, and governance requirements such as those in NIST’s [Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1). Reassess as the model, data, or task changes. [[agent-evaluation]] measures system performance across tasks; calibration answers a narrower question about confidence reliability.
