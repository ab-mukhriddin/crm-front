<script setup>
import SearchInput from '@/components/tags/SearchInput.vue';
import SearchInputDate from '../tags/SearchInputDate.vue';
import { useFetchClients } from '@/stores/client/getClients.js';


const clientsSore = useFetchClients()
const searchClientToUpdateAt = (val) => { 
    if (val.start && val.end) {
        const formatForAPI = (date) => {
            const year = date.getFullYear()
            const month = (date.getMonth() + 1).toString().padStart(2, '0')
            const day = date.getDate().toString().padStart(2, '0')
            return `${year}-${month}-${day}`
        }
        const start = new Date(val.start)
        const end = new Date(val.end)
        end.setDate(end.getDate() + 1)

        const startStr = formatForAPI(start)
        const endStr = formatForAPI(end)
        
        const url =  `?updatedAt[after]=${startStr}&updatedAt[before]=${endStr}`
        clientsSore.getClients(url)
    }
}


const searchClientToName = (val) => {
    clientsSore.getClients(`?givenName=${val}`)
}

const searchClientToEmail = (val) => {
    clientsSore.getClients(`?email=${val}`)
}

const searchClientToPassword = (val) => {
    clientsSore.getClients(`?password=${val}`)
}

const searchClientToCompany = (val) => {
    clientsSore.getClients(`?company=${val}`)
}

</script>

<template>
    <div class="row ms-3 mt-3 me-3">
        
        <div class="col-2 ps-3 pe-0">
            <SearchInput @enter="searchClientToName" placeholder="Mijozlar  qidirish" />
        </div>
        <div class="col-2 ps-3 pe-0">
            <SearchInput @enter="searchClientToEmail" placeholder="Email qidirish" />
        </div>
        <div class="col-2 ps-3 pe-0">
            <SearchInput @enter="searchClientToPassword" placeholder="Parol qidirish" />
        </div>
        <div class="col-2 ps-3 pe-0">
            <SearchInput @enter="searchClientToCompany" placeholder="Ishlash joyini qidirish" />
        </div>
        <div class="col-2 ps-3 pe-0">
            <SearchInputDate placeholder="So’ngi faollikni qidirish" @change="searchClientToUpdateAt"/>
            <!-- <SearchInput input-type="date" placeholder="So’ngi faollikni qidirish" />  -->
        </div>
    </div>
</template>

<style scoped>

</style>