import http from '../../services/http.service'
import { type Post } from '../../stores/blog'

export const getPosts = async (): Promise<Post[]> => {
    const { data } = await http.get('/posts')
    return data
}

export const createPost = async (post: Omit<Post, 'id'>): Promise<Post> => {
    const { data } = await http.post('/posts', post)
    return data
}