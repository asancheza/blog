---
title: "A memory spike is a symptom, not a diagnosis."
description: "Compare workload memory history, reported limits, and restart evidence before deciding that more capacity is the fix."
---

A pod's memory usage rises. The immediate proposal is to increase its limit.

That might be appropriate. It might also hide a leak, miss a workload shift, or respond to a short-lived allocation that never threatened availability.

The chart gives you a symptom. The decision needs more evidence.

## Put the spike in context

Identify the affected pod and workload, then compare the observation with a longer window. Is usage growing continuously, repeating at regular intervals, or returning to a stable baseline?

Look for changes in workload behavior and restart signals around the same time. A restart near the spike is worth investigating, but correlation alone does not prove an out-of-memory termination.

Check the actual termination reason through your Kubernetes inspection workflow. A metrics explorer is not a substitute for that evidence.

## Requests and limits answer different questions

A memory request influences scheduling. A reported limit provides another boundary for interpreting usage.

Neither tells you why the application allocated memory. Increasing a request does not automatically address termination risk, and increasing a limit can move the problem rather than solve it.

Pod-level totals also need care when containers have different limit configurations. A total of reported limits may omit an unlimited container, making a simple usage-to-limit comparison misleading.

## Investigating with KubeGraph

[KubeGraph](https://github.com/asancheza/kubegraph) lets you inspect pod memory history and reported requests or limits over 1h, 6h, 24h, and 7d windows.

Start with the affected namespace, select a pod, and compare the trend across more than one window. Preserve gaps and unknown values instead of treating them as a low baseline.

For a custom view, open **My dashboard -> New panel** and preview an illustrative query such as:

```promql
sum by (pod) (
  container_memory_working_set_bytes{
    namespace="payments",
    container!="",
    container!="POD"
  }
)
```

Use the namespace and container labels from your own datasource, and check for duplicated collection series. Select lines and the bytes unit; KubeGraph renders bytes as MiB.

Working-set memory is the metric being observed here, not a complete application heap profile. A Java heap, runtime allocator, cache, and process-level memory investigation may require other instrumentation.

## A bounded chart cannot show every peak

The history view returns at most 361 points per series. Longer windows use bounded sampling, so the displayed curve is not a complete record of every short-lived peak.

If the conclusion depends on a narrow interval, inspect a shorter window and the underlying datasource's available resolution. Do not claim a transient event never happened because a coarse graph did not display it.

Similarly, an attention threshold is a prompt to investigate, not a universal capacity recommendation.

## Change capacity only after naming the hypothesis

If the evidence supports legitimate sustained growth, evaluate a capacity change against scheduling and node constraints.

If the evidence suggests a leak or unusual workload behavior, investigate the application. If the data is incomplete, fix the observation gap first.

For any change, compare the same workload under an appropriate before-and-after window. Record unresolved uncertainty rather than declaring a fix because the chart looks calmer.

## Explore the tool

[Explore KubeGraph's metrics interface](https://alejandrosanchezacosta.com/kubegraph/). [Read the metric sources, sampling bounds, and deployment guidance](https://github.com/asancheza/kubegraph) before relying on a live investigation.
