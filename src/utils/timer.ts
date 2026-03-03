import ora, { Ora } from 'ora';
import { Logger } from './logger.js';
import chalk from 'chalk';

export class StudyTimer {
    private spinner: Ora;
    private intervalId: NodeJS.Timeout | null = null;
    private remainingSeconds: number = 0;

    constructor() {
        this.spinner = ora();
    }

    start(minutes: number): void {
        this.remainingSeconds = minutes * 60;
        Logger.header(`Pomodoro Timer: ${minutes} Minutes`);
        this.spinner.start(this.formatTime(this.remainingSeconds));

        this.intervalId = setInterval(() => {
            this.remainingSeconds--;
            if (this.remainingSeconds <= 0) {
                this.stop();
                Logger.success('Study session complete! Time for a short break. ☕');
            } else {
                this.spinner.text = chalk.cyan(`Remaining: ${this.formatTime(this.remainingSeconds)}`);
            }
        }, 1000);
    }

    private stop(): void {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.spinner.stop();
    }

    private formatTime(seconds: number): string {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
}
