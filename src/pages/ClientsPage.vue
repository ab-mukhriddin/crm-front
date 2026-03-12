<script setup>
import SaidbarRow from '@/components/SaidbarRow.vue';
import HeaderRow from '@/components/HeaderRow.vue';
import SearchRow from '@/components/SearchRow.vue';
import TableRow from '@/components/TableRow.vue';
import DeleteModal from '@/components/modals/DeleteModal.vue';



</script>

<template>
    <HeaderRow text-button="Mijozlar qo’shish"/>
    <SearchRow search-name="Mijozlar qidirish" 
                search-email="Email qidirish" 
                search-password="Parol qidirish" 
                serach-data="So’ngi faollikni qidirish" />
    <TableRow />
    <DeleteModal />
</template>

<style scoped>
    
</style>
