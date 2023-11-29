import Api from "@/services/api";

export default {
    namespaced: true,
    state: {
        teamData: {},
        teamsData: {},
        teamPlayerCards: []
    },
    mutations: {
        SET_TEAM_DATA(state, teamData) {
            state.teamData = teamData;
        },
        SET_TEAMS_DATA(state, teamsData) {
            state.teamsData = teamsData;
        },
        SET_TEAM_CARD_DATA(state, teamPlayerCards) {
            state.teamPlayerCards = teamPlayerCards
        }
    },
    actions: {
        async getAllTeams({commit}, data) {

            let offset = (data != undefined && 'offset' in data) ? data.offset : 0;

            let response = await Api().get(`teams?offset=${offset}`);

            commit('SET_TEAMS_DATA', response.data)
            return response.data;

        },
        async getTeamById({commit}, data) {

            let response = await Api().get(`teams/${data.teamId}`);

            commit('SET_TEAM_DATA', response.data)
            return response.data;

        },
        async getTeamCards({commit}, data) {

            let response = await Api().get(`teams/${data.teamId}/playercards`);

            commit('SET_TEAM_CARD_DATA', response.data.playerCards)
            return response.data;

        }
    },
    getters: {
        getTeamData: state => { return state.teamData },
        getTeamPlayerCards: state => { return state.teamPlayerCards }
    }
}