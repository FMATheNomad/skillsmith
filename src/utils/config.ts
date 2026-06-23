import path from 'path';
import { getSkillsmithDir } from './filesystem.js';

export interface SkillsmithConfig {
  author?: string;
  license?: string;
  registryUrl?: string;
  defaultFramework?: string;
}

const defaultConfig: SkillsmithConfig = {
  author: '',
  license: 'MIT',
  registryUrl: 'https://raw.githubusercontent.com/skillsmith-skills/index/main',
  defaultFramework: 'opencode',
};

let cachedConfig: SkillsmithConfig | null = null;

export function getConfigPath(): string {
  return path.join(getSkillsmithDir(), 'config.json');
}

export function getInstalledSkillsPath(): string {
  return path.join(getSkillsmithDir(), 'skills');
}

export function getConfig(): SkillsmithConfig {
  if (cachedConfig) return cachedConfig;
  return defaultConfig;
}

export function setConfig(config: SkillsmithConfig): void {
  cachedConfig = config;
}

export function resetConfig(): void {
  cachedConfig = null;
}
