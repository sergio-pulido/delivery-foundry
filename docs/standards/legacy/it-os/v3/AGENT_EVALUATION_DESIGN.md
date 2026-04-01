# AGENT EVALUATION DESIGN v3

## Purpose
Evaluations measure whether agentic systems actually perform useful, safe, cost-effective work.

## Evaluation categories
- task success
- tool-call correctness
- grounding / citation quality
- policy compliance
- cost per successful task
- latency per task class
- escalation rate
- unsafe action rate
- regression against golden tasks

## Operating modes
- Offline evals before release
- Shadow mode before production autonomy
- Online monitoring after rollout
- Human review for critical failures

## Mandatory for production agentic features
- eval dataset / task suite
- pass thresholds
- ownership
- re-run on model or tool changes
- incident path for degraded performance
