---
title: "The hardest part of cloud cleanup is deciding what is safe to delete."
description: "Why cloud cleanup needs ownership, dependency checks, and explicit safeguards before deletion."
---

A cloud inventory contains disks without attachments, old snapshots, idle addresses, and environments with no recent traffic.

Deleting them looks like an easy saving.

But an unattached disk might be a recovery asset. An old snapshot might satisfy a retention requirement. A quiet environment might support an infrequent business process.

Low activity is evidence to investigate, not permission to delete.

## Missing context creates risk

Resources often outlive the workflows that created them. Ownership changes, temporary environments become permanent, and the reason for keeping an asset disappears from its metadata.

A cleanup job can identify candidates quickly. Determining whether those candidates are unnecessary is a different problem.

The distinction matters because a cheap resource can still have an expensive failure mode.

## Start with an inventory, not a deletion loop

For each candidate, collect the information needed for a decision: owner, age, activity over an appropriate window, dependencies, retention requirements, and expected cost.

Treat incomplete evidence explicitly. A missing owner should create an ownership question, not automatically make a resource disposable.

Use multiple signals. Absence of traffic alone may miss seasonal use. Absence of an attachment alone may miss a recovery plan.

## Separate discovery from execution

First produce a reviewable report explaining why each resource was selected. Apply policy exclusions and obtain the approvals required for the proposed action.

Where the resource supports it, consider a reversible intermediate step. Verify that recovery is actually possible; a snapshot is not a universal undo button.

Immediately before execution, recheck the resource's current state. A candidate may have acquired a dependency since the inventory was collected.

Record actions and surface failures. Do not report a deletion as successful merely because it was requested.

## Cleanup has costs too

Longer review windows reduce some risks but delay savings. Backups and soft-deletion periods may retain charges. Ownership review requires human time.

Make those tradeoffs visible rather than presenting cleanup as free money.

## Turning the review into a workflow with CloudTidy

[CloudTidy](https://github.com/asancheza/cloudtidy) puts a read-only review step between resource discovery and any cleanup decision.

Start with its [public synthetic demo](https://alejandrosanchezacosta.com/cloudtidy/#demo) to understand the workflow. Filter by provider and resource type, inspect a candidate's evidence, mark it reviewed or dismissed, and export the report. These are example resources, not a scan of your accounts.

For live inventory, run the separate backend locally or internally. Explicitly enable live mode and select the accounts, regions, providers, or Kubernetes contexts you intend to inspect. Use appropriately scoped read-only identities.

Review lifecycle metadata and protection signals alongside your own dependency and retention checks. An unattached disk is a finding, not proof that its data is disposable. Marking a candidate reviewed does not approve deletion.

CloudTidy does not delete cloud resources. Its optional GitHub workflow publishes an investigation issue after explicit administrator approval; it does not create an infrastructure deletion plan. Execute any eventual cleanup through your established change process, with a fresh state check and a recorded decision.

## Measure savings and safety

Track realized cost changes alongside recovery incidents, false positives, and the time owners spend reviewing candidates. Account for retained backups and cleanup overhead.

The goal is not to delete the most resources. It is to reduce unnecessary cost without removing the context and safeguards that keep a system dependable.
