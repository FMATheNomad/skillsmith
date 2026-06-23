import { SkillDefinition, SUPPORTED_FRAMEWORKS } from '../formats/base.js';
import { readJson, fileExists, readFile } from '../utils/filesystem.js';
import path from 'path';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export async function validateSkillDefinition(skill: SkillDefinition): Promise<ValidationResult> {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!skill.name) errors.push('Skill name is required');
  if (!skill.version) errors.push('Skill version is required');
  if (!skill.description) warnings.push('Skill description is recommended');
  if (!skill.instructions) errors.push('Skill instructions cannot be empty');

  for (const fw of skill.frameworks) {
    if (!SUPPORTED_FRAMEWORKS.includes(fw as typeof SUPPORTED_FRAMEWORKS[number])) {
      warnings.push(`Unknown framework: ${fw}. Supported: ${SUPPORTED_FRAMEWORKS.join(', ')}`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

export interface SkillMetadata {
  name: string;
  version: string;
  description: string;
  author: string;
  license: string;
  frameworks: string[];
  keywords: string[];
}

export async function validateSkillProject(skillPath: string): Promise<ValidationResult> {
  const errors: string[] = [];
  const warnings: string[] = [];

  const metaPath = path.join(skillPath, 'skillsmith.json');
  const skillMdPath = path.join(skillPath, 'SKILL.md');

  const hasMeta = await fileExists(metaPath);
  const hasSkillMd = await fileExists(skillMdPath);

  if (!hasMeta) errors.push('skillsmith.json not found');
  if (!hasSkillMd) errors.push('SKILL.md not found');

  if (hasMeta) {
    try {
      const meta = await readJson<SkillMetadata>(metaPath);
      if (!meta.name) errors.push('skillsmith.json: name is required');
      if (!meta.version) errors.push('skillsmith.json: version is required');
      if (meta.frameworks && meta.frameworks.length > 0) {
        for (const fw of meta.frameworks) {
          if (!SUPPORTED_FRAMEWORKS.includes(fw as typeof SUPPORTED_FRAMEWORKS[number])) {
            warnings.push(`Unknown framework in metadata: ${fw}`);
          }
        }
      }
    } catch (e) {
      errors.push(`skillsmith.json: ${(e as Error).message}`);
    }
  }

  if (hasSkillMd) {
    const content = await readFile(skillMdPath);
    if (!content.trim()) errors.push('SKILL.md is empty');
  }

  const promptsDir = path.join(skillPath, 'prompts');
  const hasPrompts = await fileExists(promptsDir);
  if (!hasPrompts) warnings.push('prompts/ directory not found (recommended for testing)');

  return { valid: errors.length === 0, errors, warnings };
}
