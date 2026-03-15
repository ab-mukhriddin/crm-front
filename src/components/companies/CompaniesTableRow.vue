<script setup>
    import { useFetchCompanies } from '@/stores/comany/getCompanies';
    import DeleteIcon from './../icons/DeleteIcon.vue';
    import UpdateIcon from './../icons/UpdateIcon.vue';
    import { computed } from 'vue';
    import DeleteModal from '../modals/DeleteModal.vue';
    import { ref } from 'vue';

    let selectedCompanyId = ref(null)

    useFetchCompanies().companiesGet()
    const companies = computed(() => useFetchCompanies().state.companies)

    function openDeleteModal(id){
        selectedCompanyId.value = id
    }
</script>

<template>
    <div class="row ms-3 ps-3 mt-4">
        <table class="table shadow-sm" >
            <thead class="poppins-regular">
                <tr>
                    <td>Kompaniya nomi</td>
                    <td>Email</td>
                    <td>Parol</td>
                    <td>So’ngi faollik</td>
                    <td></td>
                    <td></td>
                </tr>
            </thead>
            <tbody>
                <tr v-for="value in companies" :key="value.id">
                    <td>
                        <img src="./../../../public/image/2.png" 
                                class="rounded-circle" 
                                alt="..." 
                                style="width:30px; height:30px; object-fit:cover;">
                        <span class="ms-3 fontsize15px poppins-medium">
                            {{ value.name }}
                        </span>
                    </td>
                    <td>{{ value.email }}</td>
                    <td>{{ value.password }}</td>
                    <td>{{ value.updatedAt }}</td>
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
                                data-bs-target="#deleteModal">
                            <DeleteIcon />
                        </button>
                    </td>
                </tr>
                
            </tbody>
        </table>
        <DeleteModal :delet-id="selectedCompanyId" what-delet="company"/>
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