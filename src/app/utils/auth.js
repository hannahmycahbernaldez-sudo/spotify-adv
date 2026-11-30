const SESSION_KEY = "isLoggedIn";

export function isLoggedIn() {
  return (
    typeof window !== "undefined" &&
    window.localStorage.getItem(SESSION_KEY) === "true"
  );
}

export function createSession({ email = "", displayName = "", provider = "email" } = {}) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(SESSION_KEY, "true");
  window.localStorage.setItem("userEmail", email);
  window.localStorage.setItem("displayName", displayName);
  window.localStorage.setItem("loginProvider", provider);
}

export function clearSession() {
  if (typeof window === "undefined") return;

  window.localStorage.removeItem(SESSION_KEY);
  window.localStorage.removeItem("userEmail");
  window.localStorage.removeItem("displayName");
  window.localStorage.removeItem("loginProvider");
}

export function requireLogin(router) {
  if (!isLoggedIn()) {
    router.push("/login");
    return false;
  }

  return true;
}
