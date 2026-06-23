import path from 'path';
import os from 'os';
import fs from 'fs-extra';
import { fileExists, readFile } from '../../src/utils/filesystem.js';

describe('export command', () => {
  const testDir = path.join(os.tmpdir(), 'skillsmith-test-export');
  let skillPath: string;

  beforeEach(async () => {
    skillPath = path.join(testDir, 'export-me');
    await fs.ensureDir(skillPath);
    await fs.ensureDir(path.join(skillPath, 'prompts'));

    await fs.writeFile(path.join(skillPath, 'SKILL.md'), `---
name: export-me
version: 0.1.0
description: "A skill for export testing"
frameworks: [claude, cursor, opencode]
---

# Instruction
Be an expert TypeScript developer.

# Behaviors
- Write type-safe code
- Use generics

# Constraints
- No any types
`);

    await fs.writeFile(
      path.join(skillPath, 'skillsmith.json'),
      JSON.stringify({
        name: 'export-me',
        version: '0.1.0',
        description: 'A skill for export testing',
        frameworks: ['claude', 'cursor', 'opencode'],
      })
    );
  });

  afterEach(async () => {
    await fs.remove(testDir);
  });

  test('exports to claude format', async () => {
    const { exportSkill } = await import('../../src/commands/export.js');
    await exportSkill(skillPath, { framework: 'claude' });

    const claudePath = path.join(skillPath, '.claude', 'skills', 'export-me.md');
    expect(await fileExists(claudePath)).toBe(true);
    const content = await readFile(claudePath);
    expect(content).toContain('[Name]:');
    expect(content).toContain('[Description]:');
  });

  test('exports to cursor format', async () => {
    const { exportSkill } = await import('../../src/commands/export.js');
    await exportSkill(skillPath, { framework: 'cursor' });

    const cursorPath = path.join(skillPath, '.cursor', 'rules', 'export-me.mdc');
    expect(await fileExists(cursorPath)).toBe(true);
    const content = await readFile(cursorPath);
    expect(content).toContain('---');
  });

  test('exports to opencode format', async () => {
    const { exportSkill } = await import('../../src/commands/export.js');
    await exportSkill(skillPath, { framework: 'opencode' });

    const opencodePath = path.join(skillPath, '.opencode', 'skills', 'export-me.md');
    expect(await fileExists(opencodePath)).toBe(true);
    const content = await readFile(opencodePath);
    expect(content).toContain('---');
    expect(content).toContain('name: export-me');
  });

  test('exports to all frameworks with --all', async () => {
    const { exportSkill } = await import('../../src/commands/export.js');
    await exportSkill(skillPath, { all: true });

    expect(await fileExists(path.join(skillPath, '.claude', 'skills', 'export-me.md'))).toBe(true);
    expect(await fileExists(path.join(skillPath, '.cursor', 'rules', 'export-me.mdc'))).toBe(true);
    expect(await fileExists(path.join(skillPath, '.opencode', 'skills', 'export-me.md'))).toBe(true);
  });
});
