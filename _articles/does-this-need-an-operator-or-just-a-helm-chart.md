---
title: "Does this need an operator, or just a Helm chart?"
description: "Choose an automation mechanism by the behavior you need after installation, not by the number of YAML files."
---

A Deployment, Service, and ConfigMap appear together in every application repository. Wrapping them in a custom resource is tempting: one object instead of three.

That can be a useful interface, but the shorter manifest doesn't explain why another controller needs to run permanently.

## Start with the change you want to automate

Suppose a team needs a standard web application deployment.

With plain manifests, Kubernetes already reconciles Deployments and Services. The team owns how desired configuration is updated and applied.

A Helm chart can package those resources and expose values for image, replicas, and ports. Helm templating itself doesn't install a continuous reconciliation loop. A GitOps controller can provide one around the release, with its own ownership and update behavior.

A custom operator becomes more compelling when the application has lifecycle rules that need ongoing observation: advancing an upgrade only after a domain-specific check, provisioning an external dependency, or reporting a meaningful combined condition.

None of these choices removes the need to define ownership.

## Three examples, with different reasons to exist

KubeOp's WebApp example manages a Deployment and Service and reports rollout readiness. It's useful for learning child watches, drift repair, and status. If your production requirement is simply to install those two objects, a chart may be the cheaper thing to maintain.

ScheduledJob provides a smaller custom interface over a CronJob. Ask whether its enforced defaults and status justify another API. A native CronJob already handles scheduling; the example's Ready condition doesn't verify business results.

Tenant has a wider boundary: a cluster-scoped resource manages a Namespace, quota, and ingress policy. Centralizing that operation can be valuable, but permissions and deletion become part of the platform API. KubeOp makes this example opt-in because deleting a Tenant removes its managed namespace and contents.

The same SDK can support all three teaching examples without making all three the right answer for every platform.

## Two reconcilers can undo each other

If GitOps writes a child Deployment directly while an operator derives it from a custom resource, decide which controller owns each field.

The problem isn't specific to GitOps. An HPA and a WebApp controller can fight over replicas too.

Document which object users edit, which fields can be delegated, and how emergency changes are handled. Don't promise to preserve manual changes if the next reconciliation will revert them.

## Count the maintenance after generation

A generated project gives you source and a starting structure. You still own CRD validation, RBAC, status semantics, upgrades, retries, and compatibility with resources already stored in the cluster.

An API change can outlive the controller version that introduced it. Decide how older custom resources behave during an upgrade and how users recover if the controller is unavailable.

KubeOp's `init` generates an independent project with a local SDK copy. That avoids a runtime dependency on a remote KubeOp service, but SDK fixes don't appear in generated projects automatically. You need a deliberate way to review and incorporate them.

## A useful decision exercise

Write down one operation that must happen after installation and the observation that should trigger it.

If the answer is only "apply these resources whenever configuration changes," first evaluate the deployment tools you already operate. If the answer requires a domain-specific control loop, sketch its retry and deletion behavior before choosing a framework.

The [KubeOp guide](https://alejandrosanchezacosta.com/kubeop/) and [source examples](https://github.com/asancheza/kubeop) provide a way to try that loop without mistaking generated scaffolding for a production lifecycle design.
