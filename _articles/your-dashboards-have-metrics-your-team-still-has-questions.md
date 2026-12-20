---
title: "Which graph answers the question?"
description: "Building a small workload investigation view instead of opening every dashboard."
---

A node chart, a namespace total, and a pod chart can all be correct while leaving you unsure what changed. They're grouped by infrastructure, but your question is about an application.

Start smaller: which workload was affected, during which interval, and what explanation are you trying to check?

For example, "Did these pods use more CPU when the requests slowed down?" is a question a metrics view can help answer. "Why is the application broken?" is too broad for one graph.

## Keep the view close to the workload

In KubeGraph, filter to the namespace, group by workload owner, and select a pod. Compare current usage with its history and reported requests or limits.

Don't treat the request as a failure threshold. Don't fill missing samples with a zero so the chart looks complete.

For a repeatable CPU view, open **My dashboard -> New panel** and preview a query such as:

```promql
sum by (pod) (
  rate(container_cpu_usage_seconds_total{
    namespace="payments",
    container!="",
    container!="POD"
  }[5m])
)
```

Change the namespace to yours and inspect the labels in your datasource. The container series need to represent the workloads you mean to include, without duplicate collection series.

Choose lines and cores. The result is CPU usage, not latency. A similar-looking rise in two charts is a lead to investigate, not proof of cause.

## Check the query's cost as well

Custom KubeGraph panels return at most 50 series and 361 points per series. Aggregate before requesting a large result. Those response limits don't prevent an expensive PromQL evaluation upstream.

The app doesn't collect metrics itself. Its workload views need the documented kube-state-metrics and kubelet/cAdvisor series. The public demo only previews supplied templates against synthetic data; arbitrary queries need a live datasource.

Keep that live deployment private and behind authentication. Metrics can reveal more about an environment than a public dashboard should.

If the workload's resource history doesn't support your hypothesis, stop there and try a different one. A downstream timeout belongs in a different investigation. A smaller set of charts is useful precisely because it's easier to tell when they've stopped helping.

The [KubeGraph website](https://alejandrosanchezacosta.com/kubegraph/) shows the panel workflow. Its [documentation](https://github.com/asancheza/kubegraph) covers queries, collectors, and deployment.
