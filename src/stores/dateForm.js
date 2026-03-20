import { defineStore } from "pinia";
import { ref } from "vue";


export const useDateForm = defineStore('dateForm', () => {

    const state = ref(null)

    function dateForm(data){
        const dateNow = new Date()
        const dateUpdate = new Date(data);

        let deltaDtae = dateNow - dateUpdate

        state.value = deltaDtae
    }

    return {dateForm, state}
})