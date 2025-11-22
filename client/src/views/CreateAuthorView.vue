<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBlogStore } from '../stores/blog'
import { createAuthor } from '../controllers/Author/author.api'
import { useApi } from '../composables/useApi'

const router = useRouter()
const store = useBlogStore()

const authorName = ref('')
const selectedAvatar = ref(store.avatars[0])
const avatars = computed(() => store.avatars)

const { exec: submitAuthor, isLoading } = useApi(createAuthor)

const handleCreateAuthor = async () => {
  if (!authorName.value || !selectedAvatar.value) return

  const newAuthor = await submitAuthor({
    name: authorName.value,
    avatar: selectedAvatar.value
  })

  if (newAuthor && newAuthor.id) {
    router.push({ name: 'author', params: { id: newAuthor.id } })
  }
}
</script>

<template>
  <div class="max-w-xl mx-auto card bg-base-200 shadow-xl p-8 mt-10">
    <h1 class="text-3xl font-bold mb-6">Create New Author</h1>

    <div class="form-control mb-4">
      <label class="label">
        <span class="label-text">Author Name</span>
      </label>
      <input v-model="authorName" type="text" placeholder="Jinx" class="input input-bordered w-full" />
    </div>

    <div class="form-control mb-6">
      <label class="label">
        <span class="label-text">Select Avatar</span>
      </label>
      <div class="flex flex-wrap gap-4">
        <div
            v-for="avatar in avatars"
            :key="avatar"
            @click="selectedAvatar = avatar"
            :class="['avatar cursor-pointer transition ring-offset-base-100 ring-offset-2',
                   selectedAvatar === avatar ? 'ring ring-primary' : 'hover:opacity-80']"
        >
          <div class="w-16 rounded-full">
            <img :src="avatar" :alt="'Avatar ' + avatar" />
          </div>
        </div>
      </div>
    </div>

    <button @click="handleCreateAuthor" class="btn btn-primary w-full" :disabled="isLoading || !authorName">
      <span v-if="isLoading" class="loading loading-spinner"></span>
      <span v-else>Create Author</span>
    </button>
  </div>
</template>