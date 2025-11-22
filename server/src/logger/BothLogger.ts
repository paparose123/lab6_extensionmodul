import { ILogger } from './ILogger';
import { ConsoleLogger } from './ConsoleLogger';
import { FileLogger } from './FileLogger';

export class BothLogger implements ILogger {
    private consoleLogger: ConsoleLogger;
    private fileLogger: FileLogger;

    constructor() {
        this.consoleLogger = new ConsoleLogger();
        this.fileLogger = new FileLogger();
    }

    info(message: string): void {
        this.consoleLogger.info(message);
        this.fileLogger.info(message);
    }

    error(message: string): void {
        this.consoleLogger.error(message);
        this.fileLogger.error(message);
    }

    success(message: string): void {
        this.consoleLogger.success(message);
        this.fileLogger.success(message);
    }
}