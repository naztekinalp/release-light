# Release Light

<p align="center">
  <img src="https://github.com/naztekinalp/release-light/actions/workflows/ci.yml/badge.svg" alt="CI">
  <img src="https://img.shields.io/badge/status-working-brightgreen" alt="Status">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="License">
  <img src="https://img.shields.io/badge/TypeScript-blue" alt="TypeScript">
</p>

<p align="center">
  <strong>Clear signal. Less noise. Defensible release decisions.</strong>
</p>

---

Release Light is a release readiness engine that turns quality signals, risk data, and checklists into a single, transparent Go / Conditional Go / No-Go recommendation.

It is built for QA Leads and Engineering Managers who need objective, evidence-based release decisions instead of gut feeling or last-minute discussions.

![Concept Dashboard](screenshots/dashboard-go-professional.jpg)

*Concept design — not a live production screenshot.*

## Why I Built This

I kept seeing the same pattern: teams had coverage reports, bug lists, and risk registers, but the actual release decision still happened in a last-minute meeting. When something went wrong later, it was hard to reconstruct why the release had been approved.

I wanted a small, explicit model that forces the critical blockers to surface and makes the rest of the score explainable. The interactive demo and TypeScript engine are the result of that. It is deliberately simple so it can be read, tested, and argued with.

## Key Capabilities

- Explainable readiness score (0–100)
- Hard blockers for critical bugs (automatic NO-GO)
- Configurable scoring model (weights and thresholds per team)
- Weighted signals: coverage, open risks, checklist completeness, performance, test stability
- Instant visual status with supporting evidence
- Pure TypeScript decision engine (deterministic, testable, auditable)

## How It Works

1. Provide current quality and risk signals
2. The engine applies hard rules and the scoring model (default or custom)
3. Critical issues force an immediate NO-GO
4. You receive a recommendation plus the evidence that produced it

Detailed analysis: [docs/decision-mechanism.md](docs/decision-mechanism.md)

## Quick Start

### Interactive Demo

```bash
open index.html
```

No installation required. Switch between Healthy, Conditional, and Critical Bugs scenarios. Score and evidence update live.

### Run the Engine

```bash
npm install
npx ts-node src/index.ts
```

### Tests

```bash
npm test
```

### Custom Scoring (optional)

Pass a team-specific config instead of the default:

```ts
import { evaluateRelease } from './src/engine';
import teamConfig from './examples/team-config.json';

const result = evaluateRelease(input, teamConfig);
```

See `examples/team-config.json` for a stricter example.

## Scoring Model

Default thresholds and weights can be overridden per team.

| Signal | Default Impact |
|--------|----------------|
| Critical bugs | Automatic NO-GO |
| Coverage < 80% | Heavy penalty |
| Open high risks | −10 each |
| Checklist score | Bonus / penalty relative to 80% |
| Performance / stability | Smaller adjustments |

**Default Thresholds**

- ≥ 90 → **GO**
- 75–89 → **CONDITIONAL GO**
- < 75 → **NO-GO**

Full model: [docs/scoring.md](docs/scoring.md)

## Examples

| Scenario | Result |
|----------|--------|
| Coverage 92%, no high risks, strong checklist | **GO** (score ~92) |
| Any critical bugs open | **NO-GO** (score 0) |
| Coverage 76% + 1 high risk | **CONDITIONAL GO** |

## Who It Is For

- QA Leads who own release quality and need defensible decisions
- Engineering Managers who want fewer last-minute surprises
- Teams moving from hope-based to evidence-based releases

## Project Structure

```
src/           Decision engine, config, and supporting modules
index.html     Interactive demo
docs/          Scoring model and decision analysis
examples/      Sample inputs, scenarios, and team configs
screenshots/   Concept visuals
```

## Roadmap

- Slack / Teams notifications
- Jira and Linear integration
- Historical trend comparison
- AI-generated risk commentary
- CI/CD gate plugin

## License

MIT

---

**Naz Tekinalp**  
QA Lead & Project Manager — quality engineering and release ownership.
