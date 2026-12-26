export interface ScoringConfig {
  coverageTarget: number;
  coveragePenaltyMultiplier: number;
  highRiskPenalty: number;
  mediumRiskPenalty: number;
  checklistBaseline: number;
  checklistWeight: number;
  performancePenalty: number;
  stabilityTarget: number;
  stabilityPenaltyMultiplier: number;
  goThreshold: number;
  conditionalThreshold: number;
}

export const defaultConfig: ScoringConfig = {
  coverageTarget: 80,
  coveragePenaltyMultiplier: 0.8,
  highRiskPenalty: 10,
  mediumRiskPenalty: 4,
  checklistBaseline: 80,
  checklistWeight: 0.25,
  performancePenalty: 8,
  stabilityTarget: 95,
  stabilityPenaltyMultiplier: 0.4,
  goThreshold: 90,
  conditionalThreshold: 75,
};
