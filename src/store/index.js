import { createStore } from 'vuex'

import matchModule from './modules/match';
import teamModule from './modules/team';
import playerModule from './modules/player';
import visitorModule from './modules/visitor';
import userModule from './modules/user';
import recapModule from './modules/recap';
import adminModule from './modules/admin';

export default createStore({
    modules: {
        match: matchModule,
        team: teamModule,
        player: playerModule,
        visitor: visitorModule,
        user: userModule,
        recap: recapModule,
        admin: adminModule
    },
    state: {
        user: null
    },
    mutations: {
        SET_USER(state,user) {
            state.user = user;
        }
    },
    actions: {

    },
    getters: {
        
    }
});
