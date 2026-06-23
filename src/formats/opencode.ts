import matter from 'gray-matter';
import { SkillDefinition, SkillFormat } from './base.js';

export const opencodeFormat: SkillFormat = {
  name: 'opencode',
  extension: '.md',

  parse(content: string): SkillDefinition {
    const parsed = matter(content);
    const frontmatter = parsed.data as Record<string, unknown>;
    const body = parsed.content.trim();

    return {
      name: (frontmatter.name as string) || 'unnamed',
      version: (frontmatter.version as string) || '0.1.0',
      description: (frontmatter.description as string) || '',
      author: (frontmatter.author as string) || '',
      frameworks: ['opencode'],
      instructions: body,
      behaviors: [],
      constraints: [],
      prompts: [],
    };
  },

  generate(skill: SkillDefinition): string {
    const frontmatter: Record<string, unknown> = {
      name: skill.name,
      description: skill.description,
    };

    if (skill.author) frontmatter.author = skill.author;
    if (skill.version) frontmatter.version = skill.version;

    const matterResult = matter.stringify(skill.instructions, frontmatter);
    return matterResult;
  },
};
