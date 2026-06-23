import { readFile, readdir } from '../utils/filesystem.js';
import { validateSkillProject, validateSkillDefinition } from './validator.js';
import { simulateSkillExecution, SimulationResult } from './sandbox.js';
import { SkillDefinition } from '../formats/base.js';
import path from 'path';
import matter from 'gray-matter';

export interface TestReport {
  skillName: string;
  skillVersion: string;
  validation: { valid: boolean; errors: string[]; warnings: string[] };
  simulationResults: SimulationResult[];
  totalTests: number;
  passed: number;
  failed: number;
}

export async function testSkill(skillPath: string, customPrompt?: string): Promise<TestReport> {
  const validation = await validateSkillProject(skillPath);

  let skillDef: SkillDefinition = {
    name: 'unknown',
    version: '0.0.0',
    description: '',
    author: '',
    frameworks: [],
    instructions: '',
    behaviors: [],
    constraints: [],
    prompts: [],
  };

  if (validation.errors.length === 0) {
    const skillMdContent = await readFile(path.join(skillPath, 'SKILL.md'));
    const parsed = matter(skillMdContent);
    const frontmatter = parsed.data as Record<string, unknown>;
    const body = parsed.content.trim();

    const behaviors: string[] = [];
    const constraints: string[] = [];
    const lines = body.split('\n');
    let inBehaviors = false;
    let inConstraints = false;

    for (const line of lines) {
      const trimmed = line.trim();
      if (/^#\s*Behaviors/i.test(trimmed)) {
        inBehaviors = true;
        inConstraints = false;
        continue;
      }
      if (/^#\s*Constraints/i.test(trimmed)) {
        inConstraints = true;
        inBehaviors = false;
        continue;
      }
      if (/^#\s/.test(trimmed) && !inBehaviors && !inConstraints) continue;
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const item = trimmed.slice(2).trim();
        if (inBehaviors) behaviors.push(item);
        else if (inConstraints) constraints.push(item);
      }
    }

    skillDef = {
      name: (frontmatter.name as string) || 'unknown',
      version: (frontmatter.version as string) || '0.1.0',
      description: (frontmatter.description as string) || '',
      author: (frontmatter.author as string) || '',
      frameworks: (frontmatter.frameworks as string[]) || [],
      instructions: body,
      behaviors,
      constraints,
      prompts: [],
    };

    const defValidation = await validateSkillDefinition(skillDef);
    validation.errors.push(...defValidation.errors);
    validation.warnings.push(...defValidation.warnings);
    validation.valid = validation.errors.length === 0;
  }

  const simulationResults: SimulationResult[] = [];

  if (customPrompt) {
    simulationResults.push(simulateSkillExecution(skillDef, customPrompt));
  } else {
    const promptsDir = path.join(skillPath, 'prompts');
    const promptFiles = await readdir(promptsDir);
    const mdFiles = promptFiles.filter(f => f.endsWith('.md'));

    if (mdFiles.length > 0) {
      for (const file of mdFiles) {
        const content = await readFile(path.join(promptsDir, file));
        const sections = content.split('\n##');
        for (const section of sections) {
          if (section.includes('User:') || section.includes('Prompt:')) {
            const promptLine = section.split('\n').find(l => l.startsWith('User:') || l.startsWith('Prompt:'));
            if (promptLine) {
              const prompt = promptLine.replace(/^(User:|Prompt:)\s*/, '').trim();
              simulationResults.push(simulateSkillExecution(skillDef, prompt));
            }
          }
        }
      }
    }
  }

  const passed = simulationResults.filter(r => r.matched).length;
  const failed = simulationResults.filter(r => !r.matched).length;

  return {
    skillName: skillDef.name,
    skillVersion: skillDef.version,
    validation,
    simulationResults,
    totalTests: simulationResults.length,
    passed,
    failed,
  };
}
