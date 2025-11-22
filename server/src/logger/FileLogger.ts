import { ILogger } from './ILogger';
import fs from 'fs/promises';
import path from 'path';

export class FileLogger implements ILogger {
    private readonly logFilePath: string;
    private readonly logsDir: string;

    constructor() {
        this.logsDir = path.join(__dirname, '../logs');
        this.logFilePath = path.join(this.logsDir, 'app.log');
        this.ensureLogDirectory();
    }

    private async ensureLogDirectory(): Promise<void> {
        try {
            await fs.mkdir(this.logsDir, { recursive: true });
        } catch (err) {
            console.error('Failed to create logs directory:', err);
        }
    }

    private getTimestamp(): string {
        return new Date().toISOString();
    }

    private async writeToFile(message: string): Promise<void> {
        try {
            await fs.appendFile(this.logFilePath, message + '\n');
        } catch (err) {
            console.error('Failed to write to log file:', err);
        }
    }

    info(message: string): void {
        const log = `[INFO]: ${this.getTimestamp()} - ${message}`;
        this.writeToFile(log);
    }

    error(message: string): void {
        const log = `[ERROR]: ${this.getTimestamp()} - ${message}`;
        this.writeToFile(log);
    }

    success(message: string): void {
        const log = `[SUCCESS]: ${this.getTimestamp()} - ${message}`;
        this.writeToFile(log);
    }
}