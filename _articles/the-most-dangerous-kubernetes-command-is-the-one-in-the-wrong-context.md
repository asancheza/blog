---
title: "Check the cluster before the command."
description: "Keeping context and namespace visible while inspecting Kubernetes resources and preparing changes."
---

`payments` exists in staging and production. So does `gateway`. A restart command can be completely valid in both places.

That is why checking syntax isn't enough. The current context is an input to the command, and it's easy to forget when switching terminals.

## Make the target visible early

Choose the context and namespace before opening the resource list. Confirm the workload's identity and current state before preparing a change.

Don't mistake a partial list for a cluster-wide result. If inventory is still loading, the count can't tell you how many workloads exist. If authentication failed, an empty screen shouldn't be read as an empty cluster.

## A scoped session with Kube Commander

Kube Commander shares a kubectl backend across its TUI, local web interface, and noninteractive CLI.

In the current source version, leaving out `--context` opens a selector; no cluster is queried until one is chosen. Changing context inside the application doesn't rewrite kubeconfig.

From source, a local investigation might start like this:

```sh
cargo run -- --web --context staging -n payments --port 7878
```

Use your actual context and namespace, authenticate with the provider first, and keep the interface on loopback.

For a built binary, read-only commands can keep the same scope explicit:

```sh
kube-commander get pods --context staging -n payments \
  --sort RESTARTS --descending
kube-commander events --context staging -n payments \
  --event-type Warning --reason BackOff --since-seconds 3600
```

Inspect pods, rollout state, and warning events before deciding to restart anything. Events expire; they aren't an audit log.

## Confirmation is another check, not permission

Sensitive CLI operations show a preview and require both `--allow-sensitive` and the exact printed confirmation value. Read the target in that preview.

The tool still uses your credentials. Confirmation doesn't bypass Kubernetes authorization or admission, and a denied operation should remain a denied operation.

Version matters as well: source documentation can describe behavior that an older released binary doesn't have yet. Check the build you're using before relying on a guardrail.

A useful test is to create similar resource names in two test contexts and walk through the investigation. Can you identify the target without reading a terminal's history? Is incomplete data obvious? Those are worth checking before giving the interface a more consequential job.

The [Kube Commander website](https://alejandrosanchezacosta.com/kube-commander/) has synthetic recordings. The [README and guides](https://github.com/asancheza/kube-commander) cover real setup and guarded actions.
