---
title: "That unattached disk might still be somebody's recovery plan."
description: "A read-only cleanup review before the expensive part: deciding what can actually go."
---

An unattached disk looks like an easy cleanup candidate until somebody explains why they kept it. It might hold the data needed for a rollback. An old snapshot might be there for a retention requirement rather than because anyone forgot it.

Age and low activity are good reasons to ask questions. They aren't enough to answer them.

## The missing field is often the explanation

Ownership changes. Temporary environments stay around. A label says `preview`, but nobody remembers which workflow created the resource.

Collect the owner, lifecycle metadata, protection settings, dependencies, and retention requirements before proposing deletion. If the owner is missing, you have an ownership problem to resolve, not a reason to skip review.

Recovery needs checking too. A snapshot isn't a universal undo button, and retaining one may continue to cost money.

## Reviewing candidates in CloudTidy

CloudTidy provides a local, read-only review application. Filter a report by provider or resource type, inspect the evidence, and mark a candidate reviewed or dismissed. You can export the report for the next step in your change process.

The public demo uses synthetic resources. It doesn't scan your accounts.

Live inventory requires the separate backend and explicitly selected providers, accounts, regions, or Kubernetes contexts. Use scoped read-only identities. Don't assume that configuring one provider means every environment has been inspected.

An unattached volume is still a finding, not proof that its data is disposable. The same applies to an unassociated address or a load balancer with no target groups.

## Reviewed doesn't mean approved

CloudTidy doesn't delete cloud resources. Its optional GitHub workflow publishes an investigation issue after explicit administrator approval; it doesn't generate a deletion plan or apply infrastructure changes.

That separation gives the owner somewhere to resolve the questions before an operation becomes irreversible.

Once deletion is approved through your normal process, recheck the current resource state. A dependency may have appeared since the report was collected. Record the operation's result, including failures.

When reporting savings, account for retained backups and the work of reviewing candidates. A resource removed from an inventory isn't automatically a saving on the next bill.

Try the [CloudTidy demo](https://alejandrosanchezacosta.com/cloudtidy/#demo) for the review flow. The [repository documentation](https://github.com/asancheza/cloudtidy) lists live coverage, permissions, and unsupported checks.
