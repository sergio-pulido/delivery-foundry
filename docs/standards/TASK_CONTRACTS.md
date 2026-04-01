# Task Contracts

A task is not complete because code exists. It is complete when the required artifacts for its type exist.

## Feature
Required output:
- implementation
- acceptance criteria
- tests or explicit test-impact note
- docs update if behavior or interface changed
- summary of affected areas

## Bugfix
Required output:
- bug description or repro note
- root-cause hypothesis or finding
- fix
- regression coverage when practical
- summary of risk or remaining uncertainty

## Refactor
Required output:
- explicit statement that behavior should not change
- scope boundaries
- tests or verification proving safety
- note on why the refactor is justified now

## Infra
Required output:
- change summary
- deployment impact
- rollback path
- monitoring/logging impact
- secrets or environment impact if any

## Security
Required output:
- threat or exposure being addressed
- scope of affected paths
- mitigation description
- validation approach
- blast-radius note

## Migration
Required output:
- forward change description
- compatibility note
- rollback or mitigation path
- data integrity checks
- impacted interfaces, events, or services

## Incident
Required output:
- symptom summary
- root cause or current hypothesis
- mitigation
- user/system impact
- follow-up prevention actions
