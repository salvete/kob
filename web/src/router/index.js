import { createRouter, createWebHistory } from 'vue-router'
import PKIndexView from "@/views/pk/PKIndexView.vue";
import RanklistIndexView from "@/views/ranklist/RanklistIndexView.vue";
import RecordIndexView from "@/views/record/RecordIndexView.vue";
import UserBotIndexView from "@/views/user/bot/UserBotIndexView.vue";
import NotFound from "@/views/error/NotFound.vue";
import UserAccountLogin from "@/views/user/account/UserAccountLoginView.vue";
import UserAccountRegister from "@/views/user/account/UserAccountRegisterView.vue";



const routes = [
  {
    path: '/',
    name: 'home',
    redirect: '/pk/'
  },
  {
    path: '/pk/',
    name: 'pk_index',
    component: PKIndexView
  },
  {
    path: '/ranklist/',
    name: 'ranklist_index',
    component: RanklistIndexView
  },
  {
    path: '/user/bot/',
    name: 'user_bot_index',
    component: UserBotIndexView
  },
  {
    path: '/user/account/login/',
    name: 'user_account_login',
    component: UserAccountLogin
  },
  {
    path: '/user/account/register',
    name: 'user_account_register',
    component: UserAccountRegister
  },
  {
    path: '/record/',
    name: 'record_index',
    component: RecordIndexView
  },
  {
    path: '/404/',
    name: 'not_found',
    component: NotFound
  },
  {
    path: '/:catchAll(.*)',
    redirect: '/404/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
