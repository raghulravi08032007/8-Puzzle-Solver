// ===============================
// LOGIN FUNCTION
// ===============================
function login() {
  const username = document.getElementById("username").value.trim();

  if (!username) {
    alert("Enter username");
    return;
  }

  localStorage.setItem("user", username);

  window.location.href = "dashboard.html";
}

// ===============================
// LOGOUT FUNCTION
// ===============================
function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

// ===============================
// CHECK AUTH (PROTECT PAGES)
// ===============================
function checkAuth() {
  const user = localStorage.getItem("user");

  if (!user) {
    window.location.href = "login.html";
  }
}

// ===============================
// REDIRECT IF ALREADY LOGGED IN
// (for login page only)
// ===============================
function redirectIfLoggedIn() {
  const user = localStorage.getItem("user");

  if (user) {
    window.location.href = "dashboard.html";
  }
}

// ===============================
// SET USERNAME IN UI
// ===============================
function setUserName() {
  const user = localStorage.getItem("user");

  const el = document.getElementById("userName");
  if (el && user) {
    el.innerText = user;
  }
}