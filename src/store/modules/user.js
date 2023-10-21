import Api from "@/services/api";

export default {
    namespaced: true,
    state: {},
    mutations: {},
    actions: {
        async submitHostRating({commit}, data) {
            try {
                let body = JSON.stringify({
                    rating: data.rating
                });
    
                let response = await Api().post(`users/${data.hostId}/${data.matchId}/rating`, body);
                return (response.status == 204) ? true : false;
            } catch(ex) { return false; }
        }
    },
    getters: {}
}