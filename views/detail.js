import { esc, toast, $ } from "../lib/ui.js";
import { provider } from "../lib/provider.js";
import { fav, unfav, isFav } from "../lib/store.js";

export default async function detail(view, id) {
  view.innerHTML = `<div class="spin"></div>`;
  try {
    const [d, eps] = await Promise.all([provider.detail(id), provider.episodes(id)]);
    view.innerHTML = `
      <div class="hero">
        <img src="${esc(d.cover)}" alt="">
        <div>
          <h1>${esc(d.title)}</h1>
          <div class="meta">${eps.length} episodes ${d.adult ? "· 18+" : ""}</div>
          <a class="btn" href="#/p/${esc(id)}/1">Play</a>
          <button class="btn ghost" id="fav">${isFav(id) ? "★ Saved" : "☆ Save"}</button>
        </div>
      </div>
      <p class="note">${esc(d.desc || "")}</p>
      <div class="eps">${eps.map((n) => `<a href="#/p/${esc(id)}/${n}">${n}</a>`).join("")}</div>`;

    $("#fav").onclick = () => {
      if (isFav(id)) { unfav(id); toast("Library se hata diya"); }
      else { fav(d); toast("Library me save"); }
      detail(view, id);
    };
  } catch {
    view.innerHTML = `<p class="note">Detail load nahi hua.</p>`;
  }
}
