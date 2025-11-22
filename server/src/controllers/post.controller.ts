import { Request, Response } from 'express';
import { readFile, writeFile } from '../utils/fileUtils';
import logger from '../logger/logger';

export const getPosts = async (req: Request, res: Response) => {
    try {
        logger.info('Fetching all posts');
        const posts = await readFile('posts.json');
        logger.success(`Fetched ${posts.length} posts successfully`);
        res.json(posts);
    } catch (err) {
        logger.error('Failed to fetch posts');
        res.status(500).json({ message: 'Server error' });
    }
};

export const createPost = async (req: Request, res: Response) => {
    try {
        logger.info(`Attempting to create post: ${req.body.title}`);
        const posts = await readFile('posts.json');
        const newPost = { ...req.body, id: Date.now().toString() };
        posts.push(newPost);
        await writeFile('posts.json', posts);
        logger.success(`Post "${newPost.title}" created successfully with id: ${newPost.id}`);
        res.json(newPost);
    } catch (err) {
        logger.error('Failed to create post');
        res.status(500).json({ message: 'Server error' });
    }
};