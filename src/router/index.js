import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Trilhas from '../views/Trilhas.vue'
import Admin from '../views/Admin.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/trilhas', name: 'Trilhas', component: Trilhas },
  { path: '/admin', name: 'Admin', component: Admin }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
