import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import TabsPage from '../views/TabsPage.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: () => import('@/views/LoginPage.vue')
  },
  {
    path: '/signup',
    component: () => import('@/views/SignupPage.vue')
  },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      {
        path: '',
        redirect: '/tabs/stock'
      },
      {
        path: 'stock',
        component: () => import('@/views/StockPage.vue')
      },
      {
        path: 'recettes',
        component: () => import('@/views/RecettesPage.vue')
      },
      {
        path: 'statistiques',
        component: () => import('@/views/StatistiquesPage.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
