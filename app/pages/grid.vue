<script lang="ts" setup>

const SIZE = 14;
const baseColor = '#cfc9c4';
const rangeColor = '#ffb7b7';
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
        color: baseColor
    })

}


function getPlayer(cell: cell): player | null {
    const name = cell.occupiedBy;
    if(name === null) return null
    for(const player of playerList.value) {
        if(player.name === name) {
            return player;
        }
    }
    return null;
}

function exitPlayerMenu() {
    stopShowRange();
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
        cell.occupiedBy = player.name;
        cell.color = player.color;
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
    console.log("point was added");
    
    
}

function isTargetInRange(targetCell: cell, sourceCell: cell): boolean {
    const range = getPlayer(sourceCell)?.range;
    if(range == null) return false
    const Sx = sourceCell.x;
    const Sy = sourceCell.y;
    const Tx = targetCell.x;
    const Ty = targetCell.y;
    const distance = (Math.abs(Sx - Tx) + Math.abs(Sy - Ty))
    return (distance <= range) && (distance !== 0);

}



function openMenu() {
    if(!playerMenuVisible.value) {
        joinMenuVisible.value = !joinMenuVisible.value;
    }   
}

function load() {
    if(joinMenuVisible.value || playerMenuVisible.value) return 
    const stringyfiedCells = localStorage.getItem("cellList");
    if (stringyfiedCells != null) {
      try {
        cells.value = JSON.parse(stringyfiedCells);
        console.log("loaded 1/2");
        
      } catch(e) {
        console.error('Could not load cellList:', e)
      }
    }
    const stringyfiedPlayers = localStorage.getItem("playerList");
    if (stringyfiedPlayers != null) {
      try {
        playerList.value = JSON.parse(stringyfiedPlayers);
        console.log("loaded 2/2");
        
      } catch(e) {
        console.error('Could not load playerList:', e)
      }
    }
}

function save() {
    if(joinMenuVisible.value || playerMenuVisible.value) return 
    const parsedCells = JSON.stringify(cells.value)
    const parsedPlayers = JSON.stringify(playerList.value)
    localStorage.setItem("cellList", parsedCells);
    localStorage.setItem("playerList", parsedPlayers);
    console.log("saved");
    
}


function clickOnCell(cell: cell) {
    console.log("clicked on cell: ", cell.id, " with cords: ", cell.x, ", ", cell.y );
    if(((cell.occupiedBy === null) && (playerAction.value !== 'move')) || joinMenuVisible.value) return

    if (cell.occupiedBy === null && playerAction.value === 'move') {
        console.log("try move");
        move(cell);
        
    } else if (playerAction.value === 'shoot' ) {
        shoot(cell);
    }else if (playerAction.value === 'donate') {
        donate(cell);
    } else if (playerAction.value === 'idle') {
        playerMenuVisible.value = true;
        playerAction.value = "inMenu";
        selectedCell.value = cell;
        showRange(cell);

        
    }
    
}

function showRange(player: cell) {
    for(let i = 0; i < cells.value.length; i++) {
        const target = cells.value[i];
        if(target != null && isTargetInRange(target, player) && target.occupiedBy === null) {
            target.color = rangeColor;
        }
    }
}

function stopShowRange() {
    for(let i = 0; i < cells.value.length; i++) {
        const cell = cells.value[i];
        if(cell != null && cell.color === rangeColor) {
            cell.color = baseColor;
        }
    }
}

function setPlayerAction(action: string) {
    playerAction.value = action;
    if (action === "growRange") {
        growRange();
    }
}

function growRange() {
    if (selectedCell.value == null) return
    const player = getPlayer(selectedCell.value)
    if (player && player.points > 1) {
        player.points -= 2;
        player.range += 1;
        showRange(selectedCell.value);
        console.log(player.name, " increased range");
        
    }
    playerAction.value = "inMenu";
}

function move(targetCell: cell) {
    if(selectedCell.value == null) return;
    const player = getPlayer(selectedCell.value)
    if (player == null) return
    const Sx = selectedCell.value.x;
    const Sy = selectedCell.value.y;
    const Tx = targetCell.x;
    const Ty = targetCell.y;
    
    if(
        ((Math.abs(Sx - Tx) + Math.abs(Sy - Ty)) === 1) &&
        player.points > 0
    ) {
        targetCell.occupiedBy = selectedCell.value.occupiedBy;
        selectedCell.value.occupiedBy = null;

        targetCell.color = selectedCell.value.color;
        selectedCell.value.color = baseColor;

        selectedCell.value = targetCell;
        player.points -= 1; 
        stopShowRange();
        showRange(selectedCell.value);
        console.log(player.name, "moved to x: ", Tx, " y: ", Ty);
    }
    


    
    
}

function shoot(targetCell: cell) {
    if(selectedCell.value == null) return
    const player = getPlayer(selectedCell.value);
    const target = getPlayer(targetCell);
    if(player == null || target == null) return
    if(player.points > 0 && isTargetInRange(targetCell, selectedCell.value)) {
        target.hp -= 1;
        player.points -= 1;
        if(target.hp === 0) {
            targetCell.occupiedBy = null;
            showRange(selectedCell.value);
            console.log(player.name, " killed ", target.name);
            
            //i guess that ie nog in de playerlist zit maar dat boeit niet
        } else {
            console.log(player.name, " shot ", target.name);
            
        }
    }
}

function donate(targetCell: cell) {
    if(selectedCell.value == null) return
    const player = getPlayer(selectedCell.value);
    const target = getPlayer(targetCell);
    if(player == null || target == null) return
    if(player.points > 0 && isTargetInRange(targetCell, selectedCell.value)) {
        target.points += 1;
        player.points -= 1;
        console.log(player.name, " gave a point to ", target.name);
    }
}
 
</script>


<template>
    <GridPlayerMenu :playerMenuVisible :playerAction @exitPlayerMenu="exitPlayerMenu" @playerAction="setPlayerAction"/>
    <GridJoinMenu :joinMenuVisible @addPlayer="addPlayer"/>
    <GridTopBar @openMenu="openMenu" @addPoint="addPoint" @load="load" @save="save"/>
    <div class="grid">
        <div @click="clickOnCell(cell)" class="cell" v-for="cell in cells" :key="cell.id" :style="{'background-color': cell.color ?? baseColor}">
            {{ getPlayer(cell)?.name }} {{ getPlayer(cell)?.hp }} {{ getPlayer(cell)?.points }}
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



// change save shit to id instead of name
// and add error logs
//clean code up
//todo: show hp and points better? 
//add aditional notes (make the points a secret)
