<script setup>

import HeaderRow from '@/components/HeaderRow.vue';
import DeleteModal from '@/components/modals/DeleteModal.vue';
import SearchRow from '@/components/SearchRow.vue';
import TableRow from '@/components/TableRow.vue';



</script>

<template>
    <HeaderRow text-button="Kompaniya qo’shish"/>
    <SearchRow search-name="Kompaniya  qidirish" 
                search-email="Email qidirish" 
                search-password="Parol qidirish" 
                serach-data="So’ngi faollikni qidirish" />
    <TableRow />
    <DeleteModal />
</template>

<style scoped>
    
</style>
