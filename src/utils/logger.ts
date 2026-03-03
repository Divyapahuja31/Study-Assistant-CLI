import chalk from 'chalk';

export class Logger {
    static success(message: string): void {
        console.log(chalk.green(`✔ ${message}`));
    }

    static error(message: string): void {
        console.error(chalk.red(`✖ Error: ${message}`));
    }

    static info(message: string): void {
        console.log(chalk.cyan(`ℹ ${message}`));
    }

    static warn(message: string): void {
        console.warn(chalk.yellow(`⚠ ${message}`));
    }

    static header(message: string): void {
        console.log(chalk.cyan.bold(`\n=== ${message.toUpperCase()} ===\n`));
    }

    static highlight(message: string): void {
        console.log(chalk.yellow(message));
    }

    static task(id: number, title: string, completed: boolean): void {
        const status = completed ? chalk.green('[DONE]') : chalk.yellow('[TODO]');
        console.log(`${chalk.cyan(id + '.')} ${title} ${status}`);
    }
}
