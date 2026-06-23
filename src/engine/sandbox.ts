import { SkillDefinition } from '../formats/base.js';

export interface SimulationResult {
  prompt: string;
  expectedBehavior: string;
  matched: boolean;
}

export function simulateSkillExecution(
  skill: SkillDefinition,
  prompt: string
): SimulationResult {
  const promptLower = prompt.toLowerCase();
  let expectedBehavior = '';

  for (const behavior of skill.behaviors) {
    const behaviorLower = behavior.toLowerCase();
    const behaviorKeywords = behaviorLower.split(/\s+/);
    const matchCount = behaviorKeywords.filter(kw => promptLower.includes(kw)).length;
    if (matchCount > 0 && matchCount >= Math.ceil(behaviorKeywords.length / 2)) {
      expectedBehavior = behavior;
      break;
    }
  }

  if (!expectedBehavior && skill.behaviors.length > 0) {
    expectedBehavior = skill.behaviors[0];
  }

  const matched = expectedBehavior.length > 0;

  return {
    prompt,
    expectedBehavior,
    matched,
  };
}
