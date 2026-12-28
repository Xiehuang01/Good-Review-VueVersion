import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// 导入视图组件
import HomeView from '@/views/HomeView.vue'
import ImportView from '@/views/ImportView.vue'
import DashboardView from '@/views/DashboardView.vue'
import QuizView from '@/views/QuizView.vue'

declare module 'vue-router' {
  interface RouteMeta {
    titleKey?: string
  }
}

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: {
      titleKey: 'router.home'
    }
  },
  {
    path: '/import',
    name: 'Import',
    component: ImportView,
    meta: {
      titleKey: 'router.import'
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashboardView,
    meta: {
      titleKey: 'router.dashboard'
    }
  },
  {
    path: '/quiz/:bankId',
    name: 'Quiz',
    component: QuizView,
    meta: {
      titleKey: 'router.quiz'
    },
    props: true
  },
  {
    path: '/exam/:bankId',
    name: 'Exam',
    component: QuizView,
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