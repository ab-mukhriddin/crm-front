<script setup>
defineProps({
    textButton: {
        type: String,
        required: true
    }
})

</script>

<template>
    <div class="row m-0">
        <div class="d-flex justify-content-end ms-4 pe-4" style="background-color: #fff;">
            <button class="btn btn-primary m-3 poppins-regular">
                <span style="font-size: 13px;">{{textButton}}</span>
            </button>
        </div>
    </div>
</template>

<style>

</style>