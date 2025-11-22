import app from './server';
import logger from './logger/logger';

const PORT = 3000;

app.listen(PORT, () => {
    logger.success(`Server is running on http://localhost:${PORT}`);
});