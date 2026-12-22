---
title: "Your first operator should survive its second reconcile."
description: "A WebApp example for understanding idempotency, ownership, readiness, and drift in a Kubernetes controller."
---

A controller creates a Deployment and a Service. The application starts. Then the same resource is reconciled again and the controller tries to create both objects a second time.

That second pass is a better starting point for learning operators than a successful first deployment.

KubeOp is a Go SDK and starter kit built on controller-runtime. Its published examples include a WebApp controller managing a Deployment and Service. The resource below is deliberately simplified; use the repository's samples for its actual API.

## A small resource with a clear job

Imagine a `WebApp` that manages one Deployment and one Service in its own namespace. Its custom resource might look like this:

```yaml
# Illustrative API; requires a corresponding CRD and controller.
apiVersion: examples.example.com/v1alpha1
kind: WebApp
metadata:
  name: catalog
  namespace: sandbox
spec:
  image: registry.example.com/catalog:1.0
  replicas: 2
  port: 8080
```

This isn't an installable manifest. The registry and API group are placeholders. The useful question is what this resource promises: a workload with the requested image and replica count, exposed through a stable Service.

If all you need is to install those two objects once, a chart or ordinary manifests may be enough. An operator becomes useful when it also owns the ongoing behavior: detecting drift, interpreting readiness, or coordinating application-specific changes.

## Reconcile from current state

Treat an event as a reason to check, not as a command to perform an action exactly once. Queues can coalesce events, retries can repeat them, and a process can restart between API operations.

An illustrative reconciliation sequence is:

```text
read the WebApp
if it no longer exists: stop
if deletion is underway: follow the documented deletion policy
validate the desired configuration
read the named Deployment and Service
check ownership before changing existing objects
create missing children or patch the fields this controller owns
observe child readiness
update status only when its meaningful content changes
```

Use stable child names. Repeated reconciliation should converge on the same objects rather than append a new Deployment every time. Don't adopt an unrelated object just because its name matches.

On an API conflict, refetch and retry through the normal controller machinery. A cached object can be older than the latest write.

## Decide who controls replicas

Suppose the custom resource says `replicas: 2`, while an HPA keeps scaling the Deployment to five. If the operator continually writes two, the controllers fight.

Choose a contract. Either replicas belong to `WebApp`, or an autoscaling mode delegates that field and the reconciler stops imposing a fixed value. The same issue appears when GitOps and an operator both manage the same child fields.

Only patch what the controller owns. A broad replacement can erase annotations or defaulted fields another component needs.

## Created isn't ready

An accepted Deployment update means Kubernetes stored the desired state. It doesn't mean the image pulled or the application became ready.

A status condition should identify the configuration it describes, commonly through `observedGeneration`. Otherwise `Ready=True` from the previous image can look like success for the new one.

Observe the Deployment's current generation and rollout state before marking the WebApp ready. Avoid rewriting an identical status on every pass; a timestamp that changes unconditionally can keep generating work.

## Try breaking the boring cases

In an isolated test cluster, reconcile twice without changing the specification. Check that the second pass creates nothing and doesn't produce a write loop. Then remove a managed child, change the image, introduce a name collision, and simulate an API conflict.

Also test the case where the Deployment exists but never becomes ready. The controller should report that state rather than declare success because creation returned no error.

KubeOp's SDK handles fetching the resource, Ready conditions, observed generation, and status persistence. Its owned-resource helper refuses to adopt unrelated children. The WebApp example watches its children so their changes trigger reconciliation.

The published checks cover compilation, fake-client tests, CRD generation, and generated projects. They don't establish admission behavior or successful rollout against a real API server; a real-cluster deployment has not yet been verified.

For the underlying model, see Kubernetes' [operator pattern](https://kubernetes.io/docs/concepts/extend-kubernetes/operator/) and [owner references](https://kubernetes.io/docs/concepts/overview/working-with-objects/owners-dependents/). The [KubeOp guide](https://alejandrosanchezacosta.com/kubeop/) and [source examples](https://github.com/asancheza/kubeop) show the implementation; the website's lab is illustrative, not connected to a cluster.
