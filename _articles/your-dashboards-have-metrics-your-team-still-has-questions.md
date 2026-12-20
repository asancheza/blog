---
title: "Your dashboards have metrics. Your team still has questions."
description: "Start monitoring investigations with a workload and a hypothesis, then build the smallest view that can test it."
---

There are charts for nodes, pods, namespaces, and half a dozen platform components. Yet an operator still cannot answer a simple question: which workload changed when the application became slow?

The dashboard collection is comprehensive. The investigation is not focused.

More graphs do not help if nobody knows which question each graph is meant to answer.

## Start with a testable hypothesis

Choose an affected workload and a time window. Ask whether its pods showed resource pressure, readiness changes, or restarts around the symptom.

Each answer should narrow the investigation. A CPU increase may justify examining workload behavior; it does not establish why a request failed. Stable CPU does not rule out a downstream timeout.

Keep the scope small enough to compare observations without losing the original question.

## Put the right signals next to each other

Current usage helps identify what is happening now. History helps locate when behavior changed. Reported requests and limits provide context, but requests are allocations, not failure thresholds.

Missing signals must remain visible. An empty chart should not become a convenient substitute for evidence that the workload was healthy.

The result should be an investigation view, not another permanent dashboard assembled without a purpose.

## Building a focused view with KubeGraph

[KubeGraph](https://github.com/asancheza/kubegraph) provides read-only Kubernetes metrics exploration over a configured Prometheus datasource.

Filter the inventory to the relevant namespace, group by workload owner, and select an affected pod. Inspect CPU and memory history alongside reported requests and limits. Compare the chosen window with the timing of the user-visible symptom.

For a repeatable question, open **My dashboard -> New panel** and create a PromQL panel. For example, this illustrative query groups CPU usage by pod:

```promql
sum by (pod) (
  rate(container_cpu_usage_seconds_total{
    namespace="payments",
    container!="",
    container!="POD"
  }[5m])
)
```

Use the actual namespace and labels in your datasource. Check that the container series represent the workloads you intend to include and are not duplicated by your collection setup.

Select a lines visualization, set the unit to cores, and preview before saving. This tests a resource-use hypothesis; it does not measure request latency.

## A smaller view still has limits

KubeGraph does not collect metrics itself. Its documented workload views require the relevant kube-state-metrics and kubelet/cAdvisor series.

Custom panels are bounded to 50 returned series and 361 points per series. Aggregate deliberately: a response cap does not make an expensive upstream query cheap.

The public demo uses synthetic data and only previews the provided templates. Test arbitrary queries against a trusted live datasource in a private deployment behind authentication.

## Know when to leave the metrics view

If the evidence does not support a resource-pressure explanation, change the hypothesis. Move to tracing, application logs, or dependency-specific evidence.

Measure improvement by whether an operator can rule hypotheses in or out with less navigation. Do not equate a new chart with a resolved incident.

## Explore the tool

[Explore KubeGraph and its synthetic demo](https://alejandrosanchezacosta.com/kubegraph/). [Read the setup, query, and deployment documentation](https://github.com/asancheza/kubegraph) before connecting a real datasource.
