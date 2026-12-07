<script setup lang="ts">
const emit = defineEmits<{
  'openMenu': void
  'addPoint': void
}>()
</script>


<template>
    <div class="topBar">
        <button class="addPlayerButton" @click="emit('openMenu')">Add Player</button>
        <button @click="emit('addPoint')">give points</button>
    </div>
</template>

<style scoped>
.topBar {
    display: flex;
    justify-content: center;
    margin-bottom: 10px;
}

.addPlayerButton {
    z-index: 3;
    
}
button {
    margin-left: 10px;
    width: 200px;
}
</style>