// ===============================
// Manhattan Heuristic
// ===============================
function heuristic(state) {
    let dist = 0;

    for (let i = 0; i < 9; i++) {
        let val = state[i];
        if (val === 0) continue;

        let goalIndex = val - 1;

        let x1 = i % 3;
        let y1 = Math.floor(i / 3);

        let x2 = goalIndex % 3;
        let y2 = Math.floor(goalIndex / 3);

        dist += Math.abs(x1 - x2) + Math.abs(y1 - y2);
    }

    return dist;
}

// ===============================
// Get Valid Neighbours
// ===============================
function getNeighbours(state) {
    let result = [];
    let empty = state.indexOf(0);

    let row = Math.floor(empty / 3);
    let col = empty % 3;

    let moves = [
        [-1, 0], // up
        [1, 0],  // down
        [0, -1], // left
        [0, 1]   // right
    ];

    for (let [dr, dc] of moves) {
        let r = row + dr;
        let c = col + dc;

        if (r >= 0 && r < 3 && c >= 0 && c < 3) {
            let newIndex = r * 3 + c;
            let newState = state.slice();

            [newState[empty], newState[newIndex]] =
            [newState[newIndex], newState[empty]];

            result.push(newState);
        }
    }

    return result;
}

// ===============================
// A* SOLVER
// ===============================
function solve() {

    let start = board.slice();
    let goal = "123456780";

    let open = [{
        state: start,
        g: 0,
        h: heuristic(start),
        parent: null
    }];

    let visited = new Set();
    let steps = 0;

    function stepSolve() {

        if (open.length === 0) {
            alert("No solution!");
            return;
        }

        // Sort by f(n) = g + h
        open.sort((a, b) => (a.g + a.h) - (b.g + b.h));

        let current = open.shift();
        let key = current.state.join("");

        if (visited.has(key)) {
            return stepSolve();
        }

        visited.add(key);

        // ===============================
        // GOAL CHECK
        // ===============================
        if (key === goal) {

            let path = [];
            let node = current;

            while (node) {
                path.unshift(node.state);
                node = node.parent;
            }

            animate(path);

            document.getElementById("nodes").innerText = steps;
            document.getElementById("moves").innerText = path.length - 1;

            return;
        }

        // ===============================
        // EXPAND NODES
        // ===============================
        let neighbours = getNeighbours(current.state);

        for (let next of neighbours) {

            let nextKey = next.join("");

            if (!visited.has(nextKey)) {
                open.push({
                    state: next,
                    g: current.g + 1,
                    h: heuristic(next),
                    parent: current
                });
            }
        }

        steps++;

        // small delay for visualization
        setTimeout(stepSolve, 10);
    }

    stepSolve();
}

// ===============================
// ANIMATION
// ===============================
function animate(path) {
    let i = 0;

    function next() {
        if (i >= path.length) return;

        board = path[i];

        if (typeof draw === "function") {
            draw();
        }

        i++;
        setTimeout(next, 300);
    }

    next();
}