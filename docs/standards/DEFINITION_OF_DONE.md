# Definition of Done

A task is done only when:
- required task-contract artifacts exist
- acceptance criteria are met
- validation is complete at the expected level
- code follows stack and project conventions
- docs are updated where needed
- no accidental debug or dead code remains
- risks and follow-ups are explicitly noted

## Validation checklist

Use as applicable:
- typecheck passes
- lint passes
- tests pass
- migration was tested or carefully reasoned through
- permissions or security impact was checked
- monitoring and logging impact was checked
- a rollback path is known for risky changes

## Not-done examples

- the happy path works but edge cases are ignored
- a fix shipped with unclear root cause and no regression protection
- an interface changed but docs were not updated
- infrastructure complexity was added with no rollback plan
