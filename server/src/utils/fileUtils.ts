import fs from 'fs/promises';
import path from 'path';

export const readFile = async (fileName: string) => {
    const filePath = path.join(__dirname, '../db', fileName);
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
};

export const writeFile = async (fileName: string, data: any) => {
    const filePath = path.join(__dirname, '../db', fileName);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
};