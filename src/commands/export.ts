import path from 'path';
import { readFile, readJson, writeFile, ensureDir } from '../utils/filesystem.js';
import { logSuccess, logError, startSpinner, stopSpinner } from '../utils/logger.js';
import { claudeFormat } from '../formats/claude.js';
import { cursorFormat } from '../formats/cursor.js';
import { opencodeFormat } from '../formats/opencode.js';
import { SkillDefinition } from '../formats/base.js';
import matter from 'gray-matter';

function parseCanonicalSkill(content: string): SkillDefinition {
  const parsed = matter(content);
  const fm = parsed.data as Record<string, unknown>;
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

  const promptsMatch = body.match(/User:\s*(.+)/g);
  const prompts = promptsMatch ? promptsMatch.map(p => p.replace(/^User:\s*/, '').trim()) : [];

  return {
    name: (fm.name as string) || 'unnamed',
    version: (fm.version as string) || '0.1.0',
    description: (fm.description as string) || '',
    author: (fm.author as string) || '',
    frameworks: (fm.frameworks as string[]) || [],
    instructions: body,
    behaviors,
    constraints,
    prompts,
  };
}

export async function exportSkill(
  skillPath: string,
  options: { framework?: string; all?: boolean }
): Promise<void> {
  const resolvedPath = path.resolve(skillPath);
  const skillMdPath = path.join(resolvedPath, 'SKILL.md');
  const metaPath = path.join(resolvedPath, 'skillsmith.json');

  startSpinner('Reading skill definition...');
  try {
    const skillContent = await readFile(skillMdPath);
    const skillDef = parseCanonicalSkill(skillContent);

    let frameworksToExport: string[];
    if (options.all) {
      frameworksToExport = ['claude', 'cursor', 'opencode'];
    } else if (options.framework) {
      frameworksToExport = [options.framework];
    } else {
      try {
        const meta = await readJson<{ frameworks: string[] }>(metaPath);
        frameworksToExport = meta.frameworks || ['opencode'];
      } catch {
        frameworksToExport = ['opencode'];
      }
    }

    stopSpinner(true, `Exporting to ${frameworksToExport.length} framework(s)`);

    for (const fw of frameworksToExport) {
      startSpinner(`Exporting to ${fw}...`);
      try {
        switch (fw) {
          case 'claude': {
            const output = claudeFormat.generate(skillDef);
            const outDir = path.join(resolvedPath, '.claude', 'skills');
            await ensureDir(outDir);
            const outPath = path.join(outDir, `${skillDef.name}.md`);
            await writeFile(outPath, output);
            stopSpinner(true, `Claude Code skill: ${outPath}`);
            break;
          }
          case 'cursor': {
            const output = cursorFormat.generate(skillDef);
            const outDir = path.join(resolvedPath, '.cursor', 'rules');
            await ensureDir(outDir);
            const outPath = path.join(outDir, `${skillDef.name}.mdc`);
            await writeFile(outPath, output);
            stopSpinner(true, `Cursor rule: ${outPath}`);
            break;
          }
          case 'opencode': {
            const output = opencodeFormat.generate(skillDef);
            const outDir = path.join(resolvedPath, '.opencode', 'skills');
            await ensureDir(outDir);
            const outPath = path.join(outDir, `${skillDef.name}.md`);
            await writeFile(outPath, output);
            stopSpinner(true, `OpenCode skill: ${outPath}`);
            break;
          }
          default:
            stopSpinner(false, `Unknown framework: ${fw}`);
        }
      } catch (err) {
        stopSpinner(false, `Failed to export to ${fw}: ${(err as Error).message}`);
      }
    }

    logSuccess('Export complete.');
  } catch (err) {
    stopSpinner(false, 'Export failed');
    logError((err as Error).message);
    process.exit(1);
  }
}
