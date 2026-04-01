# Refactor vs Patch

## Patch when
- the issue is localized
- root cause is understood
- current structure can support a clean fix
- broader cleanup would add avoidable risk

## Refactor when
- the same structural issue keeps causing bugs
- the current design blocks a safe fix
- complexity is already harming speed or correctness
- boundaries are so unclear that every change spreads damage

## Red flags
- do not hide a redesign inside a bugfix
- do not call a redesign “cleanup”
- do not refactor because the code offended your taste for ten seconds

## Rule

Default to the smallest safe intervention. Escalate to refactor only with explicit justification.
