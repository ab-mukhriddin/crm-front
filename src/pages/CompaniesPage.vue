<script setup>

import CompaniesTableRow from '@/components/companies/CompaniesTableRow.vue';
import HeaderRow from '@/components/HeaderRow.vue';
import DeleteModal from '@/components/modals/DeleteModal.vue';
import SearchRow from '@/components/SearchRow.vue';




</script>

<template>
    <HeaderRow text-button="Kompaniya qo’shish" modal-name="companyCreateModal"/>
    <SearchRow search-name="Kompaniya  qidirish" 
                search-email="Email qidirish" 
                search-password="Parol qidirish" 
                serach-data="So’ngi faollikni qidirish" />
    <CompaniesTableRow />
    <DeleteModal />
</template>

<style scoped>
    
</style>
