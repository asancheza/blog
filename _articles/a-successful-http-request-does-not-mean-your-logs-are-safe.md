---
title: "A successful HTTP request does not mean your logs are safe."
description: "Sending container logs to Splunk means handling fragments, backpressure, retries, and the gap between acceptance and indexing."
---

Your application writes an error. The forwarding agent sends a request. The receiver responds successfully.

Later, the event is missing from the search that matters.

There are several possible explanations: the event was filtered, its timestamp put it outside the search window, its metadata sent it to a different index, or the pipeline never confirmed the delivery stage you assumed it did.

Reliable log forwarding starts by defining what "sent" actually means.

## A log line is not always an event

Container runtimes can split messages into CRI partial fragments. Treating every physical line as a complete event can produce broken JSON, incomplete messages, and confusing searches.

Reassembly needs to distinguish stdout from stderr and preserve the intended event timestamp. An unfinished fragment must also survive a restart if the pipeline is supposed to recover it.

This is not the same as application multiline parsing. Reassembling runtime fragments does not automatically join a stack trace written as several independent messages.

## The destination can be slower than the application

During a receiver outage, applications may continue producing logs. Retrying without a bounded queue can exhaust memory; discarding failed batches loses evidence exactly when it may be most useful.

A local durable queue gives the pipeline somewhere to wait. But the queue and the unread source files form one recovery system. If rotation removes a file before ingestion resumes, a persistent queue cannot recover records it never read.

Size the queue and source retention together. Include database overhead, compression buffers, and the container's memory budget rather than treating a payload limit as an RSS limit.

## Acceptance is a delivery boundary, not a universal guarantee

For Splunk's HTTP Event Collector, successful HTTP transport alone is not enough. The client also needs to inspect the HEC response.

Even HEC acceptance is different from waiting for an explicitly confirmed indexer acknowledgement. And neither should be casually described as exactly-once delivery.

Consider a crash after remote acceptance but before local queue deletion. Replaying the retained batch may create duplicates. Keeping the batch protects against loss at that boundary, but it does not make replay invisible.

Choose the delivery contract deliberately and make its consequences visible to downstream consumers.

## A focused implementation with kube-hec

[kube-hec](https://github.com/asancheza/kube-hec) is an evaluation prototype for a narrow pipeline: CRI container files to one Splunk HEC destination.

Its SQLite transaction commits input offsets, unfinished fragments, and outbound events together. The sender retains batches until HTTP success and HEC `code: 0`; optional `--indexer-acks` requires explicit acknowledgement before deletion.

With acknowledgement mode enabled, the Splunk token must be configured appropriately. Missing acknowledgements and permanent rejection do not silently fall back to acceptance. Restart still replays retained batches and may duplicate events.

To evaluate the implementation, build from its public source and configure a test destination:

```sh
cargo build --release --locked
export SPLUNK_HEC_URL=https://hec.example.invalid/services/collector/event
export SPLUNK_INDEX=application-logs
export SPLUNK_TOKEN_FILE=/run/secrets/hec-token
./target/release/kube-hec \
  --input-pattern '/logging-volume/*.log' \
  --state-dir /var/lib/kube-hec
```

The hostname is a placeholder. Supply your approved HTTPS endpoint and mount a real token file securely; do not put the token in command-line arguments. Retain the state volume across container replacements.

The [project website](https://alejandrosanchezacosta.com/kube-hec/) explains the contract and evaluation results. It is a static website, not a running collector or a connection to Splunk.

## Test the failure paths before choosing the agent

Use sanitized fixtures to check CRI reassembly, timestamps, metadata, selection rules, and redaction. Then test a slow receiver, temporary failures, process restarts, queue saturation, and rotation.

Verify what reaches the destination, not just whether the forwarding process exits successfully. Inspect duplicates and missing records explicitly. Keep verification logs free of real credentials and sensitive payloads.

The prototype does not support arbitrary inputs, multiple destinations, or general application multiline parsing. Its redaction is not a complete sensitive-data policy, and unfinished fragments can still contain original input in local state.

Vector and Fluent Bit remain sensible choices for broader pipelines. A specialized implementation is worth evaluating when its exact contract fits; a narrow benchmark is not enough reason to replace a production agent.

The outcome to optimize is a dependable path from the original event to usable evidence, with a recovery story you can explain.
