import { createRouter, createWebHistory } from 'vue-router';
import { authGuard } from "@auth0/auth0-vue";

import Explore from '../views/Match/Main.vue'
import Match from '../views/Match/Match.vue'
import MatchView from '../views/Match/MatchView.vue'

import TeamProfile from '../views/Team/TeamProfile.vue'

import RecapView from '../views/Recap/Recap.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/match/:id/score',
      name: 'match',
      component: Match,
      beforeEnter: authGuard
    },
    {
      path: '/match/:id',
      name: 'matchView',
      component: MatchView
    },
    {
      path: '/recap/:id',
      name: 'recapView',
      component: RecapView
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
