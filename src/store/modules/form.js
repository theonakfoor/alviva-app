import Api from "@/services/api";

export default {
    namespaced: true,
    state: {
        formData: {}
    },
    mutations: {
        SET_FORM_DATA(state, formData) {
            state.formData = formData;
        }
    },
    actions: {
        async getFormById({commit}, data) {

            let response = await Api().get(`forms/${data.formId}`);

            commit('SET_FORM_DATA', response.data)
            return response.data;
            
        }
    },
    getters: {
        getFormData: state => { return state.formData }
    }
}