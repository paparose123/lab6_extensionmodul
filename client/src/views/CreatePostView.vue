<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useBlogStore, type PostType, type Author } from '../stores/blog'
import { createPost } from '../controllers/Post/post.api'
import { getAuthors } from '../controllers/Author/author.api'
import { useApi } from '../composables/useApi'

const router = useRouter()
const store = useBlogStore()

const title = ref('')
const body = ref('')
const selectedAuthorId = ref<string | null>(null)
const selectedType = ref<PostType>('Games')

const authors = ref<Author[]>([])
const postTypes = computed(() => Object.keys(store.postTypes) as PostType[])

const { exec: submitPost, isLoading: isPostLoading } = useApi(createPost)
const { exec: fetchAuthors, isLoading: isAuthorsLoading } = useApi(getAuthors)

onMounted(async () => {
  const authorList = await fetchAuthors()
  if (authorList && authorList.length > 0) {
    authors.value = authorList
    selectedAuthorId.value = authorList[0].id
  }
})

const handleCreatePost = async () => {
  if (!title.value || !body.value || !selectedAuthorId.value || !selectedType.value) return

  const newPost = await submitPost({
    title: title.value,
    body: body.value,
    authorId: selectedAuthorId.value,
    type: selectedType.value
  })

  if (newPost) {
    router.push({ name: 'feed' })
  }
}

const canSubmit = computed(() =>
    title.value && body.value && selectedAuthorId.value && !isPostLoading.value
)
</script>

<template>
  <div class="max-w-xl mx-auto card bg-base-200 shadow-xl p-8 mt-10">
    <h1 class="text-3xl font-bold mb-6">Create New Post</h1>

    <div v-if="isAuthorsLoading" class="text-center p-4">
      <span class="loading loading-spinner text-primary"></span>
      <p class="mt-1">Loading authors...</p>
    </div>

    <div v-else-if="authors.length === 0" class="alert shadow-lg alert-warning">
      <div>
        <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.332 16c-.77 1.333.192 3 1.732 3z" /></svg>
        <span>Cannot create post. Please create an author first!</span>
      </div>
    </div>

    <div v-else>
      <div class="form-control mb-4">
        <label class="label">
          <span class="label-text">Author</span>
        </label>
        <select v-model="selectedAuthorId" class="select select-bordered w-full">
          <option v-for="author in authors" :key="author.id" :value="author.id">
            {{ author.name }}
          </option>
        </select>
      </div>
    </div>

      <div class="form-control mb-4">
        <label class="label">
          <span class="label-text">Post Title</span>
        </label>
        <input v-model="title" type="text" placeholder="Title" class="input input-bordered w-full" />
      </div>

      <div class="form-control mb-4">
        <label class="label">
          <span class="label-text">Post Description (Body)</span>
        </label>
        <textarea v-model="body" placeholder="Description" class="textarea textarea-bordered w-full"></textarea>
      </div>

      <div class="form-control mb-6">
        <label class="label">
          <span class="label-text">Post Type</span>
        </label>
        <select v-model="selectedType" class="select select-bordered w-full">
          <option v-for="type in postTypes" :key="type" :value="type">
            {{ type }}
          </option>
        </select>
      </div>

      <button @click="handleCreatePost" class="btn btn-primary w-full" :disabled="!canSubmit">
        <span v-if="isPostLoading" class="loading loading-spinner"></span>
        <span v-else>Create Post</span>
      </button>
    </div>
</template>