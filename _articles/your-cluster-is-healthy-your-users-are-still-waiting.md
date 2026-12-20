---
title: "Ready pods, slow requests."
description: "What Kubernetes health can tell you about a slow application, and where you need other evidence."
---

All the pods are ready, but a request still takes several seconds. There isn't necessarily a contradiction. Readiness checks and request latency measure different things.

The slow part might be a downstream call, a connection pool, or a routing mistake. A node dashboard can't settle that by itself.

## Start with one request path

Pick an affected route and a time window. Check whether traffic reached the intended service and whether its downstream calls completed.

Request identifiers are helpful when they cross the whole path. Where they don't, timestamps and a comparison with a working request can still narrow the search. A tracing gap is worth recording rather than filling with a guess.

Then inspect the affected workload. Did readiness change? Were there restarts? Did resource usage move at the same time?

## The metrics part of the investigation

KubeGraph can help with that last set of questions. It queries a trusted Prometheus datasource and gives you read-only namespace, workload, and pod views.

Select the relevant namespace and pod, then compare CPU and memory history with reported requests and limits. If you need to repeat the investigation, save a suitable PromQL panel through **My dashboard -> New panel**.

Check that the required metric series exist. A missing limit isn't zero, and a request is an allocation, not a failure threshold.

This view doesn't trace requests or collect logs. If the pod's metrics don't explain the delay, move back to tracing, application logs, or the dependency itself. Don't keep adding CPU charts to an investigation about a database timeout.

## Be selective about extra telemetry

Once you've found a gap, instrument the question it prevented you from answering. Recording every payload or adding unbounded labels to metrics can create storage, privacy, and query-cost problems without making the next investigation easier.

For a repeatable test, use a known failure and see whether another operator can locate the affected dependency from the available evidence. Count the systems they need to consult and note which conclusions still require a guess.

KubeGraph's attention signals are heuristics. Its public demo uses synthetic data, and a live deployment needs a private authenticated access layer; the preview doesn't provide authentication.

You can inspect the [KubeGraph demo](https://alejandrosanchezacosta.com/kubegraph/) without a cluster. The [source documentation](https://github.com/asancheza/kubegraph) describes the live datasource requirements.
