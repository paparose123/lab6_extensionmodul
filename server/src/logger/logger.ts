import { getLogMode } from './getLogMode';
import { createLogger } from './LoggerFactory';
import { ILogger } from './ILogger';

const logMode = getLogMode();
const logger: ILogger = createLogger(logMode);

export default logger;