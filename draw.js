import { THEMES } from "./themes.js";
// 曲のカードと段の印。画面と書き出し画像で同じ絵を使う。
export const TIERS = ["S", "A", "B", "C", "D"];
export const RATIO = 1.3;
const ART = 0.76;                    // カードの上側、ジャケットの高さ（幅に対して）
export let theme = THEMES.hearts2hearts;
export const useTheme = (id) => (theme = THEMES[id]);
export const font = (size) => theme.font.replace("{}", size);

const arts = new Map();
export function loadArt(song) {
  if (!arts.has(song.art)) {
    const p = new Promise((ok, ng) => {
      const i = new Image(); i.crossOrigin = "anonymous";
      i.onload = () => ok(i); i.onerror = ng; i.src = song.art;
    });
    p.catch(() => arts.delete(song.art));
    arts.set(song.art, p);
  }
  return arts.get(song.art);
}

export function markSVG(tier) {
  const [fill] = theme.tiers[tier], { path, shine } = theme.shape;
  return `<svg viewBox="0 0 100 92" aria-hidden="true"><path d="${path}" fill="${fill}"/>${shine.map(([d, v]) => `<path d="${d}" fill="${v > 0 ? "#fff" : "#000"}" opacity="${Math.abs(v)}"/>`).join("")}</svg>`;
}
export function drawMark(x, cx, cy, w, tier) {
  const [fill, ink] = theme.tiers[tier], { path, shine, letterY } = theme.shape;
  x.save(); x.translate(cx - w / 2, cy - w * 0.46); x.scale(w / 100, w / 100);
  x.fillStyle = fill; x.fill(new Path2D(path));
  for (const [d, v] of shine) { x.globalAlpha = Math.abs(v); x.fillStyle = v > 0 ? "#fff" : "#000"; x.fill(new Path2D(d)); }
  x.restore();
  x.save(); x.fillStyle = ink; x.textAlign = "center"; x.textBaseline = "alphabetic";
  x.font = font(w * theme.letter); x.fillText(tier, cx, cy + w * letterY); x.restore();
}

// 単語の区切りで1〜4行に分ける全パターン
function splits(words) {
  const out = [];
  for (let m = 0; m < 1 << (words.length - 1); m++) {
    const lines = [words[0]];
    for (let i = 1; i < words.length; i++) m >> (i - 1) & 1 ? lines.push(words[i]) : lines[lines.length - 1] += " " + words[i];
    if (lines.length <= 4) out.push(lines);
  }
  return out;
}
// 全部の行を同じ大きさにする。曲どうしもそろうように上限をつける（カードの幅に対する割合）
function fit(x, song, W, H, max) {
  x.font = font(100);
  const heads = splits(song.title.split(" "));
  const tails = song.version ? splits(song.version.split(" ")) : [[]];
  let best = null;
  for (const head of heads) for (const tail of tails) {
    const lines = [...head, ...tail];
    const widest = Math.max(...lines.map((l) => x.measureText(l).width));
    const size = Math.min((W / widest) * 100, H / (lines.length * theme.lead), max);
    if (!best || size > best.size) best = { lines, size };
  }
  return best;
}

export function drawTile(x, left, top, w, song, img, r = 0) {
  const h = w * RATIO, artH = w * ART, bandH = h - artH, pad = w * 0.05;
  x.save();
  x.beginPath(); x.roundRect(left, top, w, h, r); x.clip();
  x.fillStyle = song.bg; x.fillRect(left, top, w, h);
  if (img) x.drawImage(img, 0, img.height * song.crop, img.width, img.height * ART, left, top, w, artH);
  x.fillStyle = song.ink; x.textAlign = "center"; x.textBaseline = "alphabetic";
  const W = w - pad * 2, H = bandH - pad * 1.4, cx = left + w / 2;
  // ソロ曲は、曲名の下にメンバー名を括弧つきで小さく入れる
  const member = song.member ? `(${song.member})` : "";
  let small = 0;
  if (member) { x.font = font(100); small = Math.min(w * 0.1, (W / x.measureText(member).width) * 100); }
  const { lines, size } = fit(x, song, W, H - small * 1.2, w * (song.version ? theme.maxSmall : theme.max)), step = size * theme.lead;
  const y = top + artH + (bandH - step * lines.length - small * 1.2) / 2;
  x.font = font(size);
  lines.forEach((line, i) => x.fillText(line, cx, y + step * (i + 0.8)));
  if (member) { x.font = font(small); x.fillText(member, cx, y + step * lines.length + small); }
  x.restore();
}
