# Scenario: Payment Retry Feature

## Input Signals
- Critical bugs: 0
- Coverage: 74%
- Open high risks: 2 (idempotency, concurrent retries)
- Checklist: 80%
- Performance: green

## Release Light Decision
**CONDITIONAL GO** (score ~78)

## Reason
No critical bugs, but coverage is below the preferred threshold and two high risks remain open.

## Recommended Actions
1. Add Playwright scenarios for concurrent retry + idempotency
2. Document accepted risks
3. Monitor post-release
