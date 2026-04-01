# POLICY AS CODE DESIGN v3

## Principle
If a rule matters, it should be enforceable by machines where feasible.

## Policy layers
- repo policy
- CI policy
- infrastructure/runtime policy
- agent/tool policy

## Typical coverage
- ownership requirements
- naming/version rules
- secret handling
- deployment restrictions
- tenant safety rules
- agent tool permissions
- autonomy limits

## Rule
Documentation alone is not enforcement.
Critical policies need automated checks.
