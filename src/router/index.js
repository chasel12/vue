import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Playlist from '@/views/Playlist.vue'
import PlayerPage from '@/views/PlayerPage.vue'
import SearchPage from '@/views/SearchPage.vue'
import Profile from '@/views/Profile.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/playlist/:id',
    name: 'Playlist',
    component: Playlist,
    props: true
  },
  {
    path: '/player',
    name: 'Player',
    component: PlayerPage
  }
  ,{
    path: '/search',
    name: 'Search',
    component: SearchPage
  }
  ,{
    path: '/profile',
    name: 'Profile',
    component: Profile
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router


