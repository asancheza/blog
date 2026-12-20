---
title: "An empty chart isn't a measurement of zero."
description: "How to tell a quiet workload from a missing series, an old sample, or a failed query."
---

A blank memory chart is easy to misread. Perhaps the pod isn't doing anything. Perhaps the collector stopped scraping it. Perhaps the query says `payment` and the namespace is `payments`.

Those possibilities shouldn't all turn into a zero on the dashboard.

Zero is a value returned by a measurement. An absent series is a different result. So is an old sample, and so is a failed request.

## Check the query before explaining the workload

Confirm the datasource, then check whether the metric exists without your narrow label filter. Inspect the actual labels before changing the query.

If you get samples, check their age. Be particularly careful with aggregations: the query's evaluation timestamp can be recent even when the underlying collection is not.

Don't widen every filter at once. Finding a series somewhere in Prometheus doesn't establish that it belongs to the pod you're investigating.

## Where KubeGraph draws the line

KubeGraph leaves empty metrics absent and non-finite values unknown. Upstream failures and warnings are displayed instead of being replaced with zeros.

Inventory and instant metrics older than 120 seconds are treated as stale. That's useful, but it isn't complete collector-health detection. Collector-level scrape staleness is not implemented, and aggregated timestamps have the caveat described above.

For its workload views, check that the required kube-state-metrics and kubelet/cAdvisor series exist. Installing Prometheus doesn't guarantee that those collectors are configured.

## A green summary has a narrower meaning

KubeGraph's healthy indicator means no tracked issue with readiness and usage present. Missing restart or limit series don't prevent that state.

That means you still need to read the underlying evidence. The indicator can't establish that every relevant signal was measured, much less that the application served its requests successfully.

Similarly, an unreported limit isn't a zero limit. A request isn't a failure threshold. Treating either as such can make a perfectly valid calculation answer the wrong question.

It's worth exercising these cases in a controlled datasource: no matching labels, a missing metric, an older observation, and a failed upstream query. Check that the interface keeps them distinguishable. For gauges and value cards, an invalid latest value should stay unknown rather than borrowing an older valid sample.

If a chart is empty during an investigation, the next step is usually to find out why it's empty. That is work on the monitoring path, not yet a conclusion about the application.

You can see the interface on the [KubeGraph site](https://alejandrosanchezacosta.com/kubegraph/). The [README](https://github.com/asancheza/kubegraph) describes freshness handling and the exact meaning of its signals.
