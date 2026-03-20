<script setup>
import SearchInput from '@/components/tags/SearchInput.vue';
import SearchInputDate from '../tags/SearchInputDate.vue';
import { useFetchUsers } from '@/stores/user/getUsers';


const usersStore = useFetchUsers()
const searchUserToUpdateAt = (val) => { 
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
        
        const url = `?updatedAt[after]=${startStr}&updatedAt[before]=${endStr}`
        usersStore.usersGet(url)
    }
}


const searchUserToName = (val) => {
    usersStore.usersGet(`?givenName=${val}`)
}

const searchUserToEmail = (val) => {
    usersStore.usersGet(`?email=${val}`)
}

const searchUserToPassword = (val) => {
    usersStore.usersGet(`?password=${val}`)
}
</script>

<template>
    <div class="row ms-3 mt-3 me-3">
        
        <div class="col-3 ps-3 pe-0">
            <SearchInput @enter="searchUserToName" placeholder="Foydalanuvchi qidirish" />
        </div>
        <div class="col-3 ps-3 pe-0">
            <SearchInput @enter="searchUserToEmail" placeholder="Email qidirish" />
        </div>
        <div class="col-3 ps-3 pe-0">
            <SearchInput @enter="searchUserToPassword" placeholder="Parol qidirish" />
        </div>
        <div class="col-3 ps-3 pe-0">
            <SearchInputDate placeholder="So’ngi faollikni qidirish" @change="searchUserToUpdateAt"/>
            <!-- <SearchInput input-type="date" placeholder="So’ngi faollikni qidirish" /> -->
        </div>
    </div>
</template>

<style scoped>

</style>