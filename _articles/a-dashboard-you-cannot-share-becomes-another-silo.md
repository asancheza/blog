---
title: "A dashboard you cannot share becomes another silo."
description: "Share reproducible query definitions without confusing a dashboard export with metrics, credentials, or a managed team workspace."
---

An engineer creates a useful view while investigating a workload. A colleague wants to repeat the investigation, but all they receive is a screenshot.

The screenshot shows the result, not the query, units, or assumptions behind it.

Rebuilding the view manually introduces another opportunity for the two investigations to diverge.

## Share the question, not just the picture

A reproducible handoff includes the panel definition and the conditions under which it makes sense: expected metrics, label conventions, and the relevant time window.

The recipient still needs to verify those assumptions. Identical query text can return different data against different datasources.

An export is useful when it transfers a bounded definition. It becomes misleading when it is described as a complete operational snapshot.

## Exporting a notebook with KubeGraph

[KubeGraph](https://github.com/asancheza/kubegraph) stores custom panel definitions in browser localStorage. They persist on that origin, but are not automatically shared across browsers or devices.

Use **Export JSON** to download a versioned dashboard file. It contains the panel definitions and queries, not metric samples, datasource credentials, or the selected time range.

Review query text before sharing it. A file without credentials can still reveal sensitive namespace names, tenant labels, or internal conventions.

Alongside the file, explain the expected datasource and choose an appropriate investigation window. Keep those notes generic when sharing outside the team.

## Import is replacement, not collaboration

Before importing, export the recipient's current dashboard if it needs to be preserved.

Use **Import JSON**, select the file, review the panel titles and settings, and explicitly confirm replacement. The current implementation replaces the dashboard; it does not merge definitions.

The import limit is 512 KiB. Invalid files and unsupported versions leave the existing panels untouched. Storage failures remain errors rather than claims that a dashboard was saved.

Format validation does not verify metric availability or full PromQL syntax. Imported queries execute after confirmation against the configured datasource, so inspect both the source and the query before approval.

## Definitions can be portable without being universally valid

After import, preview each important panel. Check labels, units, and expected series counts.

Choose the time range again: it is not part of the exported file. Missing samples should prompt a datasource or query investigation, not an assumption that the source environment had no activity.

The public synthetic demo only previews its supported templates. Saving arbitrary queries there does not validate them against a real Prometheus installation.

## What this does not solve

An export is not a server-side dashboard database, version-controlled team workspace, or multi-user permissions system. Browser storage remains local, and live metrics access needs its own private, authenticated deployment.

For a reviewable team workflow, store appropriately sanitized definitions in an approved location and document how to validate them. Do not infer collaboration features the tool does not provide.

The useful outcome is a handoff someone else can inspect and repeat, not merely a file someone else can download.

## Explore the tool

[Open KubeGraph's website and demo](https://alejandrosanchezacosta.com/kubegraph/). [Read the export, import, and storage contract](https://github.com/asancheza/kubegraph) before replacing a dashboard.
