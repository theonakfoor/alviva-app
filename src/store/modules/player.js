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

            let response = await Api().get(`players/leaderboards?statType=${data.statType}&offset=${data.offset}`);

            commit('SET_PLAYER_LEADERBOARD', response.data)
            return response.data;

        },
        async getPlayerStatsById({commit}, data) {
            let response = await Api().get(`players/${data.playerId}/statistics`);

            commit('SET_PLAYER_STATS', response.data)
            return response.data;
        }
    },
    getters: {
        getPlayerData: state => { return state.playerData },
        getPlayerLeaderboard: state => { return state.playerLeaderboard },
        getPlayerStats: state => { return state.playerStats }
    }
}