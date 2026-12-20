---
title: "The coordination work doesn't disappear when you add agents."
description: "Parallel tasks still need someone to settle shared decisions and check the combined result."
---

Ask one agent to change an API and another to update its client. Unless they agree on the response contract first, you've created a second task: reconciling the two implementations.

It's easy to leave that task out when estimating how much time parallel work will save.

## Some work splits cleanly

An implementation and a documentation update can often proceed separately once the behavior is settled. Two edits to the same interface are harder.

Before splitting a job, write down the decisions the tasks share and who owns them. Give each task a concrete stopping point. "Implement the client against this contract" is more useful than "help with the frontend."

Small tasks may be quicker to finish directly. Passing context, reading the result, and integrating it all take time even when the agent's own work is fast.

## What belongs in a handoff

The next person needs the changed files or artifact, the checks that ran, and the questions still open. A `done` status doesn't carry that information.

Two individually passing checks also don't prove the combined change works. Someone still needs to exercise the complete behavior.

Keep suggestions separate from agreed requirements. Otherwise an agent's reasonable guess can become a decision nobody remembers making.

## Managing the execution environment

Agent Harbor can manage environments for short, bounded agent sessions. It doesn't plan the work or resolve conflicting requirements.

Create the appropriate sandbox, prepare the workspace, and use the authenticated terminal for the task. Keep the resulting files and command history available for review. Export anything you need before deleting the instance.

Stopping preserves workspace files; deleting destroys them. Retained disk is still billable after stopping.

There are practical reasons to keep these sessions short. Commands have a 120-second timeout, and the runtime's five-minute auto-sleep policy can interrupt longer autonomous jobs. The MVP doesn't manage work leases or provide multi-tenant coordination.

The functional service needs Node.js, PostgreSQL, and a configured runtime provider. Its public Pages site doesn't run that backend.

When evaluating this setup, include the time spent preparing tasks and correcting integration mistakes. If those costs outweigh the time saved, adding another agent probably isn't the next improvement to make.

The [Agent Harbor site](https://alejandrosanchezacosta.com/agent-harbor/) covers the workflow. See the [source documentation](https://github.com/asancheza/agent-harbor) for execution and lifecycle limits.
