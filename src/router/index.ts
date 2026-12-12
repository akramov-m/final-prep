import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'
import { findSubject } from '@/content/registry'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/s/:subjectId',
    component: () => import('@/layouts/SubjectLayout.vue'),
    beforeEnter: (to) => (findSubject(String(to.params.subjectId)) ? true : { name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') } }),
    children: [
      { path: '', name: 'subject', component: () => import('@/views/subject/OverviewView.vue') },
      { path: 'topic/:topicId', name: 'topic', component: () => import('@/views/subject/TopicView.vue') },
      { path: 'practice', name: 'practice', component: () => import('@/views/subject/PracticeView.vue') },
      { path: 'flashcards', name: 'flashcards', component: () => import('@/views/subject/FlashcardsView.vue') },
      { path: 'cheatsheet', name: 'cheatsheet', component: () => import('@/views/subject/CheatsheetView.vue') },
      { path: 'slides', name: 'slides', component: () => import('@/views/subject/SlidesView.vue') },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

export const router = createRouter({
  // Hash history: works on any static host without rewrite rules.
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    if (to.path !== from.path) return { top: 0 }
    return undefined
  },
})
