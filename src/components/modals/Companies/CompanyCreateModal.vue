<script setup>
import { reactive, ref } from 'vue';
import FormInput from '../../tags/FormInput.vue';
import { useCreateCompany } from '@/stores/comany/createCompany';




let company = reactive({
    name: "",
    email: "",
    password: ""
})

function create(){
    useCreateCompany().companyCreate(company)
    .then(() => {
        company.name = ""
        company.email = ""
        company.password = ""
    })
    .catch()
}

</script>
<template>
    <div class="modal fade" 
         id="companyCreateModal" 
         data-bs-keyboard="false" 
         tabindex="-1" 
         aria-labelledby="staticBackdropLabel" 
         aria-hidden="true"
         style="background-color:">
         
        <div class="modal-dialog modal-dialog-centered" >
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title poppins-semibold" id="staticBackdropLabel"
                    style="font-size: 13px; color: #171717;">Kampaniya ma'lumotlarini kriting</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <FormInput v-model="company.name" 
                               input-form="createCompanyName" 
                               label-name="Kampaniya nomi*" 
                               input-name=""/>
                    <FormInput v-model="company.email" 
                               input-form="createCompanyEmail" 
                               label-name="Email*" 
                               input-name=""/>
                    <FormInput v-model="company.password" 
                               input-form="createCompanyPassword" 
                               label-name="Parol*" 
                               input-name=""/>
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