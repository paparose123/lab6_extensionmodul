import { ILogger } from './ILogger';

export class ConsoleLogger implements ILogger {
    private readonly colors = {
        reset: '\x1b[0m',
        cyan: '\x1b[36m',
        red: '\x1b[31m',
        green: '\x1b[32m'
    };

    private getTimestamp(): string {
        return new Date().toISOString();
    }

    info(message: string): void {
        console.log(`${this.colors.cyan}[INFO]: ${this.getTimestamp()} - ${message}${this.colors.reset}`);
    }

    error(message: string): void {
        console.log(`${this.colors.red}[ERROR]: ${this.getTimestamp()} - ${message}${this.colors.reset}`);
    }

    success(message: string): void {
        console.log(`${this.colors.green}[SUCCESS]: ${this.getTimestamp()} - ${message}${this.colors.reset}`);
    }
}