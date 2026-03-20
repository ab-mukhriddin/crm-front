<script setup>
import { computed, ref } from 'vue';
import DeleteIcon from './../icons/DeleteIcon.vue';
import UpdateIcon from './../icons/UpdateIcon.vue';
import { useFetchClients } from '@/stores/client/getClients';
import DeleteModal from '../modals/DeleteModal.vue';
import { useDateForm } from '@/stores/dateForm';

    const storeFormDate = useDateForm()

    const selectedIdClient = ref(null)

    useFetchClients().getClients()
    const clients = computed(() => useFetchClients().state.clients)

    function openDeleteModal(id){
        selectedIdClient.value = id
    }

</script>

<template>
    <div class="row ms-3 ps-3 mt-4">
        <table class="table shadow-sm" >
            <thead class="poppins-regular">
                <tr>
                    <td >Foydalanuvchilar</td>
                    <td>Email</td>
                    <td>Parol</td>
                    <td>Ishlash joyi</td>
                    <td>So’ngi faollik</td>
                    <td></td>
                    <td></td>
                </tr>
            </thead>
            <tbody>
                <tr v-for="value in clients" :key="value.id">
                    <td>
                        <img src="./../../../public/image/1.png" 
                                class="rounded-circle" 
                                alt="..." 
                                style="width:30px; height:30px; object-fit:cover;">
                        <span class="ms-3 fontsize15px poppins-medium">
                            {{value.givenName}}
                        </span>
                    </td>
                    <td> {{ value.email }} </td>
                    <td> {{ value.password }} </td>
                    <td> {{ value.companyName }} </td>
                    <td> {{storeFormDate.dateForm(value.updatedAt)}} </td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#usersModal">
                            <UpdateIcon />
                        </button>
                    </td>
                    <td>
                        <button @click="openDeleteModal(value.id)" 
                                type="button" class="btn border-0 p-0" 
                                data-bs-toggle="modal" 
                                data-bs-target="#deleteModal">
                            <DeleteIcon />
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>
        <DeleteModal what-delet="client" :delet-id="selectedIdClient" />
    </div>
</template>

<style scoped>
thead td{
    font-size: 13px;
    color: #334D6E;
}
tbody td{
    font-size: 13px;
    color: #707683;
}
</style>