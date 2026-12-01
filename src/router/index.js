import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Beranda' },
    },
    {
      path: '/tentang',
      name: 'tentang',
      component: () => import('../views/AboutView.vue'),
      meta: { title: 'Tentang Kami' },
    },
    {
      path: '/layanan',
      name: 'layanan',
      component: () => import('../views/ServicesView.vue'),
      meta: { title: 'Layanan' },
    },
    {
      path: '/tips',
      name: 'tips',
      component: () => import('../views/TipsView.vue'),
      meta: { title: 'Tips & Panduan' },
    },
    {
      path: '/kontak',
      name: 'kontak',
      component: () => import('../views/ContactView.vue'),
      meta: { title: 'Kontak' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: 'Halaman Tidak Ditemukan' },
    },
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} — Semua Kawan` : 'Semua Kawan'
})

export default router
