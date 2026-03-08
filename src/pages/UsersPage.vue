<script setup>
import SaidbarRow from '@/components/SaidbarRow.vue';
import HeaderRow from '@/components/HeaderRow.vue';
import SearchRow from '@/components/SearchRow.vue';
import TableRow from '@/components/TableRow.vue';



</script>

<template>
    <div class="container-fluifd bg-light">
        <div class="d-flex">
            <SaidbarRow />
            <div class="content flex-grow-1">
                <HeaderRow text-button="Foydalanuvchi qo’shish"/>
                <SearchRow search-name="Foydalanuvchi qidirish" 
                           search-email="Email qidirish" 
                           search-password="Parol qidirish" 
                           serach-data="So’ngi faollikni qidirish" />
                <TableRow />
            </div>
        </div>
    </div>
</template>

<style scoped>
    
</style>
