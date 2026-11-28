export const $ = (s, r = document) => r.querySelector(s);
export const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function toast(msg, ms = 2600) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  $("#toasts").appendChild(el);
  setTimeout(() => el.remove(), ms);
}

export const card = (i) => `
  <a class="card" href="#/d/${esc(i.id)}">
    ${i.adult ? '<span class="badge">18+</span>' : ""}
    <img loading="lazy" src="${esc(i.cover)}" alt="">
    <div class="t">${esc(i.title)}</div>
  </a>`;

export const grid = (items) =>
  items.length ? `<div class="grid">${items.map(card).join("")}</div>` : `<p class="note">Kuch nahi mila.</p>`;
