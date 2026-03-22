<script setup>
import SearchInput from '@/components/tags/SearchInput.vue';
import { useFetchCompanies } from '@/stores/comany/getCompanies.js';
import SearchInputDate from '../tags/SearchInputDate.vue';


const companiesStore = useFetchCompanies()
const searchCompanyToUpdateAt = (val) => { 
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
        companiesStore.companiesGet(url)
    }
}


const searchCompanyToName = (val) => {
    companiesStore.companiesGet(`?name=${val}`)
}

const searchCompanyToEmail = (val) => {
    companiesStore.companiesGet(`?email=${val}`)
}

const searchCompanyToPassword = (val) => {
    companiesStore.companiesGet(`?password=${val}`)
}
</script>

<template>
    <div class="row ms-3 mt-3 me-3">
        
        <div class="col-3 ps-3 pe-0">
            <SearchInput @enter="searchCompanyToName" placeholder="Kompaniya  qidirish" />
        </div>
        <div class="col-3 ps-3 pe-0">
            <SearchInput @enter="searchCompanyToEmail" placeholder="Email qidirish" />
        </div>
        <div class="col-3 ps-3 pe-0">
            <SearchInput @enter="searchCompanyToPassword" placeholder="Parol qidirish" />
        </div>
        <div class="col-3 ps-3 pe-0">
            <SearchInputDate placeholder="So’ngi faollikni qidirish" @change="searchCompanyToUpdateAt"/>
            <!-- <SearchInput input-type="date" placeholder="So’ngi faollikni qidirish" /> -->
        </div>
    </div>
</template>

<style scoped>

</style>