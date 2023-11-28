import axios from 'axios';

export default () => {

    return axios.create({
        baseURL: `https://api.playalviva.com`,
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        }
    });
    
}