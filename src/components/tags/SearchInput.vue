<script setup>
defineProps({
    placeholder: {
        type: String,
        required: true
    }
})

</script>

<template>
    <div class="input-group flex-nowrap shadow-sm">
        <span class="btn input-group-text rounded-0 border border-0" 
              id="addon-wrapping" 
              style="background-color: #fff;">
            <svg xmlns="http://www.w3.org/2000/svg" 
                 width="14" 
                 height="14" 
                 fill="currentColor" 
                 class="bi bi-search" 
                 viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 
                         1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
</svg>
        </span>
        <input type="text" class="form-control rounded-0 border border-0 fontsize12px" :placeholder="placeholder" aria-describedby="addon-wrapping">
    </div>
    
</template>

<style scoped>
    input::placeholder {
  color: #90A0B7;
  font-size: 12px;
}
</style>