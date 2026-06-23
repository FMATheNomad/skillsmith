import chalk from 'chalk';
import ora from 'ora';

let spinner: ReturnType<typeof ora> | null = null;

export function logInfo(msg: string): void {
  console.log(chalk.blue('ℹ'), msg);
}

export function logSuccess(msg: string): void {
  console.log(chalk.green('✔'), msg);
}

export function logWarning(msg: string): void {
  console.log(chalk.yellow('⚠'), msg);
}

export function logError(msg: string): void {
  console.log(chalk.red('✖'), msg);
}

export function logTitle(title: string): void {
  console.log('');
  console.log(chalk.bold.cyan(`skillsmith — ${title}`));
  console.log(chalk.dim('━').repeat(40));
}

export function logDivider(): void {
  console.log(chalk.dim('━').repeat(40));
}

export function logItem(label: string, status: 'ok' | 'fail' | 'skip'): void {
  const icon = status === 'ok' ? chalk.green('✓') : status === 'fail' ? chalk.red('✖') : chalk.yellow('−');
  console.log(`${icon} ${label}`);
}

export function startSpinner(text: string): void {
  spinner = ora({ text, color: 'cyan' }).start();
}

export function stopSpinner(success: boolean, text?: string): void {
  if (spinner) {
    if (success) {
      spinner.succeed(text || spinner.text);
    } else {
      spinner.fail(text || spinner.text);
    }
    spinner = null;
  }
}

export function failSpinner(text: string): void {
  if (spinner) {
    spinner.fail(text);
    spinner = null;
  }
}
