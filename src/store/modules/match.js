import Api from "@/services/api";

export default {
    namespaced: true,
    state: {
        userMatchData: {},
        matchListData: {}
    },
    mutations: {
        SET_USER_MATCH_DATA(state, data) {
            state.userMatchData = data;
        },
        SET_MATCH_LIST_DATA(state, data) {
            state.matchListData = data;
        }
    },
    actions: {
        async getMatchById({commit}, data) {
            let response = await Api().get(`matches/${data.matchId}`);
            return response.data;
        },
        async getScorekeeperMatchById({commit}, data) {
            try {
                let response = await Api().get(`matches/scorekeeper/${data.matchId}`/*, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                }*/);
                return (response.status == 200) ? response.data : false;
            } catch(e) { return false; }
        },
        async getUserMatches({commit}, data) {
            let response = await Api().get(`matches?dateOffset=${-(new Date().getTimezoneOffset())}&offset=${data.offset}&type=${data.type}`, {
                headers: {
                    'Authorization': `Bearer ${data.accessToken}`
                }
            });

            commit('SET_USER_MATCH_DATA', response.data)
            return response.data;
        },
        async deleteMatchById({commit}, data) {
            try {
                let response = await Api().delete(`matches/${data.matchId}`, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                });
    
                return (response.status == 204);
            } catch(e) { return false; }
        },
        async updateMatchById({commit}, data) {
            try {

                let temp = {
                    ...data
                };
                delete temp.accessToken;
                delete temp.matchId;
                let body = JSON.stringify(temp);

                let response = await Api().put(`matches/${data.matchId}`, body/*, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                }*/);
    
                return (response.status == 204);
            } catch(e) { return false; }
        },
        async resetMatchById({commit}, data) {
            try {

                let temp = {
                    ...data
                };
                delete temp.accessToken;
                delete temp.matchId;
                let body = JSON.stringify(temp);

                let response = await Api().post(`matches/${data.matchId}/reset`, body/*, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                }*/);
    
                return (response.status == 204);
            } catch(e) { return false; }
        },
        async updateMatchEvent({commit}, data) {
            try {
                let body = JSON.stringify({
                    team: data.team,
                    eventType: data.eventType,
                    playerID: data.playerId,
                    gameTime: data.gameTime,
                    second: data.second
                });

                let response = await Api().put(`matches/${data.matchId}/events/${data.eventId}`, body/*, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                }*/);

                return (response.status == 201);
            } catch(e) { return false; }
        },
        async deleteMatchEvent({commit}, data) {
            try {
                let response = await Api().delete(`matches/${data.matchId}/events/${data.eventId}`/*, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                }*/);
                return (response.status == 204);
            } catch(e) { return false; }
        },
        async processAttendance({commit}, data) {
            try {
                let body = JSON.stringify({
                    team: data.team,
                    attendance: data.attendance
                });

                let response = await Api().put(`matches/${data.matchId}/attendance`, body/*, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                }*/);

                return (response.status == 204);
            } catch(e) { return false; }
        },
        async addMatchEvent({commit}, data) {
            try {
                let temp = { ...data };
                delete temp.matchId;
                delete temp.accessToken;
                
                let response = await Api().post(`matches/${data.matchId}/events`, JSON.stringify(temp)/*, {
                    headers: {
                        'Authorization': `Bearer ${data.accessToken}`
                    }
                }*/);

                return (response.status == 201) ? response.data.eventID : false;
            } catch(e) { return false; }
        },
        async listMatches({commit}, data) {
            let body = ('searchTeams' in data) ? JSON.stringify({ searchTeams: data.searchTeams }) : null;
            let response = await Api().post(`matches/list?dateOffset=${-(new Date().getTimezoneOffset())}&offset=${data.offset}&type=${data.type}`, body);

            commit('SET_MATCH_LIST_DATA', response.data)
            return response.data;
        },
        async createMatch({commit}, data) {
            let temp = { ...data };
            delete temp.accessToken;
            let body = JSON.stringify(temp);

            let response = await Api().post('matches', body, {
                headers: {
                    'Authorization': `Bearer ${data.accessToken}`
                }
            });
    
            return response.data;
        },
        async getRating({commit}, data) {
            let response = await Api().get('matches/rating', {
                headers: {
                    'Authorization': `Bearer ${data.accessToken}`
                }
            });

            return response.data.rating;
        }
    },
    getters: {
        getMatchData: state => { return state.matchData }
    }
}