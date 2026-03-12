<script setup>
import SaidbarRow from '@/components/SaidbarRow.vue';

</script>

<template>
    <div class="container-fluifd bg-light">
        <div class="d-flex">
            <SaidbarRow />
            <div class="content flex-grow-1">
                <router-view/>
            </div>
        </div>
    </div>

</template>

<style scoped>

</style>