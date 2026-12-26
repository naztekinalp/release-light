# Scenario: Checkout Promo Codes

## Context
New promo code engine going live.

## Signals
- Critical bugs: 1 (double application of stackable promos)
- Coverage: 68%
- Open high risks: 3
- Checklist: 60%
- Performance: green

## Decision
**NO-GO**

## Why
Critical bug present + low coverage + multiple high risks.

## Actions
- Fix double-application bug
- Add Playwright coverage for stacking and edge cases
- Re-evaluate after fixes
