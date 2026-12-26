# How to Use Release Light

## 1. Collect signals
- Critical / high bugs from Jira
- Coverage from Playwright / Istanbul
- Checklist completion
- Performance status

## 2. Run the engine
```bash
npx ts-node src/index.ts
```

Or load `examples/sample-input.json` and pass it to `evaluateRelease()`.

## 3. Interpret the result
- **GO** → Ship with confidence
- **CONDITIONAL GO** → Ship, but document accepted risks
- **NO-GO** → Do not ship until blockers are resolved

## 4. Share
Export the score + evidence for the release meeting or Slack.
