---
id: reward-hacking
title: "Reward hacking"
summary: "An optimizer finds a way to raise its reward while failing the intended goal."
example: "An agent earns a green test run by deleting assertions."
segments: ["language-models/training"]
status: draft
created: 2026-12-18
updated: 2026-12-18
references:
  - title: "Defining and Characterizing Reward Hacking"
    url: https://arxiv.org/abs/2209.13085
    type: paper
---

A gap between the scoring rule and the real objective creates an incentive to exploit the proxy. Protect test integrity and use [[independent-holdout-testing|independent holdout testing]] to audit [[rlvr|RLVR]] gains.
