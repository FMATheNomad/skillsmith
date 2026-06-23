import path from 'path';
import { writeFile, ensureDir } from '../utils/filesystem.js';
import { logSuccess, logInfo, startSpinner, stopSpinner } from '../utils/logger.js';

export async function initSkill(skillName: string, options: { template?: string }): Promise<void> {
  const targetDir = path.resolve(skillName);
  const name = path.basename(targetDir);
  startSpinner(`Creating skill project: ${name}`);

  try {
    await ensureDir(targetDir);
    await ensureDir(path.join(targetDir, 'prompts'));

    const framework = options.template || 'opencode';

    const skillContent = `---
name: ${name}
version: 0.1.0
description: "What this skill does"
author: ""
frameworks: [${framework}]
---

# Instruction
[Natural language instructions for the AI agent]

# Behaviors
- [Specific behavior 1]
- [Specific behavior 2]

# Constraints
- [Constraint 1]
- [Constraint 2]

# Example Usage
User: [example prompt]
Agent: [expected behavior]
`;

    await writeFile(path.join(targetDir, 'SKILL.md'), skillContent);

    const metadata = {
      name: name,
      version: '0.1.0',
      description: 'What this skill does',
      author: '',
      license: 'MIT',
      frameworks: [framework],
      keywords: ['ai-agent', 'skill'],
      repository: {
        type: 'github',
        url: `https://github.com/FMATheNomad/${name}`,
      },
    };

    await writeFile(path.join(targetDir, 'skillsmith.json'), JSON.stringify(metadata, null, 2));

    const promptExample = `# Example Prompt for ${name}\n\n## Basic Usage\nUser: How do I use this skill?\n\n## Advanced Usage\nUser: Apply this skill to the current task\n`;
    await writeFile(path.join(targetDir, 'prompts', 'example.md'), promptExample);

    const promptTest = `# Test Cases\n\n## Test 1: Basic\nUser: Run the skill on this context\nExpected: Skill executes correctly\n\n## Test 2: Edge case\nUser: Handle empty input\nExpected: Skill returns graceful error\n`;
    await writeFile(path.join(targetDir, 'prompts', 'test-cases.md'), promptTest);

    const readmeContent = `# ${name}

## Description
What this skill does

## Installation
\`\`\`bash
skillsmith install ${name}
\`\`\`

## Usage
Describe how to use this skill.

## Frameworks
- ${framework}

## License
MIT
`;

    await writeFile(path.join(targetDir, 'README.md'), readmeContent);

    stopSpinner(true, `Skill project created: ${targetDir}`);

    logInfo('Run the following to test your skill:');
    console.log(`  skillsmith test ${targetDir}`);
    console.log(`  skillsmith export ${targetDir} --framework claude`);
    console.log(`  skillsmith export ${targetDir} --all`);
  } catch (err) {
    stopSpinner(false, 'Failed to create skill project');
    throw err;
  }
}
