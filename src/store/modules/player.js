import Api from "@/services/api";

export default {
    namespaced: true,
    state: {
        playerData: {},
        playerLeaderboard: {},
        playerStats: {}
    },
    mutations: {
        SET_PLAYER_DATA(state, playerData) {
            state.playerData = playerData;
        },
        SET_PLAYER_LEADERBOARD(state, playerLeaderboard) {
            state.playerLeaderboard = playerLeaderboard;
        },
        SET_PLAYER_STATS(state, playerStats) {
            state.playerStats = playerStats;
        }
    },
    actions: {
        async getPlayerById({commit}, data) {

            let response = await Api().get(`players/${data.playerId}`);

            commit('SET_PLAYER_DATA', response.data)
            return response.data;
            
        },
        async getPlayerLeaderboard({commit}, data) {

            let response = await Api().get(`players/leaderboard?type=${data.type}&offset=${data.offset}`);

            commit('SET_PLAYER_LEADERBOARD', response.data)
            return response.data;

        },
        async getPlayerStatsById({commit}, data) {
            let response = await Api().get(`players/${data.playerId}/statistics`);

            commit('SET_PLAYER_STATS', response.data)
            return response.data;
        },
        async updatePlayerById({commit}, data) {

            let playerId = data.playerId;
            let accessToken = data.accessToken;
            delete data.playerId;
            delete data.accessToken;

            let response = await Api().post(`players/${playerId}`, JSON.stringify(data), {
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                }
            });

            return response.status;
        },
        async createPlayer({commit}, data) {
            let accessToken = data.accessToken;
            delete data.playerId;
            delete data.accessToken;

            let response = await Api().post('players', JSON.stringify(data), {
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                }
            });

            return response;
        },
        async deletePlayerById({commit}, data) {

            let response = await Api().delete(`players/${data.playerId}`, {
                headers: {
                    'Authorization': `Bearer ${data.accessToken}`
                }
            });

            return response.status;
        }
    },
    getters: {
        getPlayerData: state => { return state.playerData },
        getPlayerLeaderboard: state => { return state.playerLeaderboard },
        getPlayerStats: state => { return state.playerStats }
    }
}