import { ref } from 'vue'

export function useApi<T>(apiCallback: (...args: any[]) => Promise<T>) {
    const isLoading = ref(false)
    const result = ref<T | null>(null)

    const exec = async (...args: any[]) => {
        isLoading.value = true
        try {
            result.value = await apiCallback(...args)
            return result.value
        } finally {
            isLoading.value = false
        }
    }

    return { isLoading, result, exec }
}