<script setup>
import UserCreateModal from './modals/Users/UserCreateModal.vue';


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
            <button type="button" class="btn btn-primary m-3 poppins-regular" 
                    data-bs-toggle="modal" 
                    data-bs-target="#userCreateModal">
                <span style="font-size: 13px;">{{textButton}}</span>
            </button>
        </div>
        <UserCreateModal />
    </div>
</template>

<style>

</style>