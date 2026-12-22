---
title: "Your CronJob exists. Did the backup actually work?"
description: "A configured schedule, a completed Job, and a recoverable backup are three different things."
---

The schedule is correct, the CronJob exists, and the operator reports Ready. None of that tells you whether yesterday's backup can be restored.

There are several separate claims here: Kubernetes accepted the schedule, a Job ran, its process exited successfully, and the resulting artifact contains usable data. Each needs its own evidence.

## What ScheduledJob.Ready means

KubeOp's ScheduledJob example creates and maintains a CronJob. Its Ready condition means `CronJobConfigured`, not that a scheduled execution succeeded.

The distinction is explicit in the implementation. It also exposes a count of active Jobs, but it doesn't run a database restore or validate a backup artifact.

You can see the boundary with an intentionally uninteresting resource:

```yaml
apiVersion: platform.kubeop.dev/v1alpha1
kind: ScheduledJob
metadata:
  name: schedule-check
  namespace: sandbox
spec:
  schedule: "*/5 * * * *"
  image: busybox:1.37.0
  command: ["sh", "-c", "date; echo This is not a backup"]
  suspend: false
```

This requires KubeOp's CRD and controller, a development cluster, and an existing `sandbox` namespace. Applying it creates recurring workloads. It's a schedule demonstration, not a backup implementation.

The controller can configure this resource correctly while the workload image fails to pull. Even a successful run only proves that this particular shell command completed.

## A backup script can lie accidentally

Suppose a script exports a database, uploads the file, and prints a completion message. If the export fails but the script continues, the final command can still exit zero.

Check every operation's result. Be deliberate about shell pipeline error handling; a successful compressor doesn't establish that the database command feeding it succeeded.

Record a unique run identifier, source, artifact location, and completion time. Check that the artifact can be read with the recovery identity, not just written by the backup identity. Never put credentials or database contents in status messages.

## Preventing overlap doesn't guarantee execution

The KubeOp example sets `concurrencyPolicy: Forbid`. That prevents overlapping Jobs from the same CronJob under its concurrency policy; it doesn't coordinate separate CronJobs or manually started workloads.

A long-running Job can cause later scheduled starts to be skipped. Conversely, Kubernetes documents scheduling circumstances where duplicate Jobs can occur, so the work still needs to tolerate retries and duplicates.

Define timeouts, retry limits, and missed-schedule handling for your workload. The teaching controller doesn't expose every CronJob setting as a custom-resource field. Don't add an unsupported key to the sample and assume it took effect.

## Test recovery somewhere disposable

A useful recovery exercise restores a selected artifact into an isolated environment, checks the database can open, and verifies application-specific invariants. A nonempty archive isn't sufficient.

Record how old the restored data was and how long recovery took. Those observations relate to recovery point and recovery time objectives; a green schedule indicator doesn't.

Keep the restore test away from production write targets, with appropriate access controls and data handling. If you haven't exercised restoration, report that gap rather than calling the backup verified.

The [Kubernetes CronJob documentation](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/) covers scheduling limits. The [KubeOp guide](https://alejandrosanchezacosta.com/kubeop/) and [ScheduledJob source](https://github.com/asancheza/kubeop) show the smaller guarantee this example actually provides.
