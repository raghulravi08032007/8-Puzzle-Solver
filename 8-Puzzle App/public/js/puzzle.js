// ===============================
// GLOBAL VARIABLES
// ===============================
let board = [1,2,3,4,5,6,7,8,0];
let moves = 0;
let startTime = null;

// ===============================
// DRAW BOARD
// ===============================
function draw() {
    const grid = document.getElementById("grid");
    grid.innerHTML = "";

    board.forEach((num, i) => {
        const tile = document.createElement("div");

        tile.className = "tile";
        if (num === 0) tile.classList.add("empty");

        tile.innerText = num !== 0 ? num : "";

        tile.onclick = () => move(i);

        grid.appendChild(tile);
    });
}

// ===============================
// MOVE TILE
// ===============================
function move(i) {
    const empty = board.indexOf(0);

    const valid =
        (i === empty - 1 && empty % 3 !== 0) ||
        (i === empty + 1 && empty % 3 !== 2) ||
        i === empty - 3 ||
        i === empty + 3;

    if (!valid) return;

    [board[i], board[empty]] = [board[empty], board[i]];

    moves++;
    document.getElementById("moves").innerText = moves;

    draw();
}

// ===============================
// CHECK SOLVABLE
// ===============================
function isSolvable(state) {
    let inv = 0;
    let arr = state.filter(x => x !== 0);

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) inv++;
        }
    }

    return inv % 2 === 0;
}

// ===============================
// SHUFFLE (SAFE)
// ===============================
function shuffle() {

    do {
        board = [1,2,3,4,5,6,7,8,0];

        for (let i = board.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [board[i], board[j]] = [board[j], board[i]];
        }

    } while (!isSolvable(board) || board.join("") === "123456780");

    moves = 0;
    document.getElementById("moves").innerText = moves;

    startTime = Date.now();

    draw();
}

// ===============================
// INIT
// ===============================
draw();