document.addEventListener("DOMContentLoaded", () => {
  if (isLoggedIn()) {
    window.location.href = "dashboard.html";
    return;
  }

  const form = document.querySelector(".login-form");
  const errorBox = document.getElementById("login-error");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const remember = document.getElementById("remember").checked;

    if (isValidAdmin(username, password)) {
      saveSession(remember);
      window.location.href = "dashboard.html";
      return;
    }

    errorBox.textContent = "Invalid username or password. Please try again.";
    errorBox.hidden = false;
  });
});
