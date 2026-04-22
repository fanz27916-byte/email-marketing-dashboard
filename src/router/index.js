import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import EmailMarketingDashboard from '../../EmailMarketingDashboard.vue'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: EmailMarketingDashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: { requiresAuth: false }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 简单的路由守卫示例
router.beforeEach((to, from, next) => {
  // 这里可以添加认证逻辑
  // 例如：检查用户是否已登录
  const isAuthenticated = localStorage.getItem('isAuthenticated')
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    // 如果需要认证但用户未登录，重定向到登录页
    next('/login')
  } else if (to.name === 'Login' && isAuthenticated) {
    // 如果用户已登录但访问登录页，重定向到仪表板
    next('/')
  } else {
    next()
  }
})

export default router