import { ReleaseResult } from './types';

export function toMarkdown(result: ReleaseResult): string {
  return `# Release Decision\n\n**${result.decision}** (score: ${result.score})\n\n${result.reason}\n`;
}

export function toJson(result: ReleaseResult): string {
  return JSON.stringify(result, null, 2);
}
