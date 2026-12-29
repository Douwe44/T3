<script lang="ts" setup>

const { data: tasks, error, status } = await useFetch('/api/task', {lazy: true,});
</script>

<template>
    <div>
        <article v-if="status === 'pending'" aria-busy="true"/>
        <article class="error" v-else-if="error">
            {{ error.statusText }}
        </article>
        <div v-else>
            <article v-for="task in tasks" :key="task.id">
            {{ task.title }}
            <div class="button-container">
                <NuxtLink 
                    role="button"
                    :to="{ name: 'tasks-id', params: { id: task.id}}">
                    View
                </NuxtLink>
            </div>
        </article>
        </div>
    </div>
</template>