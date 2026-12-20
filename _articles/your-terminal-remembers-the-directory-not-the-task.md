---
title: "Your terminal remembers the directory, not the task."
description: "Multiple agent terminals need explicit context, ownership, and handoffs, not just a shared working directory."
---

One terminal is investigating an API contract. Another is implementing a client. A third is writing tests.

They all start in the same directory, but they do not necessarily share the same understanding. One agent still assumes the old response shape. Another has made a decision nobody else has read.

Opening more terminals makes work visible. It does not automatically make context shared.

## Context is more than files

A repository records code, but not every decision behind unfinished work. The current objective, rejected approaches, ownership boundaries, and unresolved questions may exist only in a conversation.

Copying an entire transcript into every terminal is not a reliable fix. It creates noise, can expose sensitive information, and leaves the recipient to decide what is still relevant.

A useful handoff is smaller: the task, the agreed contract, the supporting artifact, and the next decision.

## Use messages for decisions and files for artifacts

Messages work well for a scoped update: "The response contract is ready; review it before changing the client."

Files work better for the contract itself, a reviewable patch, or a bounded investigation result. Keeping those roles separate reduces repeated explanations and gives the recipient something concrete to inspect.

Assign ownership before parallel edits begin. Shared context is not protection against two agents modifying the same file.

## A practical workflow with AgentDeck

[AgentDeck](https://github.com/asancheza/agentdeck) is a native terminal prototype with multiple panels and a local context-sharing bus. Agent CLIs must be installed and authenticated separately; the terminal does not supply models or keys.

Inside an AgentDeck panel, use the provided executable and actual agent identifiers:

```sh
"$AGENT_DECK_BIN" list
"$AGENT_DECK_BIN" state working
"$AGENT_DECK_BIN" share ./contracts/auth.json --to agent-2
"$AGENT_DECK_BIN" send agent-2 'Review the shared contract before updating the client.'
```

The file path and recipient are examples. Prepare a suitable artifact first and use an identifier returned by `list`. Share only information appropriate for the receiving agent and its provider.

The recipient can inspect messages without removing them:

```sh
"$AGENT_DECK_BIN" inbox --peek
```

Calling `inbox` without `--peek` retrieves and removes messages from the mailbox. Read until the response contains no remaining messages when draining a backlog.

Crucially, messages are not automatically typed into the terminal or executed. Agents need explicit instructions to check their inbox between steps, inspect artifacts, and report meaningful changes.

## Persistence and authority are different problems

Shared files survive application exit. Mailboxes, messages, and declared states do not: they live in memory. Do not treat the bus as a durable task queue or a session-recovery service.

The states `working`, `blocked`, and `done` are declarations, not proof of progress or correctness.

AgentDeck is also not a sandbox. Commands have your user's permissions, and panels initially share a workspace. Use separate Git worktrees when edit isolation is necessary.

A message from another agent is context, not authorization to perform arbitrary actions.

## Evaluate whether the handoff changed the outcome

Use a small exercise with one producer and one consumer. Change a contract, share the artifact, and check whether the consumer acknowledges the relevant change before proceeding.

Observe duplicated work, missed decisions, and integration corrections. The goal is not more messages. It is fewer incorrect assumptions.

## Explore the tool

[AgentDeck website and guide](https://alejandrosanchezacosta.com/agentdeck/) explain the local workflow. [Read the source and documented limitations](https://github.com/asancheza/agentdeck) before evaluating the prototype.
