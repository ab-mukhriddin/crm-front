<script setup>
import { reactive, ref } from 'vue';
import FormInput from '../../tags/FormInput.vue';
import { useCreateUser } from '@/stores/user/createUser';
import { useFetchUsers } from '@/stores/user/getUsers';



let user = reactive({
    givenName: "",
    email: "",
    password: ""
})

function create(){
    useCreateUser().userCreate(user)
    .then(()=>{
        user.givenName = "",
        user.email = "",
        user.password = ""
    })
    .catch(()=> {

    })
}

</script>
<template>
    <div class="modal fade" 
         id="userCreateModal" 
         data-bs-keyboard="false" 
         tabindex="-1" 
         aria-labelledby="staticBackdropLabel" 
         aria-hidden="true"
         style="background-color:">
         
        <div class="modal-dialog modal-dialog-centered" >
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title poppins-semibold" id="staticBackdropLabel"
                    style="font-size: 13px; color: #171717;">Foydalanuvchi ma’lumotlarini kriting</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <FormInput v-model="user.givenName" input-form="createUserName" label-name="Ism*" input-name="Lindsey Stroud"/>
                    <FormInput v-model="user.email" input-form="createUserEmail" label-name="Email*" input-name="lindsey.stroud@gmail.com"/>
                    <FormInput v-model="user.password" input-form="createUserPassword" label-name="Parol*" input-name="45638764583"/>
                </div>
                <div @click="create()" class="modal-footer">
                    <button type="button" 
                            class="btn btn-primary"
                            data-bs-dismiss="modal" 
                            aria-label="Close">Qo’shish</button>
                </div>
    </div>
    </div>
    </div>
</template>

<style>
</style>