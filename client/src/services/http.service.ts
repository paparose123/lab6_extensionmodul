import axios from 'axios'
import { useToast } from './toast.service'

const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

http.interceptors.response.use(
    (response) => {
        return response
    },
    (error) => {
        const { show } = useToast()

        const message = error.response?.data?.message || 'Server error. Try again.'

        show(message, 'error')

        return Promise.reject(error)
    }
)

export default http