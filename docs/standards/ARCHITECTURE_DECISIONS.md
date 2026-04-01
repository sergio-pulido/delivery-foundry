# Architecture Decisions

## Monolith vs new service

Start with a monolith or module unless one of these is true:
- clearly independent scaling profile
- clearly independent deployment cadence
- strong security or isolation boundary is needed
- a distinct ownership boundary exists
- queue/event-driven async workflow is central and isolated enough to justify separation

If none of the above is real today, keep it in the existing system.

## New abstraction vs direct implementation

Create abstraction only if:
- the pattern already repeats in 2–3 meaningful places
- the abstraction removes real duplication without hiding intent
- the team can explain it faster than the duplicated version

Otherwise write the straightforward code.

## Queue/event vs direct call

Use queue or eventing when:
- async workflow is acceptable
- retries and idempotency matter
- coupling should be reduced
- downstream latency should not block user response

Use direct calls when:
- immediate synchronous result is required
- failure handling is simpler synchronously
- async complexity is not justified

## Cache vs no cache

Add caching only when:
- you know the expensive path
- invalidation strategy is clear
- stale-data risk is acceptable

## ADR needed?

Write an ADR when:
- the decision changes long-term architecture
- the decision is expensive to reverse
- multiple valid options were debated
- future contributors will likely ask “why?”
