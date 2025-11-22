<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useBlogStore, type Post, type Author } from '../stores/blog'
import { getAuthors, getAuthorPosts } from '../controllers/Author/author.api'
import { useApi } from '../composables/useApi'

const route = useRoute()
const store = useBlogStore()

const allAuthors = ref<Author[]>([])
const authorPosts = ref<Post[]>([])
const filterType = ref('All')

const authorId = computed(() => route.params.id as string)

const { exec: fetchAllAuthors } = useApi(getAuthors)
const { exec: fetchAuthorPosts, isLoading: isPostsLoading } = useApi(getAuthorPosts)

const author = computed(() => allAuthors.value.find(a => a.id === authorId.value))

const postTypeKeys = computed(() => {
  return Object.keys(store.postTypes) as Array<keyof typeof store.postTypes>;
});

const filteredPosts = computed<Post[]>(() => {
  if (filterType.value === 'All') return authorPosts.value
  return authorPosts.value.filter(p => p.type === filterType.value)
})

type StatKeys = 'total' | keyof typeof store.postTypes;

const stats = computed(() => {
  const s: Record<StatKeys, number> = { total: 0, Games: 0, Sports: 0, Study: 0 }
  if (!authorPosts.value) return s

  s.total = authorPosts.value.length
  authorPosts.value.forEach(p => {
    s[p.type as StatKeys]++
  })
  return s
})

const displayCounts = ref({ total: 0, Games: 0, Sports: 0, Study: 0 } as Record<StatKeys, number>)
const isInitialLoad = ref(true)

onMounted(async () => {
  try {
    const authorsResult = await fetchAllAuthors()
    allAuthors.value = authorsResult || []

    const postsResult = await fetchAuthorPosts(authorId.value)
    authorPosts.value = postsResult || []

    setTimeout(() => {
      displayCounts.value = stats.value
      isInitialLoad.value = false
    }, 500)

  } catch (e) {
    isInitialLoad.value = false
  }
})
</script>

<template>
  <div v-if="isPostsLoading && isInitialLoad" class="text-center p-10">
    <span class="loading loading-spinner loading-lg text-primary"></span>
    <p class="mt-2">Loading author data...</p>
  </div>

  <div v-else-if="author">
    <h1 class="text-4xl font-extrabold mb-8 text-center md:text-left">{{ author.name }}</h1>

    <div class="flex flex-col md:flex-row gap-8 mb-8 items-center md:items-start">
      <div class="avatar">
        <div class="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
          <img :src="author.avatar" />
        </div>
      </div>

      <div class="stats stats-vertical lg:stats-horizontal shadow bg-base-200 w-full">
        <div class="stat">
          <div class="stat-title">Total Posts</div>
          <div class="stat-value text-primary">
            <span class="countdown">
              <span :style="`--value:${displayCounts.total};`"></span>
            </span>
          </div>
        </div>

        <div v-for="key in postTypeKeys" :key="key" class="stat" v-show="stats[key as StatKeys] > 0">
          <div class="stat-title">{{ key }}</div>
          <div :class="`stat-value text-${store.postTypes[key]}`">
             <span class="countdown">
              <span :style="`--value:${displayCounts[key as StatKeys]};`"></span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="flex justify-end mb-4">
      <select v-model="filterType" class="select select-bordered">
        <option value="All">All Types</option>
        <option v-for="key in postTypeKeys" :key="key" :value="key">{{ key }}</option>
      </select>
    </div>

    <div class="grid grid-cols-1 gap-4">
      <div v-for="post in filteredPosts" :key="post.id" class="card bg-base-200 shadow-sm">
        <div class="card-body">
          <h3 class="card-title">
            {{ post.title }}
            <div :class="`badge badge-${store.postTypes[post.type]}`">{{ post.type }}</div>
          </h3>
          <p>{{ post.body }}</p>
        </div>
      </div>
      <div v-if="filteredPosts.length === 0" class="alert shadow-lg">
        <div>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-info flex-shrink-0 w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span>
              <span v-if="filterType === 'All'">This author has no posts yet.</span>
              <span v-else>No posts found for this author matching the filter: {{ filterType }}.</span>
            </span>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="text-center p-10">
    <h1 class="text-3xl text-error">Author not found!</h1>
    <p class="mt-2">The author with ID: {{ authorId }} does not exist or has been removed.</p>
  </div>
</template>