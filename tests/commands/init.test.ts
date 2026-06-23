import { initSkill } from '../../src/commands/init.js';
import { fileExists, readFile, readJson } from '../../src/utils/filesystem.js';
import path from 'path';
import os from 'os';
import fs from 'fs-extra';

describe('init command', () => {
  const testDir = path.join(os.tmpdir(), 'skillsmith-test-init');

  beforeEach(async () => {
    await fs.remove(testDir);
  });

  afterEach(async () => {
    await fs.remove(testDir);
  });

  test('creates basic skill project structure', async () => {
    const skillName = 'test-skill';
    const skillPath = path.join(testDir, skillName);

    await initSkill(skillPath, {});

    expect(await fileExists(path.join(skillPath, 'SKILL.md'))).toBe(true);
    expect(await fileExists(path.join(skillPath, 'skillsmith.json'))).toBe(true);
    expect(await fileExists(path.join(skillPath, 'prompts', 'example.md'))).toBe(true);
    expect(await fileExists(path.join(skillPath, 'prompts', 'test-cases.md'))).toBe(true);
    expect(await fileExists(path.join(skillPath, 'README.md'))).toBe(true);
  });

  test('creates valid skillsmith.json metadata', async () => {
    const skillName = 'meta-test';
    const skillPath = path.join(testDir, skillName);

    await initSkill(skillPath, {});

    const meta = await readJson<{ name: string; version: string }>(
      path.join(skillPath, 'skillsmith.json')
    );
    expect(meta.name).toBe(skillName);
    expect(meta.version).toBe('0.1.0');
  });

  test('creates SKILL.md with correct skill name', async () => {
    const skillName = 'named-skill';
    const skillPath = path.join(testDir, skillName);

    await initSkill(skillPath, {});

    const content = await readFile(path.join(skillPath, 'SKILL.md'));
    expect(content).toContain(`name: ${skillName}`);
  });
});
