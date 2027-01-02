import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// 导入视图组件

declare module 'vue-router' {
  interface RouteMeta {
    titleKey?: string
  }
}

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    meta: {
      titleKey: 'router.home'
    }
  },
  {
    path: '/import',
    name: 'Import',
    component: () => import('@/views/ImportView.vue'),
    meta: {
      titleKey: 'router.import'
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: {
      titleKey: 'router.dashboard'
    }
  },
  {
    path: '/quiz/:bankId',
    name: 'Quiz',
    component: () => import('@/views/QuizView.vue'),
    meta: {
      titleKey: 'router.quiz'
    },
    props: true
  },
  {
    path: '/exam/:bankId',
    name: 'Exam',
    component: () => import('@/views/QuizView.vue'),
    meta: {
      titleKey: 'router.exam'
    },
    props: route => ({ ...route.params, isExamMode: true })
  },
  {
    // 404 重定向到首页
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory('/Good-Review-VueVersion/'),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    // 路由切换时滚动到顶部（内部滚动容器由 App.vue 监听 route.fullPath 协同重置）
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router