export interface SkillDefinition {
  name: string;
  version: string;
  description: string;
  author: string;
  frameworks: string[];
  instructions: string;
  behaviors: string[];
  constraints: string[];
  prompts: string[];
}

export interface SkillFormat {
  name: string;
  extension: string;
  parse(content: string): SkillDefinition;
  generate(skill: SkillDefinition): string;
}

export const SUPPORTED_FRAMEWORKS = ['claude', 'cursor', 'opencode'] as const;
export type Framework = typeof SUPPORTED_FRAMEWORKS[number];
