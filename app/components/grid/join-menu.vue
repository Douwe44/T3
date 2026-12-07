<script lang="ts" setup>

const availableColors: playerColor[] = [
    {name: 'orange', hex: '#ffae42'},
    {name: 'blue', hex: '#082567'},
    {name: 'piss', hex: '#eef500'},
    {name: 'namknirb', hex: '#4c2673'},
    {name: 'greenpiss', hex: '#33e702'},
    {name: 'pink', hex: '#fdc3ca'},
    {name: 'kkk', hex: '#fffcfa'},
    {name: 'red', hex: '#c70909'}
];

const props = defineProps<{
    joinMenuVisible: boolean
}>();

const emit = defineEmits<{
  addPlayer: [player]
}>();

const name = ref("");
const error = ref("");
const selectedColor = ref<playerColor | null>(null)



function playerSubmitted() {
  if (name.value.trim() && selectedColor.value != null) {
    emit("addPlayer", {name: name.value.trim(), hp: 3, range: 1, points: 0, color: selectedColor.value?.hex});
    name.value = "";
    console.log("playersubmitted");
    
  } else {
    error.value = "Task or color cannot be empty!";
    console.log("playernotsubmitted");
  }
}
</script>


<template>
    <div v-if="joinMenuVisible" class="joinMenuContainer">
        <div class="joinMenu">
            <form class="item" @submit.prevent="playerSubmitted">
                <label>
                    Name
                    <input
                        v-model="name"
                        name="name"
                        :aria-invalid="!!error || undefined"
                        @input="error = ''"
                    >
                    <small v-if="error" id="invalid-helper">
                        {{ error }}
                    </small>
                </label>
                <label class="item" for="choose-color">Color</label>
                <select v-model="selectedColor" class="item" name="colors" id="choose-color">
                    <option v-for="color in availableColors" :value="color">{{ color.name }}</option>
                </select>
                <button class="joinButton">join</button>
            </form>
        </div>
    </div>
</template>

<style scoped>
.joinMenuContainer{
    position: absolute;
    left: 0;
    z-index: 2;
    width: 100%;;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.joinMenu{
    width: 500px;
    height: 400px;
    background-color: #002f63;
    border-radius: 15px;
    padding: 10px;
}


.joinButton {
    width: 100%;
    margin-top: 20px;
}

</style>