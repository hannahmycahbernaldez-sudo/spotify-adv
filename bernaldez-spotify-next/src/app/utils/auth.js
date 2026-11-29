export function requireLogin(router) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn !== "true") {
    router.push("/login");
    return false;
  }

  return true;
}