import InscriptionView from '@/views/InscriptionView.vue'
import LoginView from '@/views/LoginView.vue'
import TodoView from '@/views/TodoView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name:'login',
      component:LoginView
    },
    {
      path:'/inscription',
      name:'inscription',
      component:InscriptionView
    },
    {
      path:'/todo',
      name:'todo',
      component:TodoView,
      meta:{
        requiresAuth:true
      }
    }
  ],
})

router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('currentUser')

  if (to.meta.requiresAuth && !isLoggedIn) {
    next({ name: 'login' })
  }else if ((to.name === 'login' || to.name === 'inscription') && isLoggedIn) {
    next({ name: 'todo' }) // On le redirige direct vers ses tâches !
  }
   else {
    next()
  }
})

export default router
