# Agent Evaluation

## Purpose

Evaluations measure whether agentic systems actually perform useful, safe, cost-effective work.

## Evaluation categories
- task success
- tool-call correctness
- grounding or citation quality
- policy compliance
- cost per successful task
- latency per task class
- escalation rate
- unsafe action rate
- regression against golden tasks

## Operating modes
- offline evals before release
- shadow mode before production autonomy
- online monitoring after rollout
- human review for critical failures

## Mandatory for production agentic features
- an eval dataset or task suite
- pass thresholds
- ownership
- re-run on model or tool changes
- incident path for degraded performance
