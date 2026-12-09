<script setup lang="ts">
const emit = defineEmits<{
  'openMenu': []
  'addPoint': []
  'save': []
  'load': []
}>()
</script>


<template>
    <div class="topBar">
        <button class="addPlayerButton" @click="emit('openMenu')">Add Player</button>
        <button @click="emit('addPoint')">give points</button>
        <button @click="emit('save')">Save</button>
        <button @click="emit('load')">Load</button>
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