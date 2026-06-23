#!/usr/bin/env node

import { Command } from 'commander';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

import { initSkill } from './commands/init.js';
import { testCommand } from './commands/test.js';
import { exportSkill } from './commands/export.js';
import { publishSkill } from './commands/publish.js';
import { listSkills } from './commands/list.js';

const program = new Command();

program
  .name('skillsmith')
  .description('Write, test, and share AI agent skills — like npm for agent capabilities')
  .version(pkg.version);

program
  .command('init')
  .description('Scaffold a new skill project')
  .argument('<skill-name>', 'Name of the skill')
  .option('--template <framework>', 'Framework template (claude, cursor, opencode)')
  .action(async (name, options) => {
    try {
      await initSkill(name, options);
    } catch (err) {
      logError(String(err));
      process.exit(1);
    }
  });

program
  .command('test')
  .description('Test a skill in local sandbox')
  .argument('<skill-path>', 'Path to skill directory')
  .option('--prompt <text>', 'Test with a specific prompt')
  .action(async (skillPath, options) => {
    try {
      await testCommand(skillPath, options);
    } catch (err) {
      logError(String(err));
      process.exit(1);
    }
  });

program
  .command('export')
  .description('Export skill to a specific framework format')
  .argument('<skill-path>', 'Path to skill directory')
  .option('--framework <name>', 'Target framework (claude, cursor, opencode)')
  .option('--all', 'Export to all supported frameworks')
  .action(async (skillPath, options) => {
    try {
      await exportSkill(skillPath, options);
    } catch (err) {
      logError(String(err));
      process.exit(1);
    }
  });

program
  .command('publish')
  .description('Publish skill to GitHub-based registry')
  .argument('<skill-path>', 'Path to skill directory')
  .option('--public', 'Publish as public (default)')
  .option('--private', 'Publish as private')
  .action(async (skillPath, options) => {
    try {
      await publishSkill(skillPath, options);
    } catch (err) {
      logError(String(err));
      process.exit(1);
    }
  });

program
  .command('list')
  .description('List installed or available skills')
  .option('--remote', 'List available skills from registry')
  .action(async (options) => {
    try {
      await listSkills(options);
    } catch (err) {
      logError(String(err));
      process.exit(1);
    }
  });

program.parse(process.argv);

function logError(msg: string): void {
  console.error(`\x1b[31m✖\x1b[0m ${msg}`);
}

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
