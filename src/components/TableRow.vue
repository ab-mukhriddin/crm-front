<script setup>
    import DeleteIcon from './icons/DeleteIcon.vue';
    import UpdateIcon from './icons/UpdateIcon.vue';

    // defineProps({
    //     tableHeadName:{
    //         type: String,
    //         required: true
    //     },
    //     tableBodyName:{
    //         type: String,
    //         required: true
    //     },
    //     tableBodeEmail:{
    //         type: String,
    //         required: true
    //     },
    //     tableBodyPassword:{
    //         type: String,
    //         required: true
    //     },
    //     tableBodyData:{
    //         type: String,
    //         required: true
    //     }
        
    // })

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
                <tr>
                    <td>
                        <img src="./../../public/image/1.png" 
                                class="rounded-circle" 
                                alt="..." 
                                style="width:30px; height:30px; object-fit:cover;">
                        <span class="ms-3 fontsize15px poppins-medium">
                            Lindsey Stroud
                        </span>
                    </td>
                    <td>lindsey.stroud@gmail.com</td>
                    <td>12345678</td>
                    <td>5 minut oldin</td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#usersModal">
                            <UpdateIcon />
                        </button>
                    </td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#deleteModal">
                            <DeleteIcon />
                        </button>
                    </td>
                </tr>
                <tr>
                    <td>
                        <img src="./../../public/image/1.png" 
                                class="rounded-circle" 
                                alt="..." 
                                style="width:30px; height:30px; object-fit:cover;">
                        <span class="ms-3 fontsize15px poppins-medium">
                            Table text
                        </span>
                    </td>
                    <td>nicci.troiani@gmail.com</td>
                    <td>12345678</td>
                    <td>14 minut oldin</td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#usersModal">
                            <UpdateIcon />
                        </button>
                    </td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#deleteModal">
                            <DeleteIcon />
                        </button>
                    </td>
                </tr>
                <tr>
                    <td>
                        <img src="./../../public/image/1.png" 
                                class="rounded-circle" 
                                alt="..." 
                                style="width:30px; height:30px; object-fit:cover;">
                        <span class="ms-3 fontsize15px poppins-medium">
                            Lindsey Stroud
                        </span>
                    </td>
                    <td>lindsey.stroud@gmail.com</td>
                    <td>12345678</td>
                    <td>5 minut oldin</td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#usersModal">
                            <UpdateIcon />
                        </button>
                    </td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#deleteModal">
                            <DeleteIcon />
                        </button>
                    </td>
                </tr>
                <tr>
                    <td>
                        <img src="./../../public/image/1.png" 
                                class="rounded-circle" 
                                alt="..." 
                                style="width:30px; height:30px; object-fit:cover;">
                        <span class="ms-3 fontsize15px poppins-medium">
                            Lindsey Stroud
                        </span>
                    </td>
                    <td>lindsey.stroud@gmail.com</td>
                    <td>12345678</td>
                    <td>5 minut oldin</td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#usersModal">
                            <UpdateIcon />
                        </button>
                    </td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#deleteModal">
                            <DeleteIcon />
                        </button>
                    </td>
                </tr>
                <tr>
                    <td>
                        <img src="./../../public/image/1.png" 
                                class="rounded-circle" 
                                alt="..." 
                                style="width:30px; height:30px; object-fit:cover;">
                        <span class="ms-3 fontsize15px poppins-medium">
                            Lindsey Stroud
                        </span>
                    </td>
                    <td>lindsey.stroud@gmail.com</td>
                    <td>12345678</td>
                    <td>5 minut oldin</td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#usersModal">
                            <UpdateIcon />
                        </button>
                        
                    </td>
                    <td>
                        <button type="button" class="btn border-0 p-0" data-bs-toggle="modal" data-bs-target="#deleteModal">
                            <DeleteIcon />
                        </button>
                    </td>

                </tr>
            </tbody>
        </table>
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