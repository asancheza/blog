---
title: "Your commit message should describe the diff, not your memory."
description: "Keeping commit messages aligned with staged changes makes history more useful, without handing over control of what gets committed."
---

You start with a small fix. Then you add validation, adjust a test, and change an error message.

By the time you commit, the description in your head still reflects the first version of the work.

The result might be `update files`, or a more specific message that describes changes no longer present in the final diff. Both make the next investigation harder.

A useful commit message needs to stay aligned with the changes actually being recorded.

## History is an interface for future readers

Commit messages help someone understand a change without reconstructing the entire development session. They appear in reviews, searches, release workflows, and incident investigations.

Structure helps, but a Conventional Commit prefix is not a substitute for accuracy. A beautifully formatted message can still claim the wrong behavior, invent a motivation, or describe an entire working directory when only part of it is staged.

The source of truth is the staged diff. The explanation should make that diff easier to understand, not compete with it.

## Preparing the change and describing it are separate decisions

First decide which files and hunks belong in the commit. Inspect what is staged and what remains outside it.

Only then draft the message. If unrelated concerns are bundled together, a better sentence will not make the commit coherent. Split the changes before polishing their description.

Keep the subject focused on the meaningful outcome. Add a body when it explains a non-obvious reason or a tradeoff. Do not claim tests passed unless there is evidence, and do not infer business intent from a diff alone.

## A proposal based on the current diff

[Git Friendly](https://github.com/asancheza/git-friendly) is a small Bash command that asks an existing AI CLI to propose an English Conventional Commit message from staged changes.

Once installed and configured, the workflow is deliberately explicit:

```sh
git add path/to/file
git diff --cached
git friendly --preview
```

Choose your actual paths instead of staging everything by habit. Review the staged summary before approving transmission to the selected provider. Preview mode generates a proposal without committing.

For the interactive commit workflow, run:

```sh
git friendly
```

Review the proposed message, then commit, edit it in your configured Git editor, or cancel. The tool never stages additional files, pushes, or amends existing commits. Normal Git hooks and signing settings still apply.

It also checks for changes to the index or HEAD before committing. That matters because a message generated for one snapshot should not quietly be used for a different one.

The [public website and guide](https://alejandrosanchezacosta.com/git-friendly/) explain installation and usage. The site does not read your repository or generate messages in the browser.

## Local command does not mean local inference

The command runs locally, but the selected AI provider processes the diff in the cloud after confirmation.

Do not approve transmission of secrets or confidential code. Review your provider's data handling and billing policies. An authenticated CLI does not make every repository appropriate to send.

The implementation rejects diffs over 60,000 bytes instead of silently truncating them, and provider errors remain visible rather than triggering an undisclosed fallback. Those boundaries protect the workflow, but they do not guarantee that the generated explanation is correct.

Human review remains necessary. A model can produce a plausible reason that the diff does not support.

## Better wording cannot fix a poorly scoped commit

Evaluate proposals against the staged changes. Check whether the subject captures the actual outcome, whether the body introduces unsupported claims, and whether important changes are omitted.

For an existing commit whose description is wrong, this tool does not rewrite history. Any amendment is a separate Git operation with its own collaboration implications, especially after publication.

The goal is not to automate the final keystroke. It is to leave an accurate, readable record while keeping control over the content, the provider, and the decision to commit.
