<script setup>
    defineProps({
        labelName: {
            type: String,
            required: true
        },
        inputName: {
            type: String,
            required: true
        }
    })
</script>

<template>
    <label for="inputForm" class="form-label">{{labelName}}</label>
    <input type="text" id="inputForm" class="form-control mb-3" :placeholder="inputName">
</template>

<style>

</style>