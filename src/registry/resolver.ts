import { getConfig } from '../utils/config.js';
import { fileExists, readJson, ensureDir } from '../utils/filesystem.js';
import { GitHubRegistry } from './github.js';
import path from 'path';
import { getInstalledSkillsPath } from '../utils/config.js';

export async function resolve(name: string): Promise<string | null> {
  const localPath = path.join(getInstalledSkillsPath(), name);
  if (await fileExists(localPath)) {
    return localPath;
  }

  const registry = new GitHubRegistry();
  const skill = await registry.getSkill(name);
  if (skill) {
    return skill.repository || null;
  }

  return null;
}
