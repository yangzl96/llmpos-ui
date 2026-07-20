import { createRouter, createWebHistory } from 'vue-router'

// 懒加载组件
const DefaultLayout = () => import('../layouts/DefaultLayout.vue')
const HomeView = () => import('../views/pages/HomeView.vue')
const ListView = () => import('../views/spaces/ListView.vue')
const LoginView = () => import('../views/auth/LoginView.vue')
const DetailView = () => import('../views/space/apps/DetailView.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      children: [
        {
          path: '',
          component: HomeView
        },
        {
          path: 'space/app',
          component: ListView
        },
      ]
    },
    {
      path: '/spaces/apps/:app_id',
      component: DetailView
    },
    {
      path: '/auth/login',
      component: LoginView
    }
  ]
})

export default router
