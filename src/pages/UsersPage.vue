<script setup>
import HeaderRow from '@/components/HeaderRow.vue';
import SearchRow from '@/components/SearchRow.vue';

import UserUpdateModal from '@/components/modals/Users/UserUpdateModal.vue';
import UserTableRow from '@/components/users/UserTableRow.vue';



</script>

<template>
    <HeaderRow text-button="Foydalanuvchi qo’shish" modal-name="userCreateModal"/>
    <SearchRow search-name="Foydalanuvchi qidirish" 
                search-email="Email qidirish" 
                search-password="Parol qidirish" 
                serach-data="So’ngi faollikni qidirish" />
    <UserTableRow />
    <UserUpdateModal />
    
    
</template>

<style scoped>
    
</style>
