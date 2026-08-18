const ADMIN_ACCOUNT = {
  username: "admin",
  email: "admin@qualimedpharmacy.com",
  password: "admin123",
};

const SESSION_KEY = "qualimed_admin_session";

function isValidAdmin(username, password) {
  const value = username.trim().toLowerCase();
  const matchesUser =
    value === ADMIN_ACCOUNT.username ||
    value === ADMIN_ACCOUNT.email.toLowerCase();

  return matchesUser && password === ADMIN_ACCOUNT.password;
}

function saveSession(remember) {
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(
    SESSION_KEY,
    JSON.stringify({ username: ADMIN_ACCOUNT.username, loggedInAt: Date.now() })
  );
}

function isLoggedIn() {
  return (
    sessionStorage.getItem(SESSION_KEY) !== null ||
    localStorage.getItem(SESSION_KEY) !== null
  );
}

function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_KEY);
}

function requireAdmin() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}

function logout() {
  clearSession();
  window.location.href = "login.html";
}
