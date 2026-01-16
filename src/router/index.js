import Vue from 'vue'
import VueRouter from 'vue-router'

import Login from '@/views/login'
import Pay from '@/views/pay'
import Detail from '@/views/prodetail'
import Myorder from '@/views/myorder'
import Search from '@/views/search'
import Searchlist from '@/views/search/list.vue'
import store from '@/store'

// 路由懒加载
const Layout = () => import('@/views/layout')
const Home = () => import('@/views/layout/home')
const Category = () => import('@/views/layout/category')
const Cart = () => import('@/views/layout//cart')
const User = () => import('@/views/layout/user')
const NotFound = () => import('@/views/notfound')

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/home',
    children: [
      { path: '/home', component: Home },
      { path: '/category', component: Category },
      { path: '/cart', component: Cart },
      { path: '/user', component: User }
    ]
  },
  { path: '/login', component: Login },
  { path: '/pay', component: Pay },
  { path: '/prodetail/:id', component: Detail },
  { path: '/myorder', component: Myorder },
  { path: '/search', component: Search },
  { path: '/searchlist', component: Searchlist },
  { path: '*', component: NotFound }
]

const router = new VueRouter({
  routes
})

const authUrl = ['/myorder', '/pay']
router.beforeEach((to, from, next) => {
  if (!authUrl.includes(to.path)) {
    next()
    return true
  }
  const token = store.getters.token
  if (token) {
    next()
  } else {
    next('/login')
  }
})

export default router
