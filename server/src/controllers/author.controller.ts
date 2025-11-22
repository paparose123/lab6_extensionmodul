import { Request, Response } from 'express';
import { readFile, writeFile } from '../utils/fileUtils';
import logger from '../logger/logger';

export const getAuthors = async (req: Request, res: Response) => {
    try {
        logger.info('Fetching all authors');
        const authors = await readFile('authors.json');
        logger.success('Authors fetched successfully');
        res.json(authors);
    } catch (err) {
        logger.error('Failed to fetch authors');
        res.status(500).json({ message: 'Server error' });
    }
};

export const createAuthor = async (req: Request, res: Response) => {
    try {
        const authors = await readFile('authors.json');
        const { name, avatar } = req.body;

        logger.info(`Attempting to create author: ${name}`);

        if (authors.find((a: any) => a.name === name)) {
            logger.error(`Author with name ${name} already exists`);
            res.status(400).json({ message: 'Author with that name is already exist' });
            return;
        }

        const newAuthor = { id: Date.now().toString(), name, avatar };
        authors.push(newAuthor);
        await writeFile('authors.json', authors);
        logger.success(`Author ${name} created successfully with id: ${newAuthor.id}`);
        res.json(newAuthor);
    } catch (err) {
        logger.error('Failed to create author');
        res.status(500).json({ message: 'Server error' });
    }
};

export const getAuthorPosts = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        logger.info(`Fetching posts for author id: ${id}`);

        const authors = await readFile('authors.json');

        if (!authors.find((a: any) => a.id === id)) {
            logger.error(`Author with id ${id} not found`);
            res.status(404).json({ message: 'Author not found' });
            return;
        }

        const posts = await readFile('posts.json');
        const authorPosts = posts.filter((p: any) => p.authorId === id);
        logger.success(`Found ${authorPosts.length} posts for author id: ${id}`);
        res.json(authorPosts);
    } catch (err) {
        logger.error('Failed to fetch author posts');
        res.status(500).json({ message: 'Server error' });
    }
};