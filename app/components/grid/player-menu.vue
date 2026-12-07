<script lang="ts" setup>
const props = defineProps<{
    playerMenuVisible: boolean
    playerAction: string
}>();

const emit = defineEmits<{
  exitPlayerMenu: [void]
  playerAction: [string]
}>();



</script>

<template>
    <div v-if="playerMenuVisible" class="playerMenuContainer">
        <div class="button-container">
            <button @click="$emit('playerAction', 'move')" :class="{contrast: props.playerAction === 'move'}">Move (1)</button>
            <button @click="$emit('playerAction', 'shoot')" :class="{contrast: props.playerAction === 'shoot'}">Shoot (1)</button>
            <button @click="$emit('playerAction', 'donate')" :class="{contrast: props.playerAction === 'donate'}">Donate (1)</button>
            <button @click="$emit('playerAction', 'growRange')" :class="{contrast: props.playerAction === 'growRange'}">Grow range (2)</button>
            <button @click="$emit('exitPlayerMenu')">exit</button>
        </div>
    </div>
</template>

<style scoped>
.playerMenuContainer{
    position: absolute;
    left: 0;
    width: 100%;;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
}

.button-container {
    position: fixed;
    display: grid;
    grid-auto-flow: column;
    bottom: 10%;
    left: 30%;
    gap: 1%;
}

button{
    z-index: 3;
    pointer-events: auto;
}




</style>