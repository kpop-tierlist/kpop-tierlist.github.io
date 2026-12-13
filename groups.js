// 12グループの一覧と見た目。index.html の先頭で読み、画面の色・文字・ロゴを全部ここから決める。
// 並びはデビュー順（ガールズ6・ボーイズ6）。look があるグループだけ開ける。
(() => {
const heart = { path: "M50 90C18 66 3 48 3 28 3 13 14 3 27 3c10 0 18 5 23 14C55 8 63 3 73 3c13 0 24 10 24 25 0 20-15 38-47 62z", shine: [], letterY: 0.13 };
// カットした宝石。shine は面の光り方 [形, 明るさ]
const gem = {
  path: "M24 4H76L97 32 50 90 3 32z",
  shine: [["M24 4H76L68 20H32z", 0.38], ["M24 4L32 20 20 32H3z", 0.2], ["M76 4L97 32H80L68 20z", 0.06], ["M3 32H20L50 90z", 0.1], ["M97 32H80L50 90z", -0.16]],
  letterY: 0.11,
};
// 光の粒（四つ角の星）。真ん中は文字が入るようにふっくらさせる
const spark = {
  path: "M50 0C57 17 72 33 100 46 72 59 57 75 50 92 43 75 28 59 0 46 28 33 43 17 50 0z",
  shine: [["M50 0C43 17 28 33 0 46L50 46z", 0.35], ["M100 46C72 59 57 75 50 92L50 46z", -0.14]],
  letterY: 0.125,
};

window.GROUPS = {
  aespa: {
    name: "aespa", team: "girls", tile: ["linear-gradient(135deg, #17123A, #6A58D8 60%, #A9E4F0)", "#F3F0FF"], logo: ["logos/aespa.svg", 2.7],
    look: {
      color: "#17123A", fonts: "Chakra+Petch:wght@700&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Chakra Petch", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: spark, letter: 0.36, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#17123A", "#5B4AC6", "#1B1546"], row: "#100C2B", rowOver: "#2A2163", ink: "#F3F0FF", surface: "#1A1440", accent: "#A9F0F7", focus: "#A9F0F7", button: "#C9F4F8", onButton: "#17123A",
      tiers: { S: ["#A9F0F7", "#17123A"], A: ["#C3B2FF", "#17123A"], B: ["#E9E9F4", "#17123A"], C: ["#8E8BB8", "#100C2B"], D: ["#4A4578", "#F3F0FF"] },
    },
  },
  ive: {
    name: "IVE", team: "girls", tile: ["linear-gradient(135deg, #A8062C, #E5225A)", "#FFF1E4"], logo: ["logos/ive.svg", 0.741],
    look: {
      color: "#A8062C", fonts: "Playfair+Display:wght@900&family=Zen+Old+Mincho:wght@700;900",
      font: '900 {}px "Playfair Display", "Hiragino Mincho ProN", "Apple SD Gothic Neo", serif', jp: '"Zen Old Mincho", "Hiragino Mincho ProN", serif',
      shape: gem, letter: 0.44, max: 0.2, maxSmall: 0.15, lead: 1.06,
      bg: ["#A8062C", "#E5225A", "#8E0530"], row: "#4A0520", rowOver: "#6B0A31", ink: "#FFF1E4", surface: "#2B0312", accent: "#EFC987", focus: "#EFC987", button: "#EFC987", onButton: "#3A0418",
      tiers: { S: ["#FF3D78", "#fff"], A: ["#EFC987", "#3A0418"], B: ["#F7E7DF", "#3A0418"], C: ["#C98BA6", "#2B0312"], D: ["#7C4A63", "#fff"] },
    },
  },
  lesserafim: { name: "LE SSERAFIM", team: "girls", tile: ["#101114", "#FFFFFF"], logo: ["logos/lesserafim.svg", 3.187] },
  illit: { name: "ILLIT", team: "girls", tile: ["#FFC4DF", "#8E1457"], logo: ["logos/illit.svg", 3.15] },
  babymonster: { name: "BABYMONSTER", team: "girls", tile: ["#E5142B", "#160204"], logo: ["logos/babymonster.svg", 10.48] },
  hearts2hearts: {
    name: "Hearts2Hearts", team: "girls", tile: ["#A9DDF7", "#17246B"], logo: ["logos/hearts2hearts.svg", 1.126],
    look: {
      color: "#A9DDF7", fonts: "Zen+Maru+Gothic:wght@500;700;900",
      font: '700 {}px "Fredoka", "Hiragino Maru Gothic ProN", sans-serif', jp: '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif',
      shape: heart, letter: 0.46, max: 0.2, maxSmall: 0.15, lead: 1.06,
      bg: ["#A9DDF7"], row: "#E9F7FE", rowOver: "#fff", ink: "#17246B", surface: "#fff", accent: "#FF4F93", focus: "#C9195F", button: "#17246B", onButton: "#fff",
      tiers: { S: ["#FF4F93", "#fff"], A: ["#FFB3D1", "#17246B"], B: ["#FFE23D", "#17246B"], C: ["#7CC8F2", "#17246B"], D: ["#17246B", "#fff"] },
    },
  },
  straykids: { name: "Stray Kids", team: "boys", tile: ["#17080A", "#FF3140"], logo: ["logos/straykids.svg", 1.944] },
  txt: { name: "TOMORROW X TOGETHER", team: "boys", tile: ["#2F8FE8", "#FFFFFF"], logo: ["logos/txt.png", 11.545] },
  enhypen: { name: "ENHYPEN", team: "boys", tile: ["#232B3D", "#E6C98F"], logo: ["logos/enhypen.svg", 6.637] },
  riize: { name: "RIIZE", team: "boys", tile: ["#FF6B16", "#1A0A02"], logo: ["logos/riize.svg", 2.875] },
  nctwish: { name: "NCT WISH", team: "boys", tile: ["#BFF03A", "#123A12"], logo: ["logos/nctwish.png", 1.371] },
  cortis: { name: "CORTIS", team: "boys", tile: ["#D9DEE3", "#15171A"], logo: ["logos/cortis.svg", 4.785] },
};

// リンクの ?g= があればその表、なければホーム
const root = document.documentElement, g = new URLSearchParams(location.search).get("g");
const look = Object.hasOwn(GROUPS, g ?? "") && GROUPS[g].look;
root.dataset.view = look ? "table" : "home";
const fonts = look ? look.fonts : "Zen+Maru+Gothic:wght@500;700;900&family=Gowun+Dodum";
document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${fonts}&display=swap">`);
// 文字の設定が届く前にカードを描くと、別の文字で描かれてしまうので、届いたかどうかを app.js に知らせる
window.fontsReady = new Promise((done) => { document.head.lastElementChild.onload = document.head.lastElementChild.onerror = done; });
if (!look) return;
root.dataset.group = g;
const set = (name, value) => root.style.setProperty(`--${name}`, value), kebab = (k) => k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
for (const k of ["row", "rowOver", "ink", "surface", "accent", "focus", "button", "onButton", "jp"]) set(kebab(k), look[k]);
set("bg", look.bg.length > 1 ? `linear-gradient(135deg, ${look.bg.join(", ")})` : look.bg[0]);
set("shift", look.shape === spark ? "0.5px" : "-2px");
set("latin", look.font.replace("{}", 19).replace("px ", "px/1 "));
document.querySelector("meta[name=theme-color]").content = look.color;
})();
