const $ = (s) => document.querySelector(s);
const view = $("#view");

const routes = {
  "": () => `<h2>Home</h2><p class="note">Feed yahan aayega.</p>`,
  new: () => `<h2>New</h2><p class="note">Naya content yahan.</p>`,
  lib: () => `<h2>Library</h2><p class="note">Saved dramas yahan.</p>`,
  set: () => `<h2>Settings</h2><p class="note">Settings yahan.</p>`,
};

function route() {
  const seg = location.hash.split("/")[1] || "";
  document.querySelectorAll("#tabs a").forEach((a) => a.classList.remove("act"));
  document.querySelector(`[data-t="${seg || "home"}"]`)?.classList.add("act");
  view.innerHTML = (routes[seg] || routes[""])();
}

addEventListener("hashchange", route);
route();
