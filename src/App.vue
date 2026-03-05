<script setup>
import UsersIcon from './components/icons/UsersIcon.vue';
import ClientsIcon from './components/icons/ClientsIcon.vue';
import CompaniesIcon from './components/icons/CompaniesIcon.vue';
import SettingsIcon from './components/icons/SettingsIcon.vue';
import MenuIcon from './components/icons/MenuIcon.vue';
import { ref } from 'vue';

const isCollapsed = ref(false)

const toggleMenu = () => {
  isCollapsed.value = !isCollapsed.value
}
</script>

<template>
    <div class="container-fluifd bg-light">
        <div class="row">
            <!-- saidbar -->
            <div class="col-sm-6 col-md-4 col-lg-3 sidebar
                        d-flex flex-column 
                        vh-100 p-0 m-0"
                 :class="{ collapsed: isCollapsed }" 
                 style="background-color: #fff;">

                <div class="col-12 navbar-brand border-bottom ps-5 py-3">
                    <span v-if="!isCollapsed" class="fs-3 text-primary">Kadirov</span> 
                    <span class="fs-3 text-primary"> Inc</span>
                </div>

                <!-- Foydalanuvchi kartasi -->
                <div class="row align-items-center me-auto my-5 ms-5">
                    <div class="col-4 p-0 ">
                        <img src="./../public/image/1.png" 
                         class="rounded-circle" 
                         alt="..." 
                         style="width:60px; height:60px; object-fit:cover;">
                    </div>
                    <div v-if="!isCollapsed" class="col-8 p-0 ">
                        <span class="">Satorova S.S.  </span> <span> user@mail.com </span>
                    </div>
                </div>
                <!-- Navigatsiya -->
                <ul class="navbar-nav me-auto mx-5">
                    <li class="nav-item">
                        <a href="" class="nav-link ">
                            <UsersIcon />
                            <span v-if="!isCollapsed" class="ms-2">Foydalanuvchi qo’shish</span> 
                    </a>
                    </li>
                    <li>
                        <a href="" class="nav-link">
                            <CompaniesIcon />
                            <span v-if="!isCollapsed" class="ms-2">Kompaniyalar</span> 
                    </a>
                    </li>
                    <li class="">
                        <a href="" class="nav-link">
                            <ClientsIcon />
                            <span v-if="!isCollapsed" class="ms-2">Mijozlar</span>
                    </a>
                    </li>
                    <li class="">
                        <a href="" class="nav-link">
                            <SettingsIcon />
                            <span v-if="!isCollapsed" class="ms-2">Sozlamalar</span> 
                    </a>
                    </li>
                </ul>

                <!-- Menyu ochish yopish-->
                <div class="row mt-auto me-auto m-5">
                    <div class="col-12 p-0">
                        <a class="nav-link" href=""
                        @click.prevent="toggleMenu">
                        <MenuIcon />
                        <span v-if="!isCollapsed" class="ms-2">Menyuni yopish</span> 
                    </a> 
                    </div>
                </div>
                 
            </div>
            <!-- content -->
            <div class="col-sm-6 col-md-8 col-lg-9">
                <div class="vh-100">

                </div>
                <div class="vh-100">

                </div>
            </div>
        </div>
    </div>
  
</template>

<style scoped>
    .sidebar{
max-width:260px;
transition:0.3s;
}

.sidebar.collapsed{
min-width: 90px;
}
</style>
