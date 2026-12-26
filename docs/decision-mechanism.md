# Release Decision Mechanism Analysis

## Overview

The Release Light decision mechanism is a two-layer system:

1. **Hard blockers** (absolute rules)
2. **Score-based decision** (weighted penalties + thresholds)

All logic lives in `src/engine.ts` inside the `evaluateRelease()` function. Decisions are fully explainable and testable.

## 1. Hard Blocker (Critical Rule)

```ts
if (criticalBugs > 0) {
  return {
    decision: 'NO-GO',
    score: 0,
    reason: 'Critical bugs are open',
    details: [`${criticalBugs} critical bug(s) must be resolved before release`]
  };
}
```

- If any critical bugs exist, the score is never calculated.
- Immediate **NO-GO** with score 0.
- This rule takes precedence over all other signals.

## 2. Score Calculation (starts at 100)

| Signal | Rule | Impact |
|--------|------|--------|
| **Coverage** | < 80% | `(80 - coverage) × 0.8` penalty |
| **High Risk** | Each | −10 |
| **Medium Risk** | Each | −4 |
| **Checklist** | 80% baseline | `(checklist − 80) × 0.25` (bonus or penalty) |
| **Performance** | Not green | −8 |
| **Test Stability** | < 95% | `(95 − stability) × 0.4` penalty |

The final score is clamped between 0 and 100.

## 3. Decision Thresholds

| Score | Decision | Meaning |
|-------|----------|---------|
| ≥ 90 | **GO** | All signals healthy |
| 75–89 | **CONDITIONAL GO** | Acceptable with known risks |
| < 75 | **NO-GO** | Score below threshold |

## Example Scenarios

**GO example**
- Critical bugs: 0
- Coverage: 92%
- High risks: 0
- Checklist: 95%
- Performance: green
- Stability: 99%
→ Score ≈ 92 → **GO**

**NO-GO (hard blocker)**
- Critical bugs: 2
→ Immediate **NO-GO** (score 0)

**CONDITIONAL GO**
- Coverage: 76%, 1 high risk, checklist 82%
→ Score in 75–89 range → **CONDITIONAL GO**

## Strengths

- **Explainable**: Every penalty is recorded in the `details` array.
- **Defensible**: Hard blocker + clear thresholds.
- **Testable**: Covered by `engine.test.ts`.
- **Deterministic**: Same input always produces the same result.

## Areas for Improvement

- Weights for checklist and coverage are fixed (not configurable).
- Medium risk penalty (−4) is relatively low.
- Test stability threshold (95%) and coefficient (0.4) are hardcoded.
- No historical trend or comparison with previous releases.
- AI-generated commentary is not yet implemented (on the roadmap).

## Summary

The mechanism follows the principle of **safety first (critical bugs), then score**.  
Critical issues can never result in a GO. Other signals are weighted and evaluated against the 90 / 75 thresholds.  
This design allows a QA Lead to clearly answer “why did we make this decision?”
