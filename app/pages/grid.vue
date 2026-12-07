<script lang="ts" setup>

const SIZE = 14;
const cells = ref<cell[]>([])
const playerList = ref<player[]>([])
const joinMenuVisible = ref(false);
const playerMenuVisible = ref(false);
const playerAction = ref("idle")
const selectedCell = ref<cell | null>(null)


for(let i = 0; i < (SIZE*SIZE); i++) {
    cells.value.push({
        id: i,
        x: i % SIZE,
        y: Math.floor(i / SIZE),
        occupiedBy: null,
    })

}

function exitPlayerMenu() {
    playerMenuVisible.value = false;
    playerAction.value = "idle";
    selectedCell.value = null;
}

function addPlayer(player: player) {
    playerList.value.push(player);
    let randomNum = Math.floor(Math.random()*((SIZE*SIZE)-1))
    while(cells.value[randomNum] === null || cells.value[randomNum]?.occupiedBy != null) {
        randomNum = Math.floor(Math.random()*((SIZE*SIZE)-1))
    }
    let cell = cells.value[randomNum];
    if(cell != null && cell.occupiedBy === null) {
        cell.occupiedBy = player;
        console.log("addedplayer to cel");
    }  else {
        console.log("failed to add player to cell");
    } 
    
    
}

function addPoint() {
    for(let i = 0; i < playerList.value.length; i++) {
        const player = playerList.value[i]
        if (player) {
        player.points += 1
        }
    }

    
}

function isTargetInRange(targetCell: cell, sourceCell: cell): boolean {
    if(sourceCell.occupiedBy == null || targetCell.occupiedBy == null) {
        return false
    }
    const range = sourceCell.occupiedBy?.range;
    const Sx = sourceCell.x;
    const Sy = sourceCell.y;
    const Tx = targetCell.x;
    const Ty = targetCell.y;
    return (Math.abs(Sx - Tx) + Math.abs(Sy - Ty)) <= range;

}



function openMenu() {
    if(!playerMenuVisible.value) {
        joinMenuVisible.value = !joinMenuVisible.value;
    }   
}

function clickOnCell(cell: cell) {
    console.log("clicked on cell: ", cell.id, " with cords: ", cell.x, ", ", cell.y );
    if(((cell.occupiedBy === null) && (playerAction.value != 'move')) || joinMenuVisible.value) {
        return
    } else if (cell.occupiedBy === null) {
        console.log("try move");
        move(cell);
        
    } else if (playerAction.value === 'shoot') {
        shoot(cell);
    }else if (playerAction.value === 'donate') {
        donate(cell);
    } else {
        playerMenuVisible.value = true;
        selectedCell.value = cell;
        
    }
    
}

function setPlayerAction(action: string) {
    playerAction.value = action;
    if (action === "growRange") {
        growRange();
        playerAction.value = "idle"
    }
}

function growRange() {
    if (selectedCell.value != null && selectedCell.value.occupiedBy != null && selectedCell.value.occupiedBy.points > 1) {
        selectedCell.value.occupiedBy.points -= 2;
        selectedCell.value.occupiedBy.range += 1;
    }
}

function move(targetCell: cell) {
    console.log("try move2");
    if(selectedCell.value === null || selectedCell.value.occupiedBy === null) {return}
    const Sx = selectedCell.value.x;
    const Sy = selectedCell.value.y;
    const Tx = targetCell.x;
    const Ty = targetCell.y;
    console.log("try move3");
    if(((Math.abs(Sx - Tx) + Math.abs(Sy - Ty)) === 1) && selectedCell.value.occupiedBy.points > 0) {
        console.log("try move4");
        targetCell.occupiedBy = selectedCell.value.occupiedBy
        selectedCell.value.occupiedBy = null;
        selectedCell.value = targetCell;
        if(selectedCell.value.occupiedBy != null) {
            selectedCell.value.occupiedBy.points -= 1;
        } else {
            console.log("tf went wrong?");
            
        }
        
    }
    console.log("try move5");


    
    
}

function shoot(targetCell: cell) {
    if(selectedCell.value === null || selectedCell.value.occupiedBy === null || targetCell.occupiedBy === null) {return}
    if (selectedCell.value.occupiedBy.points > 0 && isTargetInRange(targetCell, selectedCell.value)) {
        targetCell.occupiedBy.hp -= 1;
        selectedCell.value.occupiedBy.points -= 1;
        if(targetCell.occupiedBy.hp === 0) {
            targetCell.occupiedBy = null
            //i guess that ie nog in de playerlist zit maar dat boeit niet
        }
    }
}

function donate(targetCell: cell) {
    if(selectedCell.value === null || selectedCell.value.occupiedBy === null || targetCell.occupiedBy === null) {return}
    if (selectedCell.value.occupiedBy.points > 0 && isTargetInRange(targetCell, selectedCell.value)) {
        targetCell.occupiedBy.points += 1;
        selectedCell.value.occupiedBy.points -= 1;
    }
}
 
</script>


<template>
    <GridPlayerMenu :playerMenuVisible :playerAction @exitPlayerMenu="exitPlayerMenu" @playerAction="setPlayerAction"/>
    <GridJoinMenu :joinMenuVisible @addPlayer="addPlayer"/>
    <GridTopBar @openMenu="openMenu" @addPoint="addPoint"/>
    <div class="grid">
        <div @click="clickOnCell(cell)" class="cell" v-for="cell in cells" :key="cell.id" :style="{'background-color': cell.occupiedBy?.color ?? '#cfc9c4'}">
            {{ cell.occupiedBy?.name }} {{ cell.occupiedBy?.hp }} {{ cell.occupiedBy?.points }}
        </div>
    </div>
</template>

<style scoped>
.grid {
    display: grid;
    grid-template-columns: repeat(14, 1fr);
    grid-template-rows: repeat(14, 1fr);
    gap: 3px;
}
.cell {
    height: 100px;
    width: 100px; 
    color: black;
}
</style>


// and add error logs
//todo: show hp and points and range
//if 0 hp, delete player 
// sla data op (hoe dan playerlist)
//add aditional notes (make the points a secret)
//add github