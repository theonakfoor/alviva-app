import Api from "@/services/api";

export default {
    namespaced: true,
    state: {},
    mutations: {},
    actions: {
        async logVisitByIP({commit}, data) {

            let body = JSON.stringify({
                ipAddress: data.ipAddress,
                state: data.location
            });

            let response = await Api().post(`visitors`, body);
            return (response.status == 200) ? true : false;
            
        }
    },
    getters: {}
}