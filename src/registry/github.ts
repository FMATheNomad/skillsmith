import { readFile, fileExists } from '../utils/filesystem.js';
import { getConfig } from '../utils/config.js';

interface RegistrySkill {
  name: string;
  version: string;
  description: string;
  author: string;
  frameworks: string[];
  repository: string;
  keywords?: string[];
}

interface RegistryIndex {
  updated: string;
  skills: RegistrySkill[];
}

export class GitHubRegistry {
  private baseUrl: string;

  constructor() {
    const config = getConfig();
    this.baseUrl = config.registryUrl || 'https://raw.githubusercontent.com/skillsmith-skills/index/main';
  }

  async fetchIndex(): Promise<RegistryIndex> {
    const url = `${this.baseUrl}/index.json`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Registry unreachable (HTTP ${response.status}). Check:\n  https://github.com/skillsmith-skills/index`);
    }
    return response.json() as Promise<RegistryIndex>;
  }

  async search(query: string): Promise<RegistrySkill[]> {
    const index = await this.fetchIndex();
    const q = query.toLowerCase();
    return index.skills.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      (s.keywords || []).some(k => k.toLowerCase().includes(q))
    );
  }

  async getSkill(name: string): Promise<RegistrySkill | null> {
    const index = await this.fetchIndex();
    return index.skills.find(s => s.name === name) || null;
  }
}
