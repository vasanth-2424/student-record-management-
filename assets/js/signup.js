const USERS_KEY = "users";

function loadUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function initSignup() {
  const form = document.getElementById("signupForm");
  const errorEl = document.getElementById("signupError");
  const fullNameInput = document.getElementById("fullName");
  const usernameInput = document.getElementById("signupUsername");
  const emailInput = document.getElementById("signupEmail");
  const passwordInput = document.getElementById("signupPassword");
  const confirmPasswordInput = document.getElementById("confirmPassword");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorEl.textContent = "";

    const name = fullNameInput.value.trim();
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (!name || !username || !email || !password || !confirmPassword) {
      errorEl.textContent = "All fields are required.";
      return;
    }

    const users = loadUsers();
    const usernameTaken = users.some((user) => user.username.toLowerCase() === username.toLowerCase());
    if (usernameTaken) {
      errorEl.textContent = "Username already exists.";
      return;
    }

    if (password !== confirmPassword) {
      errorEl.textContent = "Password and confirm password must match.";
      return;
    }

    users.push({ name, username, email, password });
    saveUsers(users);

    window.alert("Account created successfully");
    window.location.href = "index.html";
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSignup);
} else {
  initSignup();
}
