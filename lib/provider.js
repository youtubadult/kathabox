// Provider interface. Step 3 me isi shape pe asli API adapter aayega.
const MOCK = [
  ["Revenge of the AI Heiress", 1, false], ["My Billionaire Algorithm", 2, false],
  ["The CEO's Synthetic Bride", 3, false], ["Reborn as a Drama Queen", 4, false],
  ["Love in the Neural Net", 5, false], ["Alpha's Digital Mate", 6, false],
  ["Divorce Me, Mr. Robot", 7, false], ["The Deepfake Scandal", 8, true],
  ["Cursed Pixel", 9, true], ["Midnight Server", 10, true],
  ["Her Hologram Lover", 11, false], ["The Last Upload", 12, false],
].map(([title, n, adult]) => ({
  id: "m" + n, title, adult,
  cover: `https://picsum.photos/seed/kb${n}/300/450`,
  eps: 8 + (n % 5),
  desc: "Ek AI-generated short drama. Mock data se chal raha hai — Step 3 me asli source lag jayega.",
}));

const SAMPLE = [
  "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
  "https://test-streams.mux.dev/pts_shift/master.m3u8",
];

export const provider = {
  async feed(kind = "home") {
    await wait(250);
    return kind === "new" ? [...MOCK].reverse() : MOCK;
  },
  async search(q) {
    await wait(200);
    const k = q.toLowerCase();
    return MOCK.filter((m) => m.title.toLowerCase().includes(k));
  },
  async detail(id) {
    await wait(150);
    const m = MOCK.find((x) => x.id === id);
    if (!m) throw new Error("not_found");
    return m;
  },
  async episodes(id) {
    const m = await this.detail(id);
    return Array.from({ length: m.eps }, (_, i) => i + 1);
  },
  async resolve(id, ep) {
    await wait(300);
    return SAMPLE[(+ep || 1) % SAMPLE.length];
  },
};

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
