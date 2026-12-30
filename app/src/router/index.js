import { createRouter, createWebHistory } from 'vue-router'
import StartView from '@/views/StartView.vue'
import InitView from '@/views/start/InitView.vue'
import ProfilesListView from '@/views/start/ProfilesListView.vue'
import { definitions } from '@/utils/definitions'
import CreateProfileView from '@/views/profile/CreateProfileView.vue'

const routes = [
  {
    path: '/start',
    name: 'start',
    component: StartView,
    children:
    [
      {
        path: 'init',
        name: 'init',
        component: InitView
      },
      {
        path: 'profiles-list',
        name: 'profiles-list',
        component: ProfilesListView
      },
    ]
  },
  {
    path: '/profile',
    name: 'profile',
    children:
    [
      {
        path: 'create',
        name: 'profile-create',
        component: CreateProfileView
      },
      {
        path: 'edit',
        name: 'profile-edit',
        component: ''
      },
      {
        path: 'manager',
        name: 'profile-manager',
        component: ''
      }
    ]
  },
  {
    path: '/',
    redirect: '/start/init'
  },
]

const router = createRouter(
{
  history: createWebHistory(),
  routes
})

router.beforeEach((to) =>
{
  if (to.path === '/start/init') 
  {
    if (localStorage.getItem(definitions.INIT_SHOWN_KEY) === 'true') 
    {
      return { name: 'profiles-list', replace: true }
    }
  }
  return true
});

export default router