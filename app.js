const ADMIN_EMAIL = "adm@gmail.com";
const ADMIN_NICK = "admin";

let user = JSON.parse(localStorage.getItem("user"));
let startups = JSON.parse(localStorage.getItem("startups")) || [];

if (!user) {
  user = { email: ADMIN_EMAIL, nick: ADMIN_NICK, admin: true };
  localStorage.setItem("user", JSON.stringify(user));
}

function render() {
  const app = document.getElementById("app");
  document.getElementById("adminBtn").style.display =
    user.admin ? "block" : "none";

  if (currentPage === "home") renderHome(app);
  if (currentPage === "profile") renderProfile(app);
  if (currentPage === "admin" && user.admin) renderAdmin(app);
}

function save() {
  localStorage.setItem("startups", JSON.stringify(startups));
}

render();
