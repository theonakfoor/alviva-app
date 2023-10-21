import Api from "@/services/api";

export default {
    namespaced: true,
    state: {},
    mutations: {},
    actions: {
        async listRecaps({commit}, data) {
            try {    
                let response = await Api().get(`recaps?offset=${data.offset}`);
                return response.data;
            } catch(ex) { return false; }
        },
        async fetchRecaps({commit}, data) {
            try {
                let body = JSON.stringify({
                    recapIDs: Array.isArray(data.ids) ? data.ids : [data.ids]
                });
                let response = await Api().post(`recaps`, body);
                return response.data;
            } catch(ex) { return false; }
        }
    },
    getters: {}
}