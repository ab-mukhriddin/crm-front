<script setup>
import { useFetchUsers } from '@/stores/user/getUsers';
import DeleteIcon from './../icons/DeleteIcon.vue';
import UpdateIcon from './../icons/UpdateIcon.vue';
import { computed } from 'vue';
import DeleteModal from '../modals/DeleteModal.vue';
import { ref } from 'vue';
import { useDateForm } from '@/stores/dateForm';


    const storeFormDate = useDateForm()

    const selectedUserId = ref(null)
    const storeFetchUsers = useFetchUsers()
    storeFetchUsers.usersGet()
    const users = computed(() => storeFetchUsers.state.users)
    function openDeleteModal(id){
        selectedUserId.value = id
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
                    <td>So’ngi faollik</td>
                    <td></td>
                    <td></td>
                </tr>
            </thead>
            <tbody>
                <tr v-for="value in users" :key="value.id">
                    <td>
                        <img src="./../../../public/image/1.png" 
                                class="rounded-circle" 
                                alt="..." 
                                style="width:30px; height:30px; object-fit:cover;">
                        <span class="ms-3 fontsize15px poppins-medium">
                            {{value.givenName}}
                        </span>
                    </td>
                    <td>{{value.email}}</td>
                    <td>{{value.password}}</td>
                    <td>{{storeFormDate.dateForm(value.updatedAt)}}</td>
                    <td>
                        <button type="button" 
                                class="btn border-0 p-0" 
                                data-bs-toggle="modal" 
                                data-bs-target="#usersModal">
                            <UpdateIcon />
                        </button>
                    </td>
                    <td>
                        <button @click="openDeleteModal(value.id)"
                                type="button" 
                                class="btn border-0 p-0" 
                                data-bs-toggle="modal" 
                                data-bs-target="#deleteModal"
                                :key="value.id">
                            <DeleteIcon />
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>
        <DeleteModal :delet-id="selectedUserId" what-delet="user"/>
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