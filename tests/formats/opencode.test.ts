import { opencodeFormat } from '../../src/formats/opencode.js';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SkillDefinition } from '../../src/formats/base.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe('OpenCode Format', () => {
  const fixturePath = path.join(__dirname, '..', 'fixtures', 'sample-opencode.md');
  const fixtureContent = readFileSync(fixturePath, 'utf-8');

  test('parse() extracts name and description correctly', () => {
    const result = opencodeFormat.parse(fixtureContent);
    expect(result.name).toBe('sample-opencode-skill');
    expect(result.description).toBe('A sample OpenCode skill for testing');
  });

  test('parse() extracts body content', () => {
    const result = opencodeFormat.parse(fixtureContent);
    expect(result.instructions).toContain('expert at writing unit tests');
  });

  test('parse() honors author field from frontmatter', () => {
    const content = `---
name: test
description: test
author: TestAuthor
---
Body content`;
    const result = opencodeFormat.parse(content);
    expect(result.author).toBe('TestAuthor');
  });

  test('generate() produces valid frontmatter', () => {
    const skill: SkillDefinition = {
      name: 'test-skill',
      version: '0.1.0',
      description: 'Test description',
      author: 'TestAuthor',
      frameworks: ['opencode'],
      instructions: 'Be helpful.',
      behaviors: [],
      constraints: [],
      prompts: [],
    };

    const generated = opencodeFormat.generate(skill);
    expect(generated).toContain('---');
    expect(generated).toContain('name: test-skill');
    expect(generated).toContain('description: Test description');
    expect(generated).toContain('Be helpful.');
  });

  test('generate() and parse() are reversible', () => {
    const skill: SkillDefinition = {
      name: 'reversible-skill',
      version: '0.2.0',
      description: 'Reversibility check',
      author: 'Author',
      frameworks: ['opencode'],
      instructions: 'Do the thing.',
      behaviors: [],
      constraints: [],
      prompts: [],
    };

    const generated = opencodeFormat.generate(skill);
    const reparsed = opencodeFormat.parse(generated);
    expect(reparsed.name).toBe(skill.name);
    expect(reparsed.description).toBe(skill.description);
    expect(reparsed.author).toBe(skill.author);
    expect(reparsed.instructions).toContain(skill.instructions);
  });
});
