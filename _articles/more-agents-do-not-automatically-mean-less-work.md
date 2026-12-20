---
title: "More agents do not automatically mean less work."
description: "How coordination costs, ownership boundaries, and evidence-driven handoffs shape useful parallel work."
---

Splitting a task across several agents sounds like an obvious way to finish faster.

Then two agents edit the same interface, a third assumes a requirement nobody confirmed, and the person coordinating the work spends the afternoon reconciling outputs.

The work became parallel. The outcome did not become simpler.

## Coordination is part of the workload

Parallel execution helps when tasks are sufficiently independent. It helps much less when every result depends on another task's unfinished decisions.

An agent also needs context: the objective, constraints, relevant evidence, and a definition of completion. If those inputs are missing, the coordinator pays for the ambiguity later through review and rework.

Counting agents or completed subtasks misses this cost.

## Split by independent outcomes

Before delegating, identify which decisions must remain shared and which deliverables can be produced independently.

For example, documentation and a narrowly scoped test investigation may proceed in parallel after the intended behavior is agreed. Two implementations of the same shared API usually need an explicit ownership boundary first.

Give each assignment a bounded objective, the necessary context, and a clear stopping condition. Distinguish confirmed requirements from suggestions. Keep ownership of shared changes explicit.

When a task is small enough to complete directly, delegation may be the slower option.

## Handoffs should carry evidence

A useful handoff says what changed, what was checked, what remains uncertain, and which decision is needed next.

"Done" is not enough. A passing local check is not proof that independently produced changes will work together.

Integration needs its own verification. The coordinator must evaluate the combined result against the original objective rather than treating every individual completion as additive progress.

## Autonomy needs boundaries

Agents should not silently expand scope or treat another agent's suggestion as user authorization. Actions with external consequences need the appropriate approval, regardless of how confidently an agent recommends them.

Those boundaries are not obstacles to autonomy. They make autonomy predictable.

## A concrete execution layer with Agent Harbor

Once assignments have clear boundaries, [Agent Harbor](https://github.com/asancheza/agent-harbor) can help manage the environments in which agents work. It is an execution control plane, not an automatic planner or a substitute for coordination.

For a short, bounded task, create an appropriate sandbox, prepare the necessary files in its workspace, and open the agent's authenticated terminal. Keep the objective and completion criteria explicit. Use the command history and workspace files as evidence for the handoff, then verify the combined result separately.

Stopping an instance preserves workspace files; deleting it destroys them. Export the deliverables you need before deleting an environment, and do not assume stopping is free: retained disk storage remains billable.

The current MVP has important limits. Commands have a 120-second timeout, and the runtime's five-minute auto-sleep policy can interrupt longer autonomous work. It does not manage work leases or provide multi-tenant coordination. Use it for bounded sessions, not as a promise of unattended long-running execution.

The [public site](https://alejandrosanchezacosta.com/agent-harbor/) explains the workflow. The functional control plane requires its own Node.js service, PostgreSQL, and a configured runtime provider; GitHub Pages does not run those components.

## Measure the whole job

Compare end-to-end completion time, integration defects, duplicated effort, and human review time. Include the coordination work.

The aim is not to maximize simultaneous activity. It is to produce a correct, reviewable result with less total friction.
