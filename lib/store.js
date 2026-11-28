const K = (k) => "kb:" + k;
export const get = (k, d = null) => {
  try { return JSON.parse(localStorage.getItem(K(k))) ?? d; } catch { return d; }
};
export const set = (k, v) => localStorage.setItem(K(k), JSON.stringify(v));

export const fav = (item) => {
  const l = get("fav", []);
  if (!l.some((x) => x.id === item.id)) l.unshift(item);
  set("fav", l);
};
export const unfav = (id) => set("fav", get("fav", []).filter((x) => x.id !== id));
export const isFav = (id) => get("fav", []).some((x) => x.id === id);
