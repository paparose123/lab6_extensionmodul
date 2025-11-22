import { reactive } from 'vue'

interface Toast {
    id: number
    message: string
    type: 'error' | 'success'
}

export const toastState = reactive({
    toasts: [] as Toast[]
})

export const useToast = () => {
    const show = (message: string, type: 'error' | 'success' = 'success') => {
        const id = Date.now()
        toastState.toasts.push({ id, message, type })
        setTimeout(() => {
            const index = toastState.toasts.findIndex(t => t.id === id)
            if (index !== -1) toastState.toasts.splice(index, 1)
        }, 3000)
    }
    return { show, toasts: toastState.toasts }
}