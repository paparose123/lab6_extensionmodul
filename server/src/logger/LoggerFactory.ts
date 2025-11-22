import { LogMode } from './LogMode';
import { ILogger } from './ILogger';
import { ConsoleLogger } from './ConsoleLogger';
import { FileLogger } from './FileLogger';
import { BothLogger } from './BothLogger';

export const createLogger = (mode: LogMode): ILogger => {
    switch (mode) {
        case LogMode.Console:
            return new ConsoleLogger();
        case LogMode.File:
            return new FileLogger();
        case LogMode.Both:
            return new BothLogger();
        default:
            return new ConsoleLogger();
    }
};