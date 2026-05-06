// utils.js

const GOAL = [1,2,3,4,5,6,7,8,0];
const GOAL_STR = GOAL.join(',');

function stateKey(state) {
  return state.join(',');
}

function parseState(key) {
  return key.split(',').map(Number);
}

function emptyIdx(state) {
  return state.indexOf(0);
}

// Manhattan Distance
function manhattan(state) {
  let dist = 0;

  for (let i = 0; i < 9; i++) {
    const val = state[i];
    if (val === 0) continue;

    const goalIndex = val - 1;

    const x1 = Math.floor(i / 3);
    const y1 = i % 3;

    const x2 = Math.floor(goalIndex / 3);
    const y2 = goalIndex % 3;

    dist += Math.abs(x1 - x2) + Math.abs(y1 - y2);
  }

  return dist;
}

// Solvable check
function isSolvable(state) {
  let inv = 0;
  const arr = state.filter(x => x !== 0);

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] > arr[j]) inv++;
    }
  }

  return inv % 2 === 0;
}

// Get neighbors
function neighbours(state) {
  const res = [];
  const idx = emptyIdx(state);

  const row = Math.floor(idx / 3);
  const col = idx % 3;

  const moves = [
    [-1, 0, "UP"],
    [1, 0, "DOWN"],
    [0, -1, "LEFT"],
    [0, 1, "RIGHT"]
  ];

  for (let [dr, dc, move] of moves) {
    const r = row + dr;
    const c = col + dc;

    if (r >= 0 && r < 3 && c >= 0 && c < 3) {
      const newIdx = r * 3 + c;
      const newState = [...state];

      [newState[idx], newState[newIdx]] = [newState[newIdx], newState[idx]];

      res.push({
        state: newState,
        move: move,
        movedTile: newState[idx]
      });
    }
  }

  return res;
}