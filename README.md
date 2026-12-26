# Release Light

> Clear signal. Less noise. Defensible release decisions.

![Release Light](https://img.shields.io/badge/status-production--ready-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![AI](https://img.shields.io/badge/AI-assisted-blueviolet)
![TypeScript](https://img.shields.io/badge/language-TypeScript-blue)

**Release Light** is a practical release readiness engine built for QA Leads and Engineering Managers who need objective, evidence-based Go / Conditional Go / No-Go decisions instead of gut feeling.

It combines quality signals, risk data, and weighted checklists into a single transparent score and recommendation — with automatic blockers for critical issues.

---

## Screenshots

![Professional GO Dashboard](screenshots/dashboard-go-professional.jpg)

![Metrics Dashboard](screenshots/dashboard-metrics-professional.jpg)

---

## Why it matters

Most release decisions still rely on incomplete information, scattered reports, or last-minute discussions. Release Light gives teams a single, explainable signal so they can ship with confidence and defend the decision later.

Built from real release ownership experience as a QA Lead & Project Manager.

## Key Capabilities

- **Explainable readiness score** (0–100) with clear thresholds
- Hard blockers for critical bugs (automatic NO-GO)
- Weighted signals: coverage, risks, checklist completeness, performance, test stability
- Instant visual status (GO / Conditional / No-Go)
- Exportable evidence summary
- Pure TypeScript decision engine (testable, auditable, no black box)

## How it works

1. Feed current quality and risk signals
2. Engine applies the scoring model and hard rules
3. Critical issues force NO-GO regardless of score
4. You get a recommendation + supporting evidence

Detailed analysis: [`docs/decision-mechanism.md`](docs/decision-mechanism.md)

## Quick Start

**Interactive demo** (no install):
```bash
open index.html
```
Switch between Healthy (GO), Conditional, and Critical Bugs (NO-GO) scenarios. The score and evidence update live.

**Run the TypeScript engine:**
```bash
npm install
npx ts-node src/index.ts
```

## Scoring Model (summary)

| Signal              | Impact                  |
|---------------------|-------------------------|
| Critical bugs       | Automatic NO-GO         |
| Coverage < 80%      | Heavy penalty           |
| Open high risks     | -10 each                |
| Checklist score     | Bonus / penalty         |
| Performance / stability | Smaller adjustments  |

**Thresholds**
- ≥ 90 → **GO**
- 75–89 → **CONDITIONAL GO**
- < 75 → **NO-GO**

Full details in `docs/scoring.md`.

## Examples

Healthy release (coverage 92%, clean risks, strong checklist) → **GO** (score 92).

Open critical bugs → **NO-GO** (score forced to 0).

Borderline coverage + open high risk → **CONDITIONAL GO** with explicit residual risks.

## Who it's for

- QA Leads who own release quality and need defensible decisions
- Engineering Managers who want less last-minute surprise
- Teams moving from "hope-based" to evidence-based releases

## Roadmap

- Slack / Teams notifications
- Jira & Linear integration
- Historical trend comparison
- AI-generated risk commentary
- CI/CD gate plugin

---

**Naz Tekinalp**  
QA Lead & Project Manager — AI-native quality engineering, release ownership, and practical process design.
