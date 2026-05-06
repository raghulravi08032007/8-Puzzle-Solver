// ===============================
// GLOBAL BOARD (make sure exists)
// ===============================
let board = [1,2,3,4,5,6,7,8,0]; // update if needed

// ===============================
// SOLVE FUNCTION (MAIN)
// ===============================
function solve() {

    fetch("/solve", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ state: board })
    })
    .then(res => res.json())
    .then(data => {

        // ❌ Error handling
        if (data.error) {
            alert(data.error);
            return;
        }

        // ===============================
        // 🎯 UI UPDATE
        // ===============================
        document.getElementById("moves").innerText = data.moves;
        document.getElementById("nodes").innerText = data.nodes;

        // Animation (your existing function)
        animate(data.steps);

        // ===============================
        // 👤 USER
        // ===============================
        const user = localStorage.getItem("user") || "Guest";

        // ===============================
        // 🏆 LEADERBOARD SAVE
        // ===============================
        let scores = JSON.parse(localStorage.getItem("scores")) || [];

        scores.push({
            user: user,
            moves: data.moves
        });

        localStorage.setItem("scores", JSON.stringify(scores));

        // ===============================
        // 📜 HISTORY SAVE
        // ===============================
        let history = JSON.parse(localStorage.getItem("history")) || [];

        history.push({
            user: user,
            moves: data.moves,
            time: new Date().toLocaleString()
        });

        localStorage.setItem("history", JSON.stringify(history));

        // ===============================
        // ⭐ BEST SCORE
        // ===============================
        let best = localStorage.getItem("best");

        if (!best || data.moves < best) {
            localStorage.setItem("best", data.moves);
        }

        // ===============================
        // 🎮 TOTAL GAMES
        // ===============================
        let games = localStorage.getItem("games") || 0;
        localStorage.setItem("games", parseInt(games) + 1);

    })
    .catch(err => {
        console.error("Error:", err);
        alert("Something went wrong!");
    });
}

// ===============================
// OPTIONAL: ANIMATION FUNCTION
// (only if not already defined)
// ===============================
function animate(steps) {
    let i = 0;

    function step() {
        if (i >= steps.length) return;

        board = steps[i];

        // Update UI board if you have render function
        if (typeof renderBoard === "function") {
            renderBoard(board);
        }

        i++;
        setTimeout(step, 300);
    }

    step();
}