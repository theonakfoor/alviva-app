import Api from "@/services/api";

export default {
    namespaced: true,
    state: {
        teamData: {}
    },
    mutations: {
        SET_TEAM_DATA(state, teamData) {
            state.teamData = teamData;
        }
    },
    actions: {
        async getTeamByIDs({commit}, data) {
            
            let body = JSON.stringify({
                "OrgID": data.orgId,
                "EventID": data.eventId,
                "TeamID": data.teamId,
                "ClubID": data.clubId
            });
            
            let response = await Api().post('teams/tgs', body);

            commit('SET_TEAM_DATA', response.data)
            return response.data;
            
        },
        async copyTeamByID({commit}, data) {
            
            let body = JSON.stringify({
                "OrgID": data.orgId,
                "EventID": data.eventId,
                "TeamID": data.teamId,
                "ClubID": data.clubId
            });
            
            let response = await Api().post('teams/tgs/copy', body);
            return response.data;
            
        }
    },
    getters: {
        getTeamData: state => { return state.teamData }
    }
}