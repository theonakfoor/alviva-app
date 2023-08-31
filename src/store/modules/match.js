import Api from "@/services/api";

export default {
    namespaced: true,
    state: {
        matchData: {},
        matchesData: {},
        searchResults: {}
    },
    mutations: {
        SET_MATCH_DATA(state, matchData) {
            state.matchData = matchData;
        },
        SET_MATCHES_DATA(state, matchesData) {
            state.matchesData = matchesData;
        },
        SET_SEARCH_DATA(state, searchData) {
            state.searchData = searchData;
        }
    },
    actions: {
        async getMatches({commit}, data) {

            let body = JSON.stringify(data);

            let response = await Api().post('matches/list', body);

            commit('SET_MATCHES_DATA', response.data)
            return response.data;

        },
        async getMatchById({commit}, data) {

            let response = await Api().get(`matches/${data.matchId}`);

            commit('SET_MATCH_DATA', response.data)
            return response.data;

        },
        async processAttendance({commit}, data) {
            
            let body = JSON.stringify({
                team: data.team,
                attendance: data.attendance
            });

            let response = await Api().put(`matches/${data.matchId}/attendance`, body);

            if(response.status == 204)
                return true;
            
            return false;
        },
        async updateMatchById({commit}, data) {
            
            let matchId = data.matchId;
            
            delete data.matchId;

            let body = JSON.stringify(data);

            let response = await Api().put(`matches/${matchId}`, body);

            if(response.status == 204)
                return true;
            
            return false;
        },
        async addMatchEvent({commit}, data) {

            let body = JSON.stringify({
                team: data.team,
                eventType: data.eventType,
                playerID: data.playerId,
                gameTime: data.gameTime,
                second: data.second
            });

            let response = await Api().put(`matches/${data.matchId}/events`, body);
            
            if(response.status == 201)
                return response.data.eventID;
            else
                return false;

        },
        async updateMatchEvent({commit}, data) {

            let body = JSON.stringify({
                team: data.team,
                eventType: data.eventType,
                playerID: data.playerId,
                gameTime: data.gameTime,
                second: data.second
            });

            let response = await Api().put(`matches/${data.matchId}/events/${data.eventId}`, body);
            
            return (response.status == 201) ? response.data.eventID : false;

        },
        async deleteMatchEvent({commit}, data) {
            
            let response = await Api().delete(`matches/${data.matchId}/events/${data.eventId}`);
            
            return (response.status == 204)

        },
        async createMatch({commit}, data) {

            let body = JSON.stringify({
                startTime: data.startTime,
                team1: data.team1,
                team2: data.team2,
                location: data.location,
                TGSID: data.TGSID
            });

            let response = await Api().post('matches', body);

            if(response.status == 201)
                return response.data;
            else
                return false;

        }
    },
    getters: {
        getMatchData: state => { return state.matchData }
    }
}