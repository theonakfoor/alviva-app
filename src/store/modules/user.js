import Api from "@/services/api";

export default {
    namespaced: true,
    state: {
        userData: {}
    },
    mutations: {
        SET_USER_DATA(state, userData) {
            state.userData = userData;
        }
    },
    actions: {
        async getUserBySub({commit}, data) {

            let response = await Api().get(`users/${data.subId}`);

            commit('SET_USER_DATA', response.data)
            return response.data;
            
        }
    },
    getters: {
        getUserData: state => { return state.userData }
    }
}