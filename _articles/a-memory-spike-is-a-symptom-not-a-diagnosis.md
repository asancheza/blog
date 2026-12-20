---
title: "Before raising a pod's memory limit."
description: "A few checks to make before treating a memory spike as a capacity problem."
---

Raising a memory limit is an easy change to propose. Explaining why it will help takes longer.

A pod might be building a cache, handling a larger batch, or retaining objects it should have released. Those cases can produce similar-looking charts and need different fixes. A single peak doesn't tell you which one you're dealing with.

## Look either side of the peak

Start with the affected pod, rather than a namespace total. Check whether memory returns to its previous level, climbs steadily, or repeats the same pattern.

Then compare the timing with restarts and workload changes. If a restart happened nearby, inspect the actual termination reason with your Kubernetes tools. A metrics graph doesn't establish that the container was killed for exceeding its memory limit.

Requests and limits also need to be read separately. The request affects scheduling; it isn't the boundary at which a container is killed. Pod totals can be misleading when some containers have limits and others don't.

## A useful view in KubeGraph

Select the namespace and pod, then compare memory history over the available 1h, 6h, 24h, or 7d windows. Keep an eye on gaps as well as peaks.

For a custom panel, open **My dashboard -> New panel** and try a query like this:

```promql
sum by (pod) (
  container_memory_working_set_bytes{
    namespace="payments",
    container!="",
    container!="POD"
  }
)
```

Replace `payments` with your namespace and check your collector's labels. Duplicated collection series can inflate the result. Choose lines and the bytes unit; the interface displays bytes as MiB.

This is working-set memory. It isn't a heap profile, and it won't tell you which objects an application is retaining.

## The longer window can hide the detail

KubeGraph's history is bounded to 361 points per series. A seven-day graph is therefore not a record of every brief peak. If a short interval matters, narrow the window and check the resolution available in Prometheus.

The same caution applies to the attention indicator. A threshold can point you toward a pod worth inspecting, but it isn't a recommended memory setting.

If usage has genuinely grown with the workload, review capacity and scheduling constraints. If it keeps climbing under similar load, investigate the application before making the limit larger. If the relevant samples are missing, you don't yet have enough evidence for either conclusion.

[Open KubeGraph](https://alejandrosanchezacosta.com/kubegraph/). Its [documentation](https://github.com/asancheza/kubegraph) covers the metric sources, sampling limits, and private deployment requirements.
