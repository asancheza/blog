---
title: "Three agent terminals, three versions of the plan."
description: "Sharing decisions and files between agent sessions without assuming that a shared directory means shared context."
---

The API agent has changed the response contract. The client agent is still coding against the previous version. Both are working in the same directory.

That doesn't give them the same conversation history. A file on disk also doesn't tell either agent whether the change is agreed, provisional, or waiting for review.

## Send the decision with the artifact

A useful update can be short: the contract changed, here's the file, and the client shouldn't move ahead until it's reviewed.

That is usually easier to act on than a pasted transcript. It also gives you a clear split between a message explaining the change and an artifact containing the details.

Assign file ownership before starting parallel edits. Context sharing won't protect a file from two simultaneous implementations.

## Doing this in AgentDeck

AgentDeck opens multiple native terminal panels and provides a local messaging bus. Your agent CLIs still need separate installation and authentication.

Inside a panel, discover the available agents and share a prepared file:

```sh
"$AGENT_DECK_BIN" list
"$AGENT_DECK_BIN" state working
"$AGENT_DECK_BIN" share ./contracts/auth.json --to agent-2
"$AGENT_DECK_BIN" send agent-2 'Review the shared contract before updating the client.'
```

Use an actual identifier from `list`, and share only material appropriate for that agent and its provider. `share` creates a uniquely named copy rather than overwriting an earlier artifact.

The recipient can check without consuming messages:

```sh
"$AGENT_DECK_BIN" inbox --peek
```

Without `--peek`, `inbox` retrieves and removes messages, up to 32 at a time. Keep reading until it returns no remaining messages when draining a backlog.

Nothing is automatically typed into the receiving terminal. The agent needs instructions to check its inbox between steps. Otherwise your update can be sitting in a mailbox while the old implementation continues.

## What survives closing the window

Shared files persist. Messages, mailboxes, and declared states live in memory and disappear on exit. This isn't a durable queue or a session-recovery system.

`working`, `blocked`, and `done` are declarations. They don't prove that the work progressed or that the result is correct.

AgentDeck isn't a sandbox either. Commands run with your user's permissions, and panels initially share the workspace. Use separate worktrees when you need Git isolation. Treat another agent's message as context to inspect, not permission to execute arbitrary instructions.

Try a two-agent exercise before relying on this for a larger change: update a contract, share it, and check whether the consumer reads the new version before editing. If it doesn't, fix the handoff instructions rather than adding another terminal.

The [AgentDeck guide](https://alejandrosanchezacosta.com/agentdeck/) shows the interface. The [README](https://github.com/asancheza/agentdeck) explains the mailbox protocol and prototype limits.
