import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import * as AuthorController from './controllers/author.controller';
import * as PostController from './controllers/post.controller';
import * as UserController from './controllers/user.controller';

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get('/authors', AuthorController.getAuthors);
app.post('/authors', AuthorController.createAuthor);
app.get('/authors/:id/posts', AuthorController.getAuthorPosts);

app.get('/posts', PostController.getPosts);
app.post('/posts', PostController.createPost);

app.post('/login', UserController.login);
app.post('/logout', UserController.logout);

export default app;