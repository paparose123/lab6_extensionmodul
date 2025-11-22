import http from '../../services/http.service'
import { type Author } from '../../stores/blog'

export const getAuthors = async (): Promise<Author[]> => {
    const { data } = await http.get('/authors')
    return data
}

export const createAuthor = async (author: Omit<Author, 'id'>): Promise<Author> => {
    const { data } = await http.post('/authors', author)
    return data
}

export const getAuthorPosts = async (id: string) => {
    const { data } = await http.get(`/authors/${id}/posts`)
    return data
}