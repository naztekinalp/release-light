# Scoring Model

Release Light uses a transparent, weighted scoring model.

## Signals

| Signal | Weight | Effect |
|--------|--------|--------|
| Critical bugs | Blocking | Automatic NO-GO |
| Coverage < 80% | High | Heavy penalty |
| Open high risks | Medium | -10 per risk |
| Checklist completeness | Medium | Bonus above 80% |
| Performance green | Low | Small penalty if red |

## Thresholds

- **≥ 90** → GO
- **75–89** → CONDITIONAL GO
- **< 75** → NO-GO

All decisions are explainable and reproducible.
