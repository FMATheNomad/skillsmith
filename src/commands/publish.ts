import path from 'path';
import { readFile, writeFile, ensureDir, readJson } from '../utils/filesystem.js';
import { logTitle, logItem, logSuccess, logError, logWarning, logInfo, startSpinner, stopSpinner, logDivider } from '../utils/logger.js';
import { validateSkillProject } from '../engine/validator.js';

interface RegistryIndex {
  skills: RegistrySkill[];
}

interface RegistrySkill {
  name: string;
  version: string;
  description: string;
  author: string;
  frameworks: string[];
  repository: string;
}

export async function publishSkill(skillPath: string, options: { public?: boolean }): Promise<void> {
  const resolvedPath = path.resolve(skillPath);
  const metaPath = path.join(resolvedPath, 'skillsmith.json');

  logTitle(`Publishing ${path.basename(resolvedPath)}`);

  startSpinner('Validating skill...');
  try {
    const validation = await validateSkillProject(resolvedPath);

    if (!validation.valid) {
      stopSpinner(false, 'Validation failed');
      for (const e of validation.errors) {
        logError(e);
      }
      process.exit(1);
    }

    const meta = await readJson<RegistrySkill>(metaPath);
    stopSpinner(true, 'Validation passed');

    logSuccess(`Ready to publish: ${meta.name} v${meta.version}`);

    logDivider();
    logInfo('To publish this skill to GitHub:');
    console.log('');
    console.log('  1. Create a GitHub repository:');
    console.log(`     gh repo create ${meta.name} --public --source=${resolvedPath} --push`);
    console.log('');
    console.log('  2. Or manually:');
    console.log('     git init');
    console.log('     git add .');
    console.log(`     git commit -m "Initial release of ${meta.name} v${meta.version}"`);
    console.log(`     git remote add origin https://github.com/FMATheNomad/${meta.name}.git`);
    console.log('     git push -u origin main');
    console.log('');
    console.log('  3. Then register your skill:');
    console.log(`     https://github.com/skillsmith-skills/index#adding-a-skill`);
    console.log('');

    if (options.public !== false) {
      logInfo('This skill will be published as public.');
    }

    logDivider();
    logSuccess('Publish instructions generated.');
  } catch (err) {
    stopSpinner(false, 'Publish failed');
    logError((err as Error).message);
    process.exit(1);
  }
}
