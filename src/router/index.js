import { createRouter, createWebHistory } from 'vue-router';
import { authGuard } from "@auth0/auth0-vue";

import Explore from '../views/Match/Main.vue'
import Match from '../views/Match/Match.vue'
import MatchView from '../views/Match/MatchView.vue'

import TeamProfile from '../views/Team/TeamProfile.vue'

import Recap from '../views/Recap/Recap.vue'

import Admin from '../views/Admin/Admin.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/admin',
      name: 'admin',
      component: Admin,
      beforeEnter: authGuard
    },
    {
      path: '/match/:id/score',
      name: 'match',
      component: Match,
      //beforeEnter: authGuard
    },
    {
      path: '/match/:id',
      name: 'matchView',
      component: MatchView
    },
    {
      path: '/recap/:id',
      name: 'recapView',
      component: Recap
    },
    {
      path: '/team/:id',
      name: 'teamProfile',
      component: TeamProfile
    },
    {
      path: '/',
      name: 'explore',
      component: Explore
    }
  ]
})

export default router
