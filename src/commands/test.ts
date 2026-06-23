import { testSkill } from '../engine/tester.js';
import { logTitle, logItem, logDivider, logSuccess, logError, logWarning, startSpinner, stopSpinner } from '../utils/logger.js';

export async function testCommand(skillPath: string, options: { prompt?: string }): Promise<void> {
  const resolvedPath = skillPath;

  logTitle(`Testing ${resolvedPath}`);

  startSpinner('Validating skill structure...');
  try {
    const report = await testSkill(resolvedPath, options.prompt);

    stopSpinner(true, 'Skill validation complete');

    logItem('SKILL.md format', report.validation.valid ? 'ok' : 'fail');
    logItem('skillsmith.json', report.validation.valid ? 'ok' : 'fail');

    if (report.validation.warnings.length > 0) {
      for (const w of report.validation.warnings) {
        logWarning(w);
      }
    }
    if (report.validation.errors.length > 0) {
      for (const e of report.validation.errors) {
        logError(e);
      }
    }

    const fwStatus = report.skillName !== 'unknown' ? 'ok' : 'skip';
    logItem(`Framework compatibility`, fwStatus);

    logDivider();

    if (report.simulationResults.length > 0) {
      for (const sim of report.simulationResults) {
        logItem(`Prompt simulation: ${sim.prompt.slice(0, 60)}...`, sim.matched ? 'ok' : 'fail');
      }
    } else {
      logWarning('No prompts to simulate. Add prompts/ directory with .md files.');
    }

    logDivider();

    if (report.validation.valid && report.failed === 0) {
      logSuccess('All checks passed.');
    } else {
      logError(`${report.validation.errors.length} error(s), ${report.validation.warnings.length} warning(s), ${report.failed} simulation(s) failed`);
    }
  } catch (err) {
    stopSpinner(false, 'Test failed');
    logError((err as Error).message);
    process.exit(1);
  }
}
