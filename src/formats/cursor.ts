import yaml from 'js-yaml';
import { SkillDefinition, SkillFormat } from './base.js';

export const cursorFormat: SkillFormat = {
  name: 'cursor',
  extension: '.mdc',

  parse(content: string): SkillDefinition {
    const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!frontmatterMatch) {
      throw new Error('Invalid Cursor skill format: missing YAML frontmatter');
    }

    const frontmatter = yaml.load(frontmatterMatch[1]) as Record<string, unknown>;
    const body = frontmatterMatch[2].trim();

    return {
      name: (frontmatter.name as string) || 'unnamed',
      version: '0.1.0',
      description: (frontmatter.description as string) || '',
      author: '',
      frameworks: ['cursor'],
      instructions: body,
      behaviors: [],
      constraints: [],
      prompts: [],
    };
  },

  generate(skill: SkillDefinition): string {
    const frontmatter: Record<string, unknown> = {
      description: skill.description,
      globs: '*',
    };

    const yamlStr = yaml.dump(frontmatter, { lineWidth: 120 });
    return `---\n${yamlStr}---\n${skill.instructions}\n`;
  },
};
