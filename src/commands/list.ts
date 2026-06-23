import path from 'path';
import { readdir, fileExists, readJson } from '../utils/filesystem.js';
import { logTitle, logItem, logDivider, logInfo, logWarning, startSpinner, stopSpinner } from '../utils/logger.js';
import { getInstalledSkillsPath } from '../utils/config.js';

interface SkillEntry {
  name: string;
  version: string;
  description: string;
  author: string;
  frameworks: string[];
}

async function listLocalSkills(): Promise<SkillEntry[]> {
  const skillsDir = getInstalledSkillsPath();
  const exists = await fileExists(skillsDir);
  if (!exists) return [];

  const entries = await readdir(skillsDir);
  const skills: SkillEntry[] = [];

  for (const entry of entries) {
    const metaPath = path.join(skillsDir, entry, 'skillsmith.json');
    try {
      const meta = await readJson<SkillEntry>(metaPath);
      skills.push(meta);
    } catch {
      continue;
    }
  }

  return skills;
}

async function listRemoteSkills(): Promise<SkillEntry[]> {
  const registryUrl = 'https://raw.githubusercontent.com/skillsmith-skills/index/main/index.json';
  try {
    const response = await fetch(registryUrl);
    if (!response.ok) throw new Error('Registry not reachable');
    const data = await response.json() as { skills: SkillEntry[] };
    return data.skills || [];
  } catch {
    throw new Error('Could not fetch remote registry. Check your internet connection.');
  }
}

export async function listSkills(options: { remote?: boolean }): Promise<void> {
  logTitle(options.remote ? 'Remote Skills (Registry)' : 'Installed Skills');

  startSpinner(options.remote ? 'Fetching registry...' : 'Scanning local skills...');

  try {
    let skills: SkillEntry[];

    if (options.remote) {
      skills = await listRemoteSkills();
    } else {
      skills = await listLocalSkills();
    }

    stopSpinner(true, `Found ${skills.length} skill(s)`);

    if (skills.length === 0) {
      logInfo(options.remote
        ? 'No skills in registry yet. Be the first to publish!'
        : 'No skills installed. Run `skillsmith init <name>` or `skillsmith publish <path>`.');
      return;
    }

    logDivider();

    for (const skill of skills) {
      const fwStr = skill.frameworks ? skill.frameworks.join(', ') : '—';
      console.log(`  ${skill.name} ${skill.version}`);
      console.log(`  ${skill.description}`);
      console.log(`  Frameworks: ${fwStr}`);
      console.log('');
    }

    logDivider();
    logInfo(options.remote
      ? `Registry: https://github.com/skillsmith-skills/index`
      : `Local: ${getInstalledSkillsPath()}`);
  } catch (err) {
    stopSpinner(false, 'Failed to list skills');
    logWarning((err as Error).message);
  }
}
