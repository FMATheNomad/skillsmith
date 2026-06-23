import path from 'path';
import os from 'os';
import fs from 'fs-extra';
import { SkillDefinition } from '../../src/formats/base.js';

describe('test command engine', () => {
  const testDir = path.join(os.tmpdir(), 'skillsmith-test-testcmd');

  beforeEach(async () => {
    await fs.ensureDir(testDir);
  });

  afterEach(async () => {
    await fs.remove(testDir);
  });

  test('validateSkillProject detects missing SKILL.md', async () => {
    const { validateSkillProject } = await import('../../src/engine/validator.js');
    const result = await validateSkillProject(testDir);
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('SKILL.md'))).toBe(true);
  });

  test('validateSkillProject detects missing skillsmith.json', async () => {
    const { validateSkillProject } = await import('../../src/engine/validator.js');
    await fs.writeFile(path.join(testDir, 'SKILL.md'), 'test content');
    const result = await validateSkillProject(testDir);
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('skillsmith.json'))).toBe(true);
  });

  test('simulateSkillExecution matches behaviors to prompts', async () => {
    const { simulateSkillExecution } = await import('../../src/engine/sandbox.js');

    const skill: SkillDefinition = {
      name: 'test',
      version: '0.1.0',
      description: 'A test skill',
      author: '',
      frameworks: ['opencode'],
      instructions: 'Test instructions',
      behaviors: ['Generate TypeScript code', 'Write unit tests'],
      constraints: [],
      prompts: [],
    };

    const result = simulateSkillExecution(skill, 'Please generate TypeScript code for this function');
    expect(result.matched).toBe(true);
    expect(result.expectedBehavior).toBe('Generate TypeScript code');
  });
});
