# Release Decision Mechanism Analysis

## Overview

The Release Light decision mechanism is a two-layer system:

1. **Hard blockers** (absolute rules)
2. **Score-based decision** (weighted penalties + thresholds)

All logic lives in `src/engine.ts`. The scoring model is **configurable** via `src/config.ts` (or a custom config object). Decisions remain fully explainable and testable.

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
- This rule takes precedence over all other signals and cannot be disabled.

## 2. Score Calculation (starts at 100)

Weights and targets come from the config (defaults shown):

| Signal | Default Rule | Default Impact |
|--------|--------------|----------------|
| **Coverage** | < 80% | `(80 - coverage) × 0.8` penalty |
| **High Risk** | Each | −10 |
| **Medium Risk** | Each | −4 |
| **Checklist** | 80% baseline | `(checklist − 80) × 0.25` |
| **Performance** | Not green | −8 |
| **Test Stability** | < 95% | `(95 − stability) × 0.4` penalty |

The final score is clamped between 0 and 100.

Teams can override these values (see `examples/team-config.json`).

## 3. Decision Thresholds

| Score | Decision | Meaning |
|-------|----------|---------|
| ≥ 90 (default) | **GO** | All signals healthy |
| 75–89 (default) | **CONDITIONAL GO** | Acceptable with known risks |
| < 75 (default) | **NO-GO** | Score below threshold |

Thresholds are also configurable.

## Example Scenarios

**GO example** (default config)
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
- **Configurable**: Teams can adjust weights and thresholds to match their risk appetite.
- **Testable**: Covered by `engine.test.ts`.
- **Deterministic**: Same input + config always produces the same result.

## Remaining Limitations

- No historical trend or comparison with previous releases.
- AI-generated risk commentary is not yet implemented (on the roadmap).
- No automatic data ingestion from CI, Jira, or coverage tools yet.

## Summary

The mechanism follows the principle of **safety first (critical bugs), then score**.  
Critical issues can never result in a GO. Other signals are weighted according to a configurable model and evaluated against configurable thresholds.  
This design allows a QA Lead to clearly answer “why did we make this decision?” while still adapting the model to different teams.
