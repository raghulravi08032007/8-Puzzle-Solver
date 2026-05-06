// dashboard.js

checkAuth();

const user = localStorage.getItem("user");

if (document.getElementById("userName")) {
  document.getElementById("userName").innerText = user;
}

function goGame() {
  window.location.href = "index.html";
}

function goLeaderboard() {
  window.location.href = "leaderboard.html";
}

function goHistory() {
  window.location.href = "history.html";
}