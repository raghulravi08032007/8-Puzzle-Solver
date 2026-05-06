// history.js

checkAuth();

const user = localStorage.getItem("user");
const data = JSON.parse(localStorage.getItem("history")) || [];

const userHistory = data.filter(d => d.user === user);

const container = document.getElementById("history");

if (!container) return;

if (userHistory.length === 0) {
  container.innerHTML = "<p style='text-align:center'>No history yet</p>";
} else {
  userHistory.forEach(d => {
    const div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
      <p><b>Moves:</b> ${d.moves}</p>
      <p><b>Time:</b> ${d.time}</p>
    `;

    container.appendChild(div);
  });
}