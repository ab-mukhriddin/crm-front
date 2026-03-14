<script setup>
    defineProps({
        labelName: {
            type: String,
            required: true
        },
        inputName: {
            type: String,
            required: true
        },
        inputType: {
            type: String,
            default: 'text'
        },
        inputForm: {
            type: String,
            required: true
        },
        modelValue: String
    })

    defineEmits(['update:modelValue'])
</script>

<template>
    <label :for="inputForm" class="form-label">{{labelName}}</label>
    <input :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" :type="inputType" :id="inputForm" class="form-control mb-3" :placeholder="inputName">
</template>

<style>

</style>