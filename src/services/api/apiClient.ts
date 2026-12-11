import axios from "axios";
import { tokenStorage } from "../storage/tokenStorage";


const apiClient =axios.create({
    baseURL:"http://localhost:5000/v1",
    timeout:10000,
    headers:{
        "Content-Type": "application/json",
    }
})


apiClient.interceptors.request.use(
   async (config)=>{
        const token=await tokenStorage.getToken();
        if(token){
            config.headers.Authorization=`Bearer ${token}`
        }

        return config;
    }
    ,(error)=>{
         return Promise.reject(error);
    })

export default apiClient;
