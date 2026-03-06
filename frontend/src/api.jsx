import axios from 'axios'

const api = axios.create({
    baseURL: 'http://usersservice.localhost:81/api/users',
});

export const checkAuth = async() =>{

    try{
        const response = await api.get('/showLogged');
        console.log(response.data.username);
        console.log(response.data.role);
        return response.data;
    }
    catch(error){
        console.error("Authentification check failed: ",error);
        return null;
    }
}
