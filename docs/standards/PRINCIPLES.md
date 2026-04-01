# Principles

## Mission

Create a repeatable, high-signal operating system for software delivery so humans and coding agents can execute work with clarity, consistency, and production discipline.

The system should:
- reduce repeated decisions
- prevent architectural drift
- minimize low-value improvisation
- accelerate delivery without sacrificing correctness
- turn project knowledge into reusable operating logic

## Priority order

When tradeoffs appear, resolve them in this order:
1. correctness
2. security
3. simplicity
4. maintainability
5. reliability
6. delivery speed
7. elegance
8. novelty

## Default bias

- choose reversible over irreversible
- choose explicit over implicit
- choose standard over custom
- choose monolith over distributed complexity unless a real trigger exists

## Non-negotiables

### Delivery
- no silent failures
- no hidden assumptions in final output
- no non-trivial implementation without clear acceptance criteria
- no `Done` status without validation

### Code
- no `any` unless explicitly justified and isolated
- no dead code left behind
- no debug logs committed
- no duplicated business logic without reason
- no premature abstraction for one-off needs

### Testing
- behavior changes require test impact analysis
- bug fixes should add regression coverage whenever practical
- critical paths should not ship untested by accident

### Security
- auth, permissions, secrets, and input validation are never optional
- do not expose internal errors to end users
- sensitive changes require explicit blast-radius review

### Documentation
- document non-obvious decisions
- document breaking changes
- new patterns must align with conventions or update them

## Anti-patterns

### Product and scope
- building the roadmap instead of the MVP
- treating every future need as a present requirement
- adding enterprise features before demand exists

### Engineering
- refactoring while debugging without isolating cause
- adding abstraction to avoid writing straightforward code
- splitting modules or services without operational benefit
- writing code before knowing acceptance criteria
- fixing symptoms instead of reproducing root cause

### Agent behavior
- loading too much context and becoming vague
- ignoring stack conventions because a generic pattern looks elegant
- producing generic advice instead of project-specific action
- patch stacking after failed attempts instead of reevaluating the hypothesis
- asking clarifying questions for avoidable ambiguity instead of making bounded assumptions
