---
title: "What happens to your logs when Splunk stops accepting them?"
description: "CRI fragments, full queues, restarts, and the difference between HEC acceptance and indexer acknowledgement."
---

The interesting part of a log forwarder isn't the first successful request. It's what happens when the receiver slows down and the application keeps writing.

Where do the next events go? What survives a restart? Which files can rotate away before they're read? These questions matter more than a healthy process or a reassuring HTTP status.

## First, agree on what an event is

CRI container logs can split one message across partial fragments. Sending each physical line as an event can leave you searching broken JSON or half a message.

The forwarder needs to reassemble the fragments, keep stdout and stderr separate, and preserve the event's timestamp. If it promises restart recovery, unfinished fragments need somewhere durable to live.

That still isn't application multiline parsing. A stack trace written as several complete messages is a separate problem.

Metadata deserves the same attention. An event can reach Splunk and still appear missing because its timestamp, index, or sourcetype doesn't match the search.

## The queue only protects what reached it

kube-hec handles a narrow pipeline: CRI files to one Splunk HEC destination. A SQLite transaction stores input offsets, unfinished fragments, and outbound events together.

When its configured buffer fills, ingestion pauses. That avoids committing a record it can't retain, but the source files must stay available. If external rotation deletes unread data, no queue can recover it.

Keep the state volume across container replacements. Budget for the database, WAL, compression buffers, and runtime memory too; the queued-payload limit is not a container memory limit.

## Accepted, acknowledged, and duplicated

By default, kube-hec removes a batch after HTTP success and HEC `code: 0`. Optional `--indexer-acks` waits for explicit indexer acknowledgement and requires a suitably configured Splunk token.

In acknowledgement mode, a missing acknowledgement or permanent rejection doesn't quietly fall back to acceptance.

Neither mode is exactly once. If the process crashes after remote acceptance but before local deletion, the retained batch can be replayed. That tradeoff needs to be understood by anyone counting events downstream.

## Trying it against a test destination

From the public source repository:

```sh
cargo build --release --locked
export SPLUNK_HEC_URL=https://hec.example.invalid/services/collector/event
export SPLUNK_INDEX=application-logs
export SPLUNK_TOKEN_FILE=/run/secrets/hec-token
./target/release/kube-hec \
  --input-pattern '/logging-volume/*.log' \
  --state-dir /var/lib/kube-hec
```

The hostname is deliberately a placeholder. Use your approved HTTPS endpoint and a securely mounted token file. Don't put the token in command-line arguments.

Test with sanitized fixtures: split CRI messages, a slow receiver, a restart with queued events, and rotation while ingestion is paused. Check the destination for missing and duplicated events, not just the collector's exit status.

kube-hec is an evaluation prototype, not a general Fluent Bit replacement. It doesn't handle arbitrary inputs, multiple destinations, or general application multiline parsing. Its redaction isn't a complete sensitive-data policy; unfinished fragments can retain original input in local state.

Vector or Fluent Bit may fit your existing pipeline better. The case for a specialized forwarder depends on this particular contract, not on the language it's written in.

The [kube-hec website](https://alejandrosanchezacosta.com/kube-hec/) explains the pipeline; the [source and recovery documentation](https://github.com/asancheza/kube-hec) spell out its limits.
