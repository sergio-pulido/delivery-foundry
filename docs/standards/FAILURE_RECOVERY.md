# Failure Recovery

When execution fails, do not panic-patch.

## Recovery loop

1. classify the failure:
   - wrong assumption
   - test failure
   - type/runtime mismatch
   - environment/config issue
   - flaky dependency
   - architectural mismatch
2. isolate the smallest failing unit
3. re-evaluate the hypothesis
4. prefer one strong corrective move over many weak patches
5. escalate complexity only if justified by evidence
6. turn recurring failures into heuristics, tests, or standards updates

## Rule

Avoid stacking fixes without understanding the interaction. Cap blind retries and step back when evidence changes the diagnosis.
