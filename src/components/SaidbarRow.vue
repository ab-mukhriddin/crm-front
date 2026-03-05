<script setup>
import UsersIcon from './icons/UsersIcon.vue';
import ClientsIcon from './icons/ClientsIcon.vue';
import CompaniesIcon from './icons/CompaniesIcon.vue';
import SettingsIcon from './icons/SettingsIcon.vue';
import MenuIcon from './icons/MenuIcon.vue';
import { ref } from 'vue';

const isCollapsed = ref(true)

const toggleMenu = () => {
  isCollapsed.value = !isCollapsed.value
}
</script>

<template>
    <div class="sidebar d-flex flex-column vh-100"
                 :class="{ collapsed: isCollapsed }" 
                 style="background-color: #fff;">

                <div class="navbar-brand border-bottom ps-5 py-3">
                    <span v-if="isCollapsed" class="fs-3 text-primary">Kadirov</span> 
                    <span class="fs-3 text-primary"> Inc</span>
                </div>

                <!-- Foydalanuvchi kartasi -->
                <div class="d-flex align-items-center my-5"
                    :class="!isCollapsed ? 'justify-content-center' : 'justify-content-start ms-5'">
                    
                        <img src="./../../public/image/1.png" 
                         class="rounded-circle" 
                         alt="..." 
                         style="width:60px; height:60px; object-fit:cover;">
                    <div v-if="isCollapsed" class="ms-3">
                        <span class="d-inline-block text-truncate" style="max-width: 160px;">
                            Kahramonov Kahramon
                        </span>
                        <span class="d-inline-block text-truncate text-muted" style="max-width: 160px;"> 
                            abuurakhimov_mukhriddin@gmail.com
                        </span>
                    </div>
                </div>
                <!-- Navigatsiya -->
                <ul class="navbar-nav px-5">
                    <li class="nav-item">
                        <a href="" class="nav-link d-flex align-items-center"
                                    :class="!isCollapsed ? 'justify-content-center' : 'justify-content-start'">
                            <UsersIcon />
                            <span v-if="isCollapsed" class="ms-2">Foydalanuvchilar</span> 
                    </a>
                    </li>
                    <li>
                        <a href="" class="nav-link d-flex align-items-center"
                                    :class="!isCollapsed ? 'justify-content-center' : 'justify-content-start'">
                            <CompaniesIcon />
                            <span v-if="isCollapsed" class="ms-2">Kompaniyalar</span> 
                    </a>
                    </li>
                    <li class="">
                        <a href="" class="nav-link d-flex align-items-center"
                                    :class="!isCollapsed ? 'justify-content-center' : 'justify-content-start'">
                            <ClientsIcon />
                            <span v-if="isCollapsed" class="ms-2">Mijozlar</span>
                    </a>
                    </li>
                    <li class="">
                        <a href="" class="nav-link d-flex align-items-center"
                                    :class="!isCollapsed ? 'justify-content-center' : 'justify-content-start'">
                            <SettingsIcon />
                            <span v-if="isCollapsed" class="ms-2">Sozlamalar</span> 
                    </a>
                    </li>
                </ul>

                <!-- Menyu ochish yopish-->
                <div class="mt-auto px-5 pb-4">
                    
                        <a href="" class="nav-link d-flex align-items-center"
                                   :class="!isCollapsed ? 'justify-content-center' : 'justify-content-start'"
                        @click.prevent="toggleMenu">
                        <MenuIcon />
                        <span v-if="isCollapsed" class="ms-2">Menyuni yopish</span> 
                    </a> 
                    
                </div>
                 
            </div>
</template>

<style scoped>
    .sidebar{
        max-width:300px;
        transition:0.3s;
    }

    .sidebar.collapsed{
        min-width: 70px;
    }
</style>