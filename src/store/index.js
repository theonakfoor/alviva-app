import { createStore } from 'vuex'

import matchModule from './modules/match';
import teamModule from './modules/team';
import playerModule from './modules/player';
import visitorModule from './modules/visitor';

export default createStore({
    modules: {
        match: matchModule,
        team: teamModule,
        player: playerModule,
        visitor: visitorModule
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
