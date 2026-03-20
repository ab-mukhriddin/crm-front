<script setup>
import FormInput from '../../tags/FormInput.vue';
const {deletId, whatDelet} = defineProps({
    deletId: Number,
    whatDelet: String
})
</script>

<template>
    <div class="modal fade" 
         id="usersModal" 
         data-bs-keyboard="false" 
         tabindex="-1" 
         aria-labelledby="staticBackdropLabel" 
         aria-hidden="true"
         style="background-color:">
         
        <div class="modal-dialog modal-dialog-centered" >
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title poppins-semibold" id="staticBackdropLabel"
                    style="font-size: 13px; color: #171717;">Foydalanuvchi ma’lumotlarini o’zgartirish</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">   
                    <FormInput input-form="updateName" label-name="Ism*" input-name="Lindsey Stroud"/>
                    <FormInput input-form="updateEmail" label-name="Email*" input-name="lindsey.stroud@gmail.com"/>
                    <FormInput input-form="updatePassword" label-name="Parol*" input-name="45638764583"/>  
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-primary">Qo’shish</button>
                </div>
    </div>
    </div>
    </div>
</template>

<style>
</style>