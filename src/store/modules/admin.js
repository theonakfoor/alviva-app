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
        async verifyUserIsAdmin({cmomit}, data) {

            try {
                let response = await Api().get('admin', {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                });
    
                return response.status == 204;
            } catch (e) { return false; }

        },
        async getTeamByIDs({commit}, data) {
            
            try {
                let body = JSON.stringify({
                    "OrgID": data.orgId,
                    "EventID": data.eventId,
                    "TeamID": data.teamId,
                    "ClubID": data.clubId
                });
                
                let response = await Api().post('admin/teams/tgs', body, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                });
    
                commit('SET_TEAM_DATA', response.data)
                return response.data;
            } catch(e) { return false; }
            
        },
        async copyTeamByID({commit}, data) {
            
            try {
                let body = JSON.stringify({
                    "OrgID": data.orgId,
                    "EventID": data.eventId,
                    "TeamID": data.teamId,
                    "ClubID": data.clubId
                });
                
                let response = await Api().post('admin/teams/tgs/copy', body, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                });
                return response.data;
            } catch(e) { return false; }
            
        },
        async uploadTeams({commit}, data) {
            const formData = new FormData();

            let idx = 0;
            data.files.forEach((file) => {
                formData.append(`files[${idx}]`, file);
                idx++;
            });

            let response = await Api().post('admin/teams/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${data.accessToken}`
                }
            })

            return response;
        }
    },
    getters: {
        getTeamData: state => { return state.teamData }
    }
}