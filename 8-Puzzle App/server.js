const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// 👉 IMPORTANT FIX
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/login.html");
});

const goal = [1,2,3,4,5,6,7,8,0];


// ===============================
// CHECK SOLVABLE
// ===============================
function isSolvable(state){
    let inv = 0;
    for(let i=0;i<9;i++){
        for(let j=i+1;j<9;j++){
            if(state[i] && state[j] && state[i] > state[j]){
                inv++;
            }
        }
    }
    return inv % 2 === 0;
}


// ===============================
// MANHATTAN HEURISTIC
// ===============================
function heuristic(state){
    let d = 0;

    for(let i=0;i<9;i++){
        if(state[i] !== 0){
            let g = goal.indexOf(state[i]);

            let x1 = Math.floor(i/3), y1 = i%3;
            let x2 = Math.floor(g/3), y2 = g%3;

            d += Math.abs(x1-x2) + Math.abs(y1-y2);
        }
    }

    return d;
}


// ===============================
// GET NEIGHBORS
// ===============================
function getNeighbors(state){
    let res = [];
    let z = state.indexOf(0);

    let x = Math.floor(z/3);
    let y = z % 3;

    let moves = [[1,0],[-1,0],[0,1],[0,-1]];

    for(let [dx,dy] of moves){
        let nx = x + dx;
        let ny = y + dy;

        if(nx>=0 && ny>=0 && nx<3 && ny<3){
            let ni = nx*3 + ny;

            let newState = [...state];
            [newState[z], newState[ni]] = [newState[ni], newState[z]];

            res.push(newState);
        }
    }

    return res;
}


// ===============================
// A* SOLVER
// ===============================
function solve(start){

    let startTime = Date.now();

    if(!isSolvable(start)){
        return { error: "❌ Puzzle is NOT solvable" };
    }

    if(start.toString() === goal.toString()){
        return {
            steps: [start],
            moves: 0,
            nodes: 1,
            time: "0 ms"
        };
    }

    let open = [{
        state: start,
        g: 0,
        h: heuristic(start),
        parent: null
    }];

    let visited = new Set();
    let nodes = 0;

    while(open.length){

        open.sort((a,b)=>(a.g+a.h)-(b.g+b.h));

        let current = open.shift();
        nodes++;

        let key = current.state.toString();

        if(visited.has(key)) continue;
        visited.add(key);

        if(key === goal.toString()){

            let path = [];
            let temp = current;

            while(temp){
                path.unshift(temp.state);
                temp = temp.parent;
            }

            return {
                steps: path,
                moves: path.length - 1,
                nodes: nodes,
                time: (Date.now() - startTime) + " ms"
            };
        }

        for(let next of getNeighbors(current.state)){
            let nextKey = next.toString();

            if(!visited.has(nextKey)){
                open.push({
                    state: next,
                    g: current.g + 1,
                    h: heuristic(next),
                    parent: current
                });
            }
        }
    }

    return { error: "No solution found" };
}


// ===============================
// API
// ===============================
app.post("/solve", (req, res) => {

    const start = req.body.state;

    if(!start || start.length !== 9){
        return res.json({ error: "Invalid input" });
    }

    const result = solve(start);

    res.json(result);
});


// ===============================
// START SERVER
// ===============================
app.listen(3000, () => {
    console.log("🚀 Server running at http://localhost:3000");
});