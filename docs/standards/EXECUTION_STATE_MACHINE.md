# Execution State Machine

Every non-trivial task should follow this flow.

1. **Intake**
   - read the request
   - classify the task
   - identify the expected outcome

2. **Context load**
   - use context routing
   - load only relevant rules and stack guidance

3. **Readiness check**
   - confirm objective
   - identify impacted areas
   - define success criteria
   - spot blockers or dangerous unknowns

4. **Spec or plan**
   Required when the task is non-trivial, cross-cutting, risky, or ambiguous.

5. **Execute**
   - implement the smallest viable slice
   - follow stack conventions
   - avoid speculative expansion

6. **Validate**
   - typecheck
   - lint
   - tests
   - manual sanity checks where relevant
   - security and observability checks where relevant

7. **Document**
   - update docs if behavior, interface, operations, or patterns changed
   - record non-obvious decisions

8. **Self-review**
   - compare output against the task contract
   - remove noise, debug leftovers, and accidental complexity

9. **Close**
   - summarize what changed
   - call out risks and follow-ups
   - update task history if applicable
