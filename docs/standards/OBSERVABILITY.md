# Observability

## Standard

OpenTelemetry is the baseline observability model for T2+ systems.

## Must capture
- request traces
- job or workflow traces
- DB and external dependency spans
- release version correlation
- structured logs
- key domain metrics
- error taxonomy

## Agentic observability

Trace:
- user request
- model invocation
- tool calls
- memory reads and writes
- approvals
- downstream service effects

## Goal

A critical action should be explainable from traces, logs, and policy context without guesswork.
