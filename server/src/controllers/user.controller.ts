import { Request, Response } from 'express';
import { readFile, writeFile } from '../utils/fileUtils';
import logger from '../logger/logger';

export const login = async (req: Request, res: Response) => {
    try {
        const { login, password } = req.body;
        logger.info(`Login attempt for user: ${login}`);

        const user = await readFile('user.json');

        if (user.login === login && user.password === password) {
            user.isLoggedIn = true;
            await writeFile('user.json', user);
            logger.success(`User ${login} logged in successfully`);
            res.json({ success: true });
        } else {
            logger.error(`Failed login attempt for user: ${login}`);
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (err) {
        logger.error('Login error occurred');
        res.status(500).json({ message: 'Server error' });
    }
};

export const logout = async (req: Request, res: Response) => {
    try {
        logger.info('Logout attempt');
        const user = await readFile('user.json');
        user.isLoggedIn = false;
        await writeFile('user.json', user);
        logger.success('User logged out successfully');
        res.json({ success: true });
    } catch (err) {
        logger.error('Logout error occurred');
        res.status(500).json({ message: 'Server error' });
    }
};