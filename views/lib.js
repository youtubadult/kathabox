import { grid } from "../lib/ui.js";
import { get } from "../lib/store.js";

export default function library(view) {
  const items = get("fav", []);
  view.innerHTML = `<h2>Library</h2>` +
    (items.length ? grid(items) : `<p class="note">Khaali hai. Detail page pe ☆ Save dabao.</p>`);
}
