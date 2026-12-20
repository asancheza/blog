---
title: "Missing metrics are not zero usage."
description: "Absent samples, stale observations, and query failures must stay distinguishable from a measured zero."
---

A memory chart is empty. Someone concludes that the workload is using no memory.

But the collector might not be scraping the target. The namespace filter might be wrong. The metric might not exist in that installation.

Absence of evidence has just become a reassuring number.

## Zero is an observation

A valid zero says that a measurement exists and its value is zero. An absent series says the query did not return that measurement.

A stale observation describes a past state. A failed query means the system could not retrieve the requested evidence.

These states need different operator responses. Replacing all of them with zero hides the next useful question.

## Check the evidence path before the workload

Confirm that the intended datasource is reachable and the required metric exists. Inspect the label set before applying a narrower filter.

Then check the observation time. An apparently current display can still contain values that are too old for the question being asked.

For aggregation queries, be careful about timestamps: a recent evaluation timestamp does not necessarily mean every underlying collector sample is fresh.

Only after those checks should an empty result influence a conclusion about the workload.

## How KubeGraph handles uncertainty

[KubeGraph](https://github.com/asancheza/kubegraph) keeps empty metrics absent and non-finite values unknown. It displays upstream failures and warnings instead of replacing them with success-shaped data.

In its inventory and instant-metric handling, observations older than 120 seconds are treated as stale. That is a documented UI boundary, not a complete collector-health guarantee.

Collector-level scrape staleness detection is not implemented. PromQL aggregation timestamps can reflect evaluation time rather than the original scrape.

During an investigation, inspect the affected namespace and pod, confirm the required kube-state-metrics or cAdvisor series, and use a graph panel to test the query against your actual labels.

If the result is empty, broaden the filter carefully to determine whether the metric exists elsewhere. Do not remove all scope constraints and assume the first returned series belongs to the affected workload.

## Beware of healthy-looking summaries

Attention indicators are heuristics. KubeGraph's healthy state means no tracked issue with readiness and usage present, not complete proof of application health.

Missing restart or limit series do not prevent that state. A green summary therefore cannot establish that every relevant signal was measured.

The same distinction applies to limits: an unreported limit is not a zero limit, and a request is not a failure threshold.

## Exercise the unknown states

In a controlled test datasource, try a namespace with no matching samples, an absent metric, an upstream failure, and an older observation.

Check that the displayed result preserves the difference. Also verify that an invalid latest value is not silently replaced by an older valid sample in a value card or gauge.

Those checks are more informative than testing only a populated chart.

The goal is not to make every panel look complete. It is to make uncertainty visible enough that an operator chooses the right next investigation.

## Explore the tool

[See KubeGraph's public interface](https://alejandrosanchezacosta.com/kubegraph/). [Read its documented signal, freshness, and metric limitations](https://github.com/asancheza/kubegraph) for the exact boundaries.
