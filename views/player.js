import { esc, $ } from "../lib/ui.js";
import { provider } from "../lib/provider.js";

const fmt = (s) => {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60), r = Math.floor(s % 60);
  return m + ":" + String(r).padStart(2, "0");
};

export default async function player(view, id, epn) {
  view.innerHTML = `
    <div id="stage">
      <video id="v" playsinline crossorigin="anonymous"></video>
      <div id="ctl">
        <button id="pp">▶</button>
        <div id="seek"><div class="track"></div><div class="buf"></div><div class="prog"></div></div>
        <span id="time">0:00</span>
        <button id="q">Auto</button>
        <button id="fs">⛶</button>
      </div>
    </div>
    <div class="spin" id="load"></div>
    <div id="eps" class="eps"></div>`;

  const v = $("#v");
  let hls = null, levels = [];

  try {
    const url = await provider.resolve(id, epn);
    if (window.Hls?.isSupported()) {
      hls = new window.Hls({ maxBufferLength: 24 });
      hls.loadSource(url);
      hls.attachMedia(v);
      hls.on(window.Hls.Events.MANIFEST_PARSED, (_, d) => { levels = d.levels || []; $("#load").remove(); });
      hls.on(window.Hls.Events.ERROR, (_, d) => {
        if (d.fatal) { toast("Stream fail — agla episode try karo"); hls.destroy(); }
      });
    } else {
      v.src = url;
      $("#load").remove();
    }
  } catch {
    $("#load").remove();
    toast("Stream nahi mila");
  }

  const eps = await provider.episodes(id);
  $("#eps").innerHTML = eps.map((n) =>
    `<a class="${n === +epn ? "on" : ""}" href="#/p/${esc(id)}/${n}">${n}</a>`).join("");

  $("#pp").onclick = () => (v.paused ? v.play() : v.pause());
  v.onplay = () => ($("#pp").textContent = "❚❚");
  v.onpause = () => ($("#pp").textContent = "▶");
  $("#fs").onclick = () =>
    document.fullscreenElement ? document.exitFullscreen() : $("#stage").requestFullscreen();

  $("#q").onclick = () => {
    if (!levels.length) return toast("Sirf ek quality hai");
    const i = (levels.findIndex((l) => l.height === hls.currentLevel) + 1) % (levels.length + 1);
    hls.currentLevel = i - 1;
    $("#q").textContent = i ? levels[i - 1].height + "p" : "Auto";
  };

  const seek = $("#seek");
  const scrub = (e) => {
    const r = seek.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    if (v.duration) v.currentTime = p * v.duration;
  };
  seek.onpointerdown = (e) => {
    seek.setPointerCapture(e.pointerId);
    scrub(e);
    seek.onpointermove = scrub;
  };
  seek.onpointerup = () => (seek.onpointermove = null);

  v.ontimeupdate = () => {
    if (!v.duration) return;
    $("#seek .prog").style.width = (v.currentTime / v.duration) * 100 + "%";
    $("#time").textContent = fmt(v.currentTime);
  };
  v.onprogress = () => {
    if (v.buffered.length) $("#seek .buf").style.width = (v.buffered.end(0) / v.duration) * 100 + "%";
  };
  v.onended = () => (location.hash = `#/p/${id}/${+epn + 1}`);

  v.play().catch(() => {});
}
