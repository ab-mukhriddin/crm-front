<script setup>
import { reactive, watch } from 'vue';
import FormInput from '../../tags/FormInput.vue';
import { useUpdateCompany } from '@/stores/comany/updateCompany.js';

const {companyDate} = defineProps({
    companyDate: {
        type: Object,
        required: true
    }
})

const company = reactive({
    name: '',
    email: '',
    createdAt: '',
    password: '',
    updatedAt: ''
})

function forDate(diff){
    const now = new Date()

    // PHP sozlamasida timzone Berlinda bo'lgni uchun berlinda vaqt +1UTC Moskvada esa +3UTC farqi 2 farqi 120 minut
    
    const date = new Date(now.getTime() - (120*60*1000))
    console.log(diff)
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}T${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
}

watch(() => companyDate, (newCompany) => {
    if (newCompany) {
        company.name = newCompany.name || ''
        company.email = newCompany.email || ''
        company.createdAt = newCompany.createdAt || ''
        company.password = newCompany.password || ''
        

    }
}, { immediate: true, deep: true })

function update(){
    const diff = new Date(company.createdAt).getTimezoneOffset()
    company.updatedAt = forDate(company.createdAt)
    useUpdateCompany().updateCompany(company, companyDate.id)
}


</script>
<template>
    <div class="modal fade" 
         id="companyUpdateModal" 
         data-bs-keyboard="false" 
         tabindex="-1" 
         style="background-color:">
         
        <div class="modal-dialog modal-dialog-centered" >
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title poppins-semibold"
                    style="font-size: 13px; color: #171717;">Kampaniya ma'lumotlarini kriting</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <FormInput v-model="company.name" 
                               input-form="updateCompanyName" 
                               label-name="Kampaniya nomi*" 
                               input-name=""/>
                    <FormInput v-model="company.email" 
                               input-form="updateCompanyEmail" 
                               label-name="Email*" 
                               input-name=""/>
                    <FormInput v-model="company.password" 
                               input-form="updateCompanyPassword" 
                               label-name="Parol*" 
                               input-name=""/>
                </div>
                <div @click="update()" class="modal-footer">
                    <button type="button" 
                            class="btn btn-primary"
                            data-bs-dismiss="modal" 
                            aria-label="Close">O'zgartirish</button>
                </div>
    </div>
    </div>
    </div>
</template>

<style>
</style>