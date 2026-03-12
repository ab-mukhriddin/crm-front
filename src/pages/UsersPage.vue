<script setup>
import HeaderRow from '@/components/HeaderRow.vue';
import SearchRow from '@/components/SearchRow.vue';
import TableRow from '@/components/TableRow.vue';
import DeleteModal from '@/components/modals/DeleteModal.vue';
import UserUpdateModal from '@/components/modals/Users/UserUpdateModal.vue';



</script>

<template>
    <HeaderRow text-button="Foydalanuvchi qo’shish"/>
    <SearchRow search-name="Foydalanuvchi qidirish" 
                search-email="Email qidirish" 
                search-password="Parol qidirish" 
                serach-data="So’ngi faollikni qidirish" />
    <TableRow />
    <UserUpdateModal />
    <DeleteModal />
</template>

<style scoped>
    
</style>
