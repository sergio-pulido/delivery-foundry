# OBSERVABILITY DESIGN v3

## Standard
OpenTelemetry is the baseline observability model for T2+ systems.

## Must capture
- request traces
- job / workflow traces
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
- memory reads/writes
- approvals
- downstream service effects

## Goal
A critical action should be explainable from trace + logs + policy context without guesswork.
