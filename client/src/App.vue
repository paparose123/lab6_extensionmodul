<script setup lang="ts">
import { RouterView, RouterLink, useRouter } from 'vue-router'
import { useBlogStore } from './stores/blog'
import { logout } from './controllers/User/user.api'
import { useApi } from './composables/useApi'
import { toastState } from './services/toast.service'

const store = useBlogStore()
const router = useRouter()

const { exec: handleLogoutApi } = useApi(logout)

const handleLogout = async () => {
  await handleLogoutApi()
  store.setAuth(false)
  router.push('/login')
}
</script>

<template>
  <div data-theme="cyberpunk" class="min-h-screen">
    <header class="navbar bg-base-100 shadow-md">
      <div class="flex-1">
        <RouterLink to="/" class="btn btn-ghost text-xl">MicroBlog</RouterLink>
      </div>

      <div class="flex-none gap-2">
        <template v-if="store.isLoggedIn">
          <RouterLink to="/admin/create-author" class="btn btn-sm btn-primary">Add Author</RouterLink>
          <RouterLink to="/admin/create-post" class="btn btn-sm btn-secondary">Add Post</RouterLink>
            <button @click="handleLogout" class="btn btn-sm btn-ghost">Logout</button>
        </template>
        <RouterLink v-else to="/login" class="btn btn-sm btn-accent">Login</RouterLink>
      </div>
    </header>

    <main class="container mx-auto p-4">
      <RouterView />
    </main>

    <footer class="footer footer-center p-4 bg-base-300 text-base-content absolute bottom-0 w-full">
      <aside>
        <p>Copyright © 2025 - All rights reserved by Xarlamov Oleksandr</p>
      </aside>
    </footer>
  </div>

  <div class="toast toast-top toast-end z-[9999]">
    <div v-for="t in toastState.toasts" :key="t.id" :class="['alert shadow-lg', t.type === 'error' ? 'alert-error' : 'alert-success']">
      <span>{{ t.message }}</span>
    </div>
  </div>
</template>