const ROWS = 4;
const COLS = 4;

let gridState;
let points = 0;

document.addEventListener("DOMContentLoaded", initGame);

function initGame() {
    gridState = createEmptyGrid();
    buildBoardUI();
    spawnTwo();
    spawnTwo();
    updateScoreUI();
}

function createEmptyGrid() {
    return Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 0));
}

function buildBoardUI() {
    const container = document.getElementById("board");
    container.innerHTML = "";
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const cell = document.createElement("div");
            cell.id = `${r}-${c}`;
            renderTile(cell, 0);
            container.append(cell);
        }
    }
}

function renderTile(element, value) {
    element.innerText = "";
    element.classList.value = ""; 
    element.classList.add("tile"); 
    if (value > 0) {
        element.innerText = value.toString();
        if (value <= 4096) {
            element.classList.add("x" + value.toString());
        } else {
            element.classList.add("x8192");
        }
    }
}

function updateBoardUI() {
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const el = document.getElementById(`${r}-${c}`);
            renderTile(el, gridState[r][c]);
        }
    }
}

function updateScoreUI() {
    document.getElementById("score").innerText = points;
}

document.addEventListener("keyup", (e) => {
    let moved = false;
    if (e.code === "ArrowLeft") moved = move("left");
    else if (e.code === "ArrowRight") moved = move("right");
    else if (e.code === "ArrowUp") moved = move("up");
    else if (e.code === "ArrowDown") moved = move("down");

    if (moved) {
        spawnTwo();
        updateBoardUI();
        updateScoreUI();
    }
});

function compact(row) {
    return row.filter(n => n !== 0);
}

function mergeRow(row) {
    row = compact(row);
    for (let i = 0; i < row.length - 1; i++) {
        if (row[i] === row[i + 1]) {
            row[i] *= 2;
            row[i + 1] = 0;
            points += row[i];
        }
    }
    row = compact(row);
    while (row.length < COLS) row.push(0);
    return row;
}

function move(direction) {
    const before = copyGrid(gridState);
    if (direction === "left" || direction === "right") {
        for (let r = 0; r < ROWS; r++) {
            let row = gridState[r].slice();
            if (direction === "right") row.reverse();
            row = mergeRow(row);
            if (direction === "right") row.reverse();
            gridState[r] = row;
        }
    } else if (direction === "up" || direction === "down") {
        for (let c = 0; c < COLS; c++) {
            let col = [];
            for (let r = 0; r < ROWS; r++) col.push(gridState[r][c]);
            if (direction === "down") col.reverse();
            col = mergeRow(col);
            if (direction === "down") col.reverse();
            for (let r = 0; r < ROWS; r++) gridState[r][c] = col[r];
        }
    }
    return !gridsEqual(before, gridState);
}

function copyGrid(g) {
    return g.map(row => row.slice());
}

function gridsEqual(a, b) {
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (a[r][c] !== b[r][c]) return false;
        }
    }
    return true;
}

function spawnTwo() {
    const empties = [];
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (gridState[r][c] === 0) empties.push({ r, c });
        }
    }
    if (empties.length === 0) return;
    const pick = empties[Math.floor(Math.random() * empties.length)];
    gridState[pick.r][pick.c] = 2;
    const el = document.getElementById(`${pick.r}-${pick.c}`);
    if (el) {
        renderTile(el, 2);
    }
}

function hasEmpty() {
    for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++)
            if (gridState[r][c] === 0) return true;
    return false;
}