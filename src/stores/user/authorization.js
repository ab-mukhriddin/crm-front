import axios from "axios";
import { defineStore } from "pinia";


export const useAuthorization = defineStore('authorization', () => {
    
    function userAuth(data){
        return new Promise((resolve, reject) => {
            axios.post('http://localhost:8880/api/users/auth', data)
            .then((res) => {
                localStorage.setItem('token', res.data.token)
                resolve();
            })
            .catch(() => {
                reject();
            })
        })
    }
    return {userAuth}
})