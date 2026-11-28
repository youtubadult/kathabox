import { $, toast } from "./lib/ui.js";
import { provider } from "./lib/provider.js";
import home from "./views/home.js";
import detail from "./views/detail.js";
import player from "./views/player.js";
import settings from "./views/settings.js";
import library from "./views/lib.js";

const view = $("#view");

async function route() {
  const [, seg = "", a = "", b = ""] = location.hash.split("/");
  document.querySelectorAll("#tabs a").forEach((x) => x.classList.remove("act"));

  if (seg === "p") return player(view, a, +b || 1);
  if (seg === "d") return detail(view, a);
  if (seg === "s") {
    const items = await provider.search(decodeURIComponent(a));
    view.innerHTML = `<h2>Search: ${decodeURIComponent(a)}</h2>` +
      (items.length ? "" : `<p class="note">Kuch nahi mila.</p>`);
    if (items.length) {
      const { grid } = await import("./lib/ui.js");
      view.innerHTML += grid(items);
    }
    return;
  }

  const map = { "": ["home", () => home(view)], new: ["new", () => home(view, "new")],
    lib: ["lib", () => library(view)], set: ["set", () => settings(view)] };
  const hit = map[seg] || map[""];
  document.querySelector(`[data-t="${hit[0]}"]`)?.classList.add("act");
  hit[1]();
  window.scrollTo(0, 0);
}

let t;
$("#q").oninput = (e) => {
  clearTimeout(t);
  const q = e.target.value.trim();
  t = setTimeout(() => (location.hash = q ? `#/s/${encodeURIComponent(q)}` : "#/"), 350);
};

addEventListener("hashchange", route);
route();
