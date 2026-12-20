---
title: "Sharing a dashboard takes more than a screenshot."
description: "What a KubeGraph export carries, what it leaves behind, and what to check before replacing your panels."
---

A screenshot is a poor handoff for a Prometheus query. You can see the curve, but you can't see the namespace filter, the aggregation, or whether the unit is bytes or MiB. The next person has to reconstruct the panel and hope they make the same choices.

Sending the definition is more useful. It also needs a little explanation: which datasource it expects, which labels it uses, and which time window you were looking at.

## What actually gets exported

KubeGraph saves custom panels in the browser's localStorage. Opening the application on another laptop won't bring those panels with you. Even switching between HTTP and HTTPS means using a different storage origin.

**Export JSON** downloads a versioned file containing panel definitions and queries. It doesn't contain metric samples, datasource credentials, or your selected time range.

That's a helpful boundary, but it doesn't make the file safe to publish without reading it. Namespace names and query labels can disclose internal information. Review them before sending the file outside your team.

## Don't import over work you want to keep

The current import operation replaces the dashboard. It doesn't merge panels.

Export your existing definitions first. Then use **Import JSON**, choose a file, review its titles and settings, and confirm replacement. Files are limited to 512 KiB. Invalid files and unsupported versions leave the existing dashboard alone; storage errors are reported.

After import, select the time range again and preview the important panels. A query that worked against the sender's Prometheus may return nothing against yours. Import validation checks the file format and panel settings, not metric availability or full PromQL syntax.

The queries run against your configured datasource after confirmation, so that review isn't just cosmetic.

## A file is enough for some teams

For a small collection of investigation views, keeping sanitized exports in an approved repository can be quite workable. A reviewer can see which query changed, and a colleague can reproduce the panel without guessing from an image.

It won't give you a shared dashboard database, synchronized edits, or multi-user permissions. Those aren't implemented in KubeGraph. If you need them, a JSON handoff won't replace them.

The public demo is useful for trying the interface, but only its supplied templates can be previewed with synthetic data. It can't tell you whether an imported query will work against a real cluster.

[Try the KubeGraph interface](https://alejandrosanchezacosta.com/kubegraph/), or read the [export and import documentation](https://github.com/asancheza/kubegraph) before replacing a dashboard.
