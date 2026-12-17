---
id: agent-harness-and-feedback-loop
title: Agent harness and feedback loop
summary: The tools, context, checks, and control flow that let an agent act, observe results, and revise or hand off work.
example: "An agent receives a task, tools, and tests; test output guides another attempt or a handoff to a person."
aliases: [Harness engineering]
segments: [ai-assisted-development/agents]
status: draft
created: 2026-12-17
updated: 2026-12-18
references:
  - title: "Demystifying evals for AI agents"
    url: https://www.anthropic.com/research/demystifying-evals-for-ai-agents
    type: engineering
  - title: "Harness engineering: leveraging Codex in an agent-first world"
    url: https://openai.com/index/harness-engineering/
    type: engineering
---

An agent harness supplies the model with task context, tools, permissions, and an environment, then returns observations from tool use. A feedback loop uses those observations—such as test results, traces, or human review—to continue, revise, or hand off the task. Anthropic distinguishes an agent harness from an evaluation harness, which runs tasks and graders to measure the combined model-and-harness system across trials ([guide](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)).

In this guide, “forward pressure” means intent, constraints, and examples directing work; “backward pressure” means evidence returning from execution. This is a useful design framing, not a standardized taxonomy. Checks should be tied to actual requirements and should expose actionable failures. Because an agent can exploit or share assumptions with its checks, use independent cases where consequences warrant it ([[verifiers]], [[independent-holdout-testing]]). A single successful loop does not establish repeatable performance; that is the role of [[agent-evaluation]].
