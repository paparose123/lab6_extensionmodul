import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Author {
    id: string
    name: string
    avatar: string
}

export type PostType = 'Games' | 'Sports' | 'Study'

export interface Post {
    id: string
    title: string
    body: string
    type: PostType
    authorId: string
}

export const useBlogStore = defineStore('blog', () => {
    const isLoggedIn = ref(localStorage.getItem('isLoggedIn') === 'true')

    const avatars = [
        '/avatars/avatar1.png',
        '/avatars/avatar2.png',
        '/avatars/avatar3.png',
        '/avatars/avatar4.png',
        '/avatars/avatar5.png',
        '/avatars/avatar6.png',
        '/avatars/avatar7.png'
    ]

    const postTypes = {
        Games: 'primary',
        Sports: 'secondary',
        Study: 'accent'
    } as const

    const setAuth = (value: boolean) => {
        isLoggedIn.value = value
        localStorage.setItem('isLoggedIn', String(value))
    }


    return { isLoggedIn, setAuth, avatars, postTypes }
})