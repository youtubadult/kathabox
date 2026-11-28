import { grid, $ } from "../lib/ui.js";
import { provider } from "../lib/provider.js";

export default async function home(view, kind = "home") {
  view.innerHTML = `<div class="spin"></div>`;
  const items = await provider.feed(kind);
  view.innerHTML = `<h2>${kind === "new" ? "Naya" : "Trending AI dramas"}</h2>${grid(items)}`;
}
