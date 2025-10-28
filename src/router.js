import { createRouter, createWebHistory } from 'vue-router'
import Landing from './views/Landing.vue'
import AuthLogin from './views/AuthLogin.vue'
import AuthSignup from './views/AuthSignup.vue'
import Dashboard from './views/Dashboard.vue'
import Tickets from './views/Tickets.vue'

const routes = [
  { path: '/', component: Landing },
  { path: '/auth/login', component: AuthLogin },
  { path: '/auth/signup', component: AuthSignup },
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/tickets', component: Tickets, meta: { requiresAuth: true } },
  { path: '/:catchAll(.*)', redirect: '/' }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('ticketapp_session')
  if (to.meta.requiresAuth && !token) {
    next('/auth/login')
  } else {
    next()
  }
})

export default router
