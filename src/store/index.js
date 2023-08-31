import { createStore } from 'vuex'

import matchModule from './modules/match';
import teamModule from './modules/team';
import playerModule from './modules/player';
import userModule from './modules/user';
import formModule from './modules/form';
import visitorModule from './modules/visitor';

import tgsModule from './modules/tgs';

export default createStore({
    modules: {
        match: matchModule,
        team: teamModule,
        player: playerModule,
        user: userModule,
        form: formModule,
        visitor: visitorModule,
        tgs: tgsModule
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
