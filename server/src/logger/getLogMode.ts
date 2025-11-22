import { LogMode } from './LogMode';

export const getLogMode = (): LogMode => {
    const args = process.argv;

    const logToArg = args.find(arg => arg.startsWith('--log-to='));

    if (!logToArg) {
        return LogMode.Console;
    }

    const value = logToArg.split('=')[1];

    if (value === LogMode.Console) {
        return LogMode.Console;
    } else if (value === LogMode.File) {
        return LogMode.File;
    } else if (value === LogMode.Both) {
        return LogMode.Both;
    }

    return LogMode.Console;
};