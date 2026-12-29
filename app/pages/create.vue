<script lang="ts" setup>
import { FetchError } from 'ofetch';

const errorMessage = ref("");
const loading = ref(false);
const taskName = ref("");

async function OnSubmit() {
    if(!taskName.value.trim()) {
        errorMessage.value = "task is required";
        return;
    }
    try {
        loading.value = true;
        errorMessage.value = "";
        const result = await $fetch('/api/task', {
        method: "POST",
        body: {
            title: taskName.value,
        },
        });
        navigateTo({
            name: 'tasks-id',
            params: {
                id: result.id
            },
        });
    } catch(e) {
        const error = e as FetchError;
        errorMessage.value = error.statusText || "unknown error";
        
    }
    loading.value = false;
    
    
}



</script>




<template>
    <article v-if="loading" aria-busy></article>
    <article class="error" v-else-if="errorMessage"> {{ errorMessage }}</article>
    <form @submit.prevent="OnSubmit">
        <label>
            Task
            <input
            v-model="taskName"
            name="title">
        </label>
        <div class="button-container">
            <button>Create</button>
        </div>
    </form>
</template>