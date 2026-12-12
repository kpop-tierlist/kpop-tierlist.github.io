// 曲のカードとハート。画面と書き出し画像で同じ絵を使う。
export const TIERS = ["S", "A", "B", "C", "D"];
export const TIER_COLORS = { S: ["#FF4F93", "#fff"], A: ["#FFB3D1", "#17246B"], B: ["#FFE23D", "#17246B"], C: ["#7CC8F2", "#17246B"], D: ["#17246B", "#fff"] };
export const HEART_PATH = "M50 90C18 66 3 48 3 28 3 13 14 3 27 3c10 0 18 5 23 14C55 8 63 3 73 3c13 0 24 10 24 25 0 20-15 38-47 62z";
export const RATIO = 1.3;
const ART = 0.76;                    // カードの上側、ジャケットの高さ（幅に対して）
const font = (size) => `700 ${size}px "Fredoka", "Hiragino Maru Gothic ProN", sans-serif`;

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

export function drawHeart(x, cx, cy, w, tier) {
  x.save(); x.translate(cx - w / 2, cy - w * 0.46); x.scale(w / 100, w / 100);
  x.fillStyle = TIER_COLORS[tier][0]; x.fill(new Path2D(HEART_PATH)); x.restore();
  x.save(); x.fillStyle = TIER_COLORS[tier][1]; x.textAlign = "center"; x.textBaseline = "alphabetic";
  x.font = font(w * 0.46); x.fillText(tier, cx, cy + w * 0.13); x.restore();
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
const LEAD = 1.06;
// 全部の行を同じ大きさにする。曲どうしもそろうように上限をつける（カードの幅に対する割合）
const MAX_SIZE = 0.2, MAX_SIZE_VERSION = 0.15;
function fit(x, song, W, H, max) {
  x.font = font(100);
  const heads = splits(song.title.split(" "));
  const tails = song.version ? splits(song.version.split(" ")) : [[]];
  let best = null;
  for (const head of heads) for (const tail of tails) {
    const lines = [...head, ...tail];
    const widest = Math.max(...lines.map((l) => x.measureText(l).width));
    const size = Math.min((W / widest) * 100, H / (lines.length * LEAD), max);
    if (!best || size > best.size) best = { lines, size };
  }
  return best;
}

export function drawTile(x, left, top, w, song, img, r = 0) {
  const h = w * RATIO, artH = w * ART, bandH = h - artH, pad = w * 0.05;
  x.save();
  x.beginPath(); x.roundRect(left, top, w, h, r); x.clip();
  x.fillStyle = song.bg; x.fillRect(left, top, w, h);
  if (img) x.drawImage(img, 0, img.height * 0.06, img.width, img.height * ART, left, top, w, artH);
  x.fillStyle = song.ink; x.textAlign = "center"; x.textBaseline = "alphabetic";
  const W = w - pad * 2, H = bandH - pad * 1.4, cx = left + w / 2;
  const { lines, size } = fit(x, song, W, H, w * (song.version ? MAX_SIZE_VERSION : MAX_SIZE)), step = size * LEAD;
  const y = top + artH + (bandH - step * lines.length) / 2;
  x.font = font(size);
  lines.forEach((line, i) => x.fillText(line, cx, y + step * (i + 0.8)));
  x.restore();
}
