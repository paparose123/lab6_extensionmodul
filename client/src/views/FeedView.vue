<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useBlogStore, type Post, type Author } from '../stores/blog'
import { getPosts } from '../controllers/Post/post.api'
import { getAuthors } from '../controllers/Author/author.api'
import { useApi } from '../composables/useApi'
import { useRouter } from 'vue-router'

const store = useBlogStore()
const router = useRouter()
const posts = ref<Post[]>([])
const authors = ref<Author[]>([])

const { exec: fetchPosts, isLoading: isPostsLoading } = useApi(getPosts)
const { exec: fetchAuthors, isLoading: isAuthorsLoading } = useApi(getAuthors)

const isLoading = ref(true)

onMounted(async () => {
  try {
    isLoading.value = true
    const [p, a] = await Promise.all([fetchPosts(), fetchAuthors()])
    posts.value = p || []
    authors.value = a || []
  } catch (e) {
    posts.value = []
    authors.value = []
  } finally {
    isLoading.value = false
  }
})

const getAuthor = (id: string) => authors.value.find(a => a.id === id)
const goToAuthor = (id: string) => router.push({ name: 'author', params: { id } })
</script>

<template>
  <div class="container mx-auto p-4">
    <div v-if="isLoading" class="text-center p-10">
      <span class="loading loading-spinner loading-lg text-primary"></span>
      <p class="mt-2">Loading...</p>
    </div>

    <div v-else-if="posts.length === 0" class="alert shadow-lg">
      <div>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-info flex-shrink-0 w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span>No posts found. Create the first author and post!</span>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="post in posts" :key="post.id" class="card bg-base-200 shadow-xl">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-2">{{ post.title }}</h2>

          <div class="flex items-center justify-between">
            <div
                class="flex items-center gap-3 cursor-pointer hover:opacity-80 transition"
                @click="goToAuthor(post.authorId)"
            >
              <div class="avatar">
                <div class="w-10 rounded-full">
                  <img :src="getAuthor(post.authorId)?.avatar" alt="Author Avatar" />
                </div>
              </div>
              <div class="flex flex-col">
                <span class="font-bold">{{ getAuthor(post.authorId)?.name }}</span>
                <div :class="`badge badge-${store.postTypes[post.type]}`">{{ post.type }}</div>
              </div>
            </div>
          </div>

          <p class="mt-4">{{ post.body }}</p>
        </div>
      </div>
    </div>
  </div>
</template>