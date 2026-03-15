<script setup>
import HeaderRow from '@/components/HeaderRow.vue';
import SearchRow from '@/components/SearchRow.vue';

import ClientsTableRow from '@/components/clients/ClientsTableRow.vue';
import DeleteModal from '@/components/modals/DeleteModal.vue';



</script>

<template>
    <HeaderRow text-button="Mijozlar qo’shish" modal-name="clientCreateModal"/>
    <SearchRow search-name="Mijozlar qidirish" 
                search-email="Email qidirish" 
                search-password="Parol qidirish" 
                serach-data="So’ngi faollikni qidirish" />
    <ClientsTableRow />
    <DeleteModal />
</template>

<style scoped>
    
</style>
