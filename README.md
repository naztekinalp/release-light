# Release Light

> Clear signal. Less noise. Better release decisions.

![Release Light](https://img.shields.io/badge/status-production--ready-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![AI](https://img.shields.io/badge/AI-assisted-blueviolet)
![TypeScript](https://img.shields.io/badge/language-TypeScript-blue)

**Release Light** is an AI-assisted release readiness product built by a **QA Lead & Project Manager focused on AI-native quality engineering**.

It turns quality signals, risk data, and checklists into a single, transparent Go / Conditional Go / No-Go recommendation.

---

## Screenshots

![Professional GO Dashboard](screenshots/dashboard-professional.jpg)

![Strong GO Dashboard](screenshots/dashboard-strong.svg)

![NO-GO Example](screenshots/nogo-example.svg)

---

## Why Release Light

Release decisions are still too often based on incomplete information or gut feeling. Release Light gives teams a clear, evidence-based signal so they can ship with confidence — without the noise.

## Key Features

- **Readiness Score** (0–100) with clear thresholds
- Weighted checklists across Quality, Risk, Business, and Compliance
- Automatic blockers for critical issues
- Visual dashboard with instant Go / No-Go status
- Exportable release summaries
- TypeScript decision engine (explainable and testable)
- AI-assisted risk commentary (roadmap)
- Designed for QA Leads, Release Managers, and Engineering Leaders

## How it works

1. Feed quality and risk signals (bugs, coverage, checklist results)
2. Release Light calculates the readiness score
3. Critical blockers force a clear **NO-GO**
4. You receive a recommendation plus supporting evidence

## Quick Start

```bash
# Demo (no install)
open index.html

# Or run the engine
npm install
npx ts-node src/index.ts
```

## Scoring Model

| Signal              | Weight | Effect                  |
|---------------------|--------|-------------------------|
| Critical bugs       | Blocking | Automatic NO-GO       |
| Coverage < 80%      | High   | Heavy penalty           |
| Open high risks     | Medium | -10 per risk            |
| Checklist complete  | Medium | Bonus                   |
| Performance green   | Low    | Small bonus / penalty   |

**Thresholds**
- ≥ 90 → **GO**
- 75–89 → **CONDITIONAL GO**
- < 75 → **NO-GO**

See `docs/scoring.md` for full details.

## Examples

### Healthy Release (GO)

Input (`examples/sample-input.json`):
```json
{
  "criticalBugs": 0,
  "coverage": 92,
  "openHighRisks": 0,
  "checklistScore": 95,
  "performanceGreen": true,
  "testStability": 99
}
```

**Result:** Score 92 → **GO** — All signals healthy.

### Blocked Release (NO-GO)

Input (`examples/no-go.json`):
```json
{
  "criticalBugs": 2,
  "coverage": 95,
  "openHighRisks": 0,
  "checklistScore": 100,
  "performanceGreen": true
}
```

**Result:** Automatic **NO-GO** (score 0) because of critical bugs.

### Conditional Release

Coverage at 75%, one high risk open → Score between 75-89 → **CONDITIONAL GO** with known risks.

## Project Structure

```
src/
  engine.ts      # Decision logic
  index.ts       # Entry point
index.html       # Visual demo
docs/            # Scoring, checklist, how-to
examples/        # Sample inputs
screenshots/     # Product visuals
```

## Roadmap

- [ ] Slack / Teams notifications
- [ ] Jira & Linear integration
- [ ] Historical trend comparison
- [ ] AI-generated risk commentary
- [ ] CI/CD gate plugin (GitHub Actions, Jenkins)

## Who it's for

- QA Leads who want objective, defensible release decisions
- Engineering Managers who need clear risk visibility
- Teams that want to reduce last-minute release surprises

---

## About the Author

**Naz Tekinalp**  
QA Lead & Project Manager focused on AI-native quality engineering.
