---
title: "Your cluster is healthy. Your users are still waiting."
description: "Why healthy infrastructure does not always mean a working application, and how to follow a failing request."
---

An application is slow. The nodes are ready, the containers are running, and the infrastructure dashboard is green.

Those signals are useful. They just do not answer the question the user is asking: why is this request taking so long?

## The gap between running and working

Infrastructure health describes individual components. User experience depends on the path connecting them.

A request might cross a load balancer, a routing layer, a service, and a downstream dependency. Each component can appear healthy while the full request fails because of a routing mismatch, connection timeout, or overloaded dependency.

The operational problem is not always a lack of telemetry. It is often a lack of relationships between the signals already available.

## Follow one failing request

A better investigation starts with a specific symptom: a failing route, a time window, and an affected workload.

Trace that request through its dependencies. Check whether traffic reached the intended destination, whether the destination had ready endpoints, and whether its downstream calls completed. Correlate observations using request identifiers where available and timestamps where they are not.

Compare the failing path with a working one. Differences in configuration, placement, or dependency behavior can narrow the search without inspecting every component in the cluster.

This is a reasoning process, not a promise that every failure will have a complete trace. Missing instrumentation is itself an important finding.

## Better visibility has a cost

Capturing everything is not a free solution. High-cardinality labels can make metrics expensive. Request bodies can expose sensitive data. Large volumes of logs can bury the useful evidence.

Prefer signals that answer a concrete operational question. Use bounded labels, deliberate sampling, and appropriate retention. Keep sensitive payloads out of routine telemetry.

## Putting it into practice with KubeGraph

For the workload-metrics part of the investigation, [KubeGraph](https://github.com/asancheza/kubegraph) provides a focused, read-only view of Prometheus data.

Connect its backend to a trusted Prometheus endpoint. Filter to the affected namespace, find the workload's pods, and inspect their readiness, restart signals, and CPU or memory history over the relevant window. Compare reported requests and limits with observed usage.

For a repeatable view, open **My dashboard -> New panel**, enter an appropriate PromQL query, preview it, and save the panel. The required metrics must exist in your datasource; installing Prometheus alone does not guarantee that.

This helps test a specific hypothesis: did the affected workload show resource pressure or readiness changes around the failure? It does not trace requests, collect logs, or explain every dependency. Combine its metrics with your existing tracing and logging tools. An attention signal is a heuristic, not a diagnosis.

The [public demo](https://alejandrosanchezacosta.com/kubegraph/) uses synthetic data. A live deployment needs a private, authenticated access layer; the preview does not provide authentication itself.

## What improvement looks like

Evaluate the approach against representative failures. Record how long it takes to identify the broken dependency, how many systems an operator must consult, and whether the evidence supports the diagnosis.

The goal is not another green dashboard. It is a shorter, more reliable path from a user-visible symptom to an actionable explanation.
