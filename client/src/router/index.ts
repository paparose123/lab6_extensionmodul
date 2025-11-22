import { createRouter, createWebHistory } from 'vue-router'
import FeedView from '../views/FeedView.vue'
import AuthorView from '../views/AuthorView.vue'
import LoginView from '../views/LoginView.vue'
import CreateAuthorView from '../views/CreateAuthorView.vue'
import CreatePostView from '../views/CreatePostView.vue'
import { useBlogStore } from '../stores/blog'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', name: 'feed', component: FeedView },
        { path: '/login', name: 'login', component: LoginView },
        { path: '/author/:id', name: 'author', component: AuthorView },
        {
            path: '/admin',
            name: 'admin',
            component: { template: '<RouterView />' },
            meta: { requiresAuth: true },
            children: [
                { path: 'create-author', name: 'create-author', component: CreateAuthorView },
                { path: 'create-post', name: 'create-post', component: CreatePostView },
            ]
        }
    ]
})

router.beforeEach((to, _, next) => {
    const store = useBlogStore()
    if (to.meta.requiresAuth && !store.isLoggedIn) {
        next({ name: 'login' })
    } else {
        next()
    }
})

export default router