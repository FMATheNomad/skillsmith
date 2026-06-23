import { SkillDefinition, SkillFormat } from './base.js';

function extractName(content: string): string {
  const match = content.match(/\[Name\]:\s*(.+)/);
  return match ? match[1].trim() : 'unnamed';
}

function extractDescription(content: string): string {
  const match = content.match(/\[Description\]:\s*(.+)/);
  return match ? match[1].trim() : '';
}

function extractBody(content: string): string {
  const lines = content.split('\n');
  let inMetadata = true;
  const bodyLines: string[] = [];

  for (const line of lines) {
    if (inMetadata && (line.startsWith('#') || line.startsWith('[') || line.trim() === '')) {
      if (line.startsWith('#') && !line.startsWith('#')) {
        inMetadata = false;
      }
      if (line.startsWith('#') && !line.match(/^#\s*Behaviors|#\s*Constraints|#\s*Example/)) {
        inMetadata = false;
      }
      continue;
    }
    inMetadata = false;

    if (!line.match(/^\[(Name|Description)\]:/)) {
      bodyLines.push(line);
    }
  }

  return bodyLines.join('\n').trim();
}

function extractListItems(content: string, heading: string): string[] {
  const regex = new RegExp(`#\\s*${heading}\\s*\\n([\\s\\S]*?)(?=\\n#\\s|$)`, 'i');
  const match = content.match(regex);
  if (!match) return [];
  const section = match[1].trim();
  const items: string[] = [];
  for (const line of section.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      items.push(trimmed.slice(2).trim());
    }
  }
  return items;
}

function removeTitleLine(content: string): string {
  return content.replace(/^#\s+.+\n/, '').trim();
}

export const claudeFormat: SkillFormat = {
  name: 'claude',
  extension: '.md',

  parse(content: string): SkillDefinition {
    const name = extractName(content);
    const description = extractDescription(content);
    const body = removeTitleLine(content);
    const behaviors = extractListItems(body, 'Behaviors');
    const constraints = extractListItems(body, 'Constraints');

    const instructions = body
      .replace(/\[Name\]:\s*.+\n?/g, '')
      .replace(/\[Description\]:\s*.+\n?/g, '')
      .replace(/#\s*Behaviors[\s\S]*?(?=\n#|$)/g, '')
      .replace(/#\s*Constraints[\s\S]*?(?=\n#|$)/g, '')
      .replace(/#\s*Example\s*Usage[\s\S]*?(?=\n#|$)/g, '')
      .trim();

    return {
      name,
      version: '0.1.0',
      description,
      author: '',
      frameworks: ['claude'],
      instructions: instructions || body,
      behaviors,
      constraints,
      prompts: [],
    };
  },

  generate(skill: SkillDefinition): string {
    let output = `# ${skill.name}\n\n`;
    output += `[Name]: ${skill.name}\n`;
    output += `[Description]: ${skill.description}\n\n`;
    output += `Instructions for Claude Code:\n${skill.instructions}\n\n`;
    return output;
  },
};
