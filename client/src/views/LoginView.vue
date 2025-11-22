<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBlogStore } from '../stores/blog'
import { login } from '../controllers/User/user.api'
import { useApi } from '../composables/useApi'
import { useToast } from '../services/toast.service'

const username = ref('')
const password = ref('')
const store = useBlogStore()
const router = useRouter()
const toast = useToast()

// Використовуємо композабл для керування станом завантаження
const { exec: handleLoginApi, isLoading } = useApi(login)

const handleLogin = async () => {
  const res = await handleLoginApi({ login: username.value, password: password.value })

  if (res && res.success) {
    store.setAuth(true)
    toast.show('Logged in successfully!')
    router.push('/')
  }
}
</script>

<template>
  <div class="max-w-md mx-auto card bg-base-200 p-6 mt-10 shadow-xl">
    <h2 class="text-2xl font-bold mb-4 text-center">Admin Login</h2>
    <div class="form-control">
      <label class="label">
        <span class="label-text">Username (admin)</span>
      </label>
      <input v-model="username" placeholder="admin" class="input input-bordered w-full mb-2" />
    </div>
    <div class="form-control">
      <label class="label">
        <span class="label-text">Password (123)</span>
      </label>
      <input v-model="password" type="password" placeholder="123" class="input input-bordered w-full mb-4" />
    </div>
    <button @click="handleLogin" class="btn btn-primary w-full" :disabled="isLoading">
      <span v-if="isLoading" class="loading loading-spinner"></span>
      <span v-else>Login</span>
    </button>
  </div>
</template>