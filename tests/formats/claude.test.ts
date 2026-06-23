import { claudeFormat } from '../../src/formats/claude.js';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe('Claude Format', () => {
  const fixturePath = path.join(__dirname, '..', 'fixtures', 'sample-claude.md');
  const fixtureContent = readFileSync(fixturePath, 'utf-8');

  test('parse() extracts name and description correctly', () => {
    const result = claudeFormat.parse(fixtureContent);
    expect(result.name).toBe('sample-claude-skill');
    expect(result.description).toBe('A sample Claude Code skill for testing');
  });

  test('parse() extracts instructions correctly', () => {
    const result = claudeFormat.parse(fixtureContent);
    expect(result.instructions).toContain('summarizing technical documentation');
  });

  test('parse() extracts behaviors and constraints', () => {
    const result = claudeFormat.parse(fixtureContent);
    expect(result.behaviors.length).toBeGreaterThan(0);
    expect(result.constraints.length).toBeGreaterThan(0);
  });

  test('generate() produces valid Claude Code format', () => {
    const parsed = claudeFormat.parse(fixtureContent);
    const generated = claudeFormat.generate(parsed);
    expect(generated).toContain('[Name]:');
    expect(generated).toContain('[Description]:');
    expect(generated).toContain('Instructions for Claude Code:');
  });

  test('generate() and parse() are reversible', () => {
    const parsed = claudeFormat.parse(fixtureContent);
    const generated = claudeFormat.generate(parsed);
    const reparsed = claudeFormat.parse(generated);
    expect(reparsed.name).toBe(parsed.name);
    expect(reparsed.description).toBe(parsed.description);
    expect(reparsed.instructions).toContain('summarizing technical documentation');
  });
});
