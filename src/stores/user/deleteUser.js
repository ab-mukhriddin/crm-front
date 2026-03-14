import { client } from "@/plugins/axios";
import { defineStore } from "pinia";



export const useDeleteUser = defineStore('deleteUser', () => {

    function deleteUser(id){
        return new Promise((resolve, reject) => {
            client.delete(`users/${id}`)
            .then(()=>{
                resolve();
            })
            .catch(() => {
                reject();
            })

        })
    }
    return {deleteUser}
})