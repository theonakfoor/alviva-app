import axios from 'axios';

export default () => {

    return axios.create({
        baseURL: `https://beta.api.playalviva.com`,
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        }
    });
    
}