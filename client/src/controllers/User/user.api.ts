import http from '../../services/http.service'

export const login = async (credentials: any) => {
    const { data } = await http.post('/login', credentials)
    return data
}

export const logout = async () => {
    const { data } = await http.post('/logout')
    return data
}