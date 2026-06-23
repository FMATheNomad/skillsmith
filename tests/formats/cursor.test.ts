import { cursorFormat } from '../../src/formats/cursor.js';
import { SkillDefinition } from '../../src/formats/base.js';

describe('Cursor Format', () => {
  const fixtureContent = `---
description: A sample Cursor rule for testing
globs: "*.ts, *.tsx"
---
You are an expert TypeScript developer.
Always prefer type safety.
Use interfaces over types where possible.`;

  test('parse() extracts description correctly', () => {
    const result = cursorFormat.parse(fixtureContent);
    expect(result.description).toBe('A sample Cursor rule for testing');
    expect(result.frameworks).toContain('cursor');
  });

  test('parse() extracts body content correctly', () => {
    const result = cursorFormat.parse(fixtureContent);
    expect(result.instructions).toContain('expert TypeScript developer');
    expect(result.instructions).toContain('type safety');
  });

  test('generate() produces valid YAML frontmatter', () => {
    const skill: SkillDefinition = {
      name: 'test-skill',
      version: '0.1.0',
      description: 'Test description',
      author: '',
      frameworks: ['cursor'],
      instructions: 'Test instructions',
      behaviors: [],
      constraints: [],
      prompts: [],
    };

    const generated = cursorFormat.generate(skill);
    expect(generated).toContain('---');
    expect(generated).toContain('description: Test description');
    expect(generated).toContain('Test instructions');
  });

  test('generate() and parse() are reversible', () => {
    const skill: SkillDefinition = {
      name: 'cursor-test',
      version: '0.1.0',
      description: 'Reversibility test',
      author: '',
      frameworks: ['cursor'],
      instructions: 'Write clean code.',
      behaviors: [],
      constraints: [],
      prompts: [],
    };

    const generated = cursorFormat.generate(skill);
    const reparsed = cursorFormat.parse(generated);
    expect(reparsed.description).toBe(skill.description);
    expect(reparsed.instructions).toContain(skill.instructions);
  });
});
