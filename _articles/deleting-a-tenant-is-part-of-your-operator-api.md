---
title: "Deleting a tenant is part of your operator API."
description: "A Tenant example for working through namespace ownership, external cleanup, finalizers, and interrupted operations."
---

A `Tenant` operator can make onboarding look straightforward: create a Namespace, a quota, and some access rules. Deleting the tenant is where the ambiguous decisions surface.

Should its namespace disappear? What happens to stored data? Does an external account stay active? What if cleanup succeeds but the controller crashes before recording it?

Those questions belong in the resource's contract before anyone relies on deletion.

KubeOp now includes a cluster-scoped Tenant example, disabled by default, that manages a Namespace, ResourceQuota, and ingress-deny NetworkPolicy. Its deletion policy is destructive: deleting the Tenant garbage-collects its Namespace and the resources inside it. The finalizer and retention designs discussed below are extensions to consider, not existing KubeOp features.

## Start with the ownership boundary

An illustrative namespaced `Tenant` might live in an administration namespace and request a separate namespace for workloads. It cannot own that Namespace through an ordinary Kubernetes owner reference: a cluster-scoped dependent cannot have a namespaced owner.

KubeOp uses a cluster-scoped Tenant, which can own the Namespace. That also changes access and operational boundaries. Its example refuses to adopt pre-existing resources it doesn't own, and permission to create or delete Tenants needs careful RBAC.

The sample NetworkPolicy denies ingress but permits egress. It requires a CNI that enforces NetworkPolicy and is not complete multi-tenant isolation.

Write down which objects are managed, which may be pre-existing, and which must be retained. A label naming the tenant can help discovery; it doesn't establish permission to delete an object.

Use a stable identity tied to the resource UID for external resources where practical. Deleting and recreating `Tenant/acme` shouldn't accidentally attach to an old account solely because the name was reused.

## What a finalizer actually buys you

A finalizer keeps the Kubernetes object from disappearing while cleanup remains outstanding. The deletion request sets `deletionTimestamp`; the controller sees that state, performs its cleanup, and removes its own finalizer when finished.

It doesn't make an external API call transactional. Consider:

```text
external account deletion succeeds
controller crashes before removing its finalizer
controller restarts and attempts cleanup again
```

The cleanup path must tolerate that second attempt. An authoritative "already absent" result can count as success. A permission error, timeout, or uncertain response cannot.

Register the finalizer before creating external state that requires cleanup. Otherwise the custom resource can vanish between external creation and registration.

## A deletion policy should be reviewable

For a teaching example, define a policy such as `Retain` or `Delete` and explain exactly which resources it covers. These are proposed API semantics, not KubeOp configuration keys.

With `Retain`, specify who takes over the remaining resources and whether any ownership references need to change. Simply skipping an explicit delete won't retain an object if garbage collection still owns its lifetime.

With `Delete`, don't treat a successful namespace deletion request as proof that all children and storage have gone. Namespace termination, workload finalizers, and volume reclaim policies can continue to matter.

A production tenant offboarding process may require retention approval or export. A controller shouldn't infer that approval from the existence of a delete request alone.

## When deletion gets stuck

Keep the cause visible through conditions, events, and logs, without copying credentials or tenant data into them. Distinguish retryable service unavailability from a configuration or authorization problem.

Removing the finalizer manually bypasses the cleanup guarantee. A recovery procedure needs to explain how to inspect external state, finish or explicitly waive cleanup, and record what remains. "Remove the finalizer" is not a complete recovery procedure.

Useful tests include a cleanup timeout, an external resource already gone, a controller restart after remote success, and a delete request arriving during provisioning. Test retention separately from deletion; they aren't variations of the same assertion.

KubeOp doesn't implement external integrations, finalizer-based external cleanup, or retention approvals. Its fake-client tests aren't a substitute for testing garbage collection against an API server; a real-cluster deployment has not yet been verified.

Kubernetes documents the [ownership restrictions](https://kubernetes.io/docs/concepts/architecture/garbage-collection/), and Kubebuilder covers [idempotent finalizers](https://book.kubebuilder.io/reference/using-finalizers.html). For the current implementation, read the [KubeOp guide](https://alejandrosanchezacosta.com/kubeop/) and [Tenant source and warnings](https://github.com/asancheza/kubeop) before enabling it.
