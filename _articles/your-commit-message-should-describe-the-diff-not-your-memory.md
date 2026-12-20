---
title: "The commit changed. Did the message?"
description: "Writing a commit message from the staged diff after the work has moved beyond the original fix."
---

The first change was a validation check. Then came a test, a renamed error, and an adjustment to the caller. The message you drafted an hour ago still says "add validation."

It isn't entirely wrong. It just leaves the next reader to discover the rest.

## Read what's staged

The commit records the index, not everything in your editor. Check `git diff --cached` before describing the work.

If the staged changes contain unrelated tasks, split them. A carefully worded subject won't make an incoherent commit easier to review.

Conventional Commit prefixes help with consistency, but accuracy matters more. Don't label something a fix because it sounds better, or claim tests passed because the diff adds a test file.

## Using Git Friendly for a draft

Git Friendly is a Bash command that sends staged changes to an existing AI CLI and proposes an English Conventional Commit message.

Once installed, prepare the files deliberately:

```sh
git add path/to/file
git diff --cached
git friendly --preview
```

`--preview` generates a proposal without committing. Review the staged summary before approving transmission to the provider, then compare the draft with the actual changes.

For the interactive commit flow, run `git friendly`. You can commit, edit the message in your configured Git editor, or cancel. The tool doesn't stage extra files, push, or amend an existing commit. Normal Git hooks and signing settings still apply.

It checks whether the index or HEAD changed before committing, so a draft isn't quietly applied to a different snapshot.

## There are two reviews here

First, decide whether the diff can be sent to the provider at all. The command runs locally, but inference happens in the cloud. Don't approve secrets or confidential code; your provider's data handling and billing policies apply.

Second, review the wording. A plausible explanation can still invent a motivation or omit a material change.

The tool rejects diffs over 60,000 bytes rather than truncating them, and provider errors don't trigger a silent switch to another service. Those limits don't make the generated message correct.

If a published commit already has the wrong description, correcting it is a separate history-changing operation. Git Friendly doesn't do that for you.

The [Git Friendly guide](https://alejandrosanchezacosta.com/git-friendly/) explains installation and review controls. The [repository](https://github.com/asancheza/git-friendly) documents what is sent to the provider and what the command refuses to do.
