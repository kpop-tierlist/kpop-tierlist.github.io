// 曲のカードと段の印。画面と書き出し画像で同じ絵を使う。
export const TIERS = ["S", "A", "B", "C", "D"];
export const RATIO = 1.3;
const ART = 0.76;                    // カードの上側、ジャケットの高さ（幅に対して）
export const theme = GROUPS[document.documentElement.dataset.group].look;   // groups.js で決めた見た目
export const font = (size) => theme.font.replace("{}", size);                            // 曲名
export const display = (size) => (theme.display ?? theme.font).replace("{}", size);      // グループ名と段の印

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
  const body = Array.isArray(path) ? path.map((d) => `<path d="${d}" fill="${fill}" fill-rule="evenodd"/>`).join("") : `<path d="${path}" fill="${fill}"/>`;   // 配列なら部品ごとに塗る（重なっても穴があかない）
  return `<svg viewBox="0 0 100 92" aria-hidden="true">${body}${shine.map(([d, v]) => `<path d="${d}" fill="${v > 0 ? "#fff" : "#000"}" opacity="${Math.abs(v)}"/>`).join("")}</svg>`;
}
export function drawMark(x, cx, cy, w, tier) {
  const [fill, ink] = theme.tiers[tier], { path, shine, letterY } = theme.shape;
  x.save(); x.translate(cx - w / 2, cy - w * 0.46); x.scale(w / 100, w / 100);
  x.fillStyle = fill; if (Array.isArray(path)) for (const d of path) x.fill(new Path2D(d), "evenodd"); else x.fill(new Path2D(path));
  for (const [d, v] of shine) { x.globalAlpha = Math.abs(v); x.fillStyle = v > 0 ? "#fff" : "#000"; x.fill(new Path2D(d)); }
  x.restore();
  x.save(); x.fillStyle = ink; x.textAlign = "center"; x.textBaseline = "alphabetic";
  x.font = display(w * theme.letter); x.fillText(tier, cx, cy + w * letterY); x.restore();
}

// 改行できる所で分ける：空白、長い単語どうしの「-」、日本語の言葉の切れ目。[文字, 前とのつなぎ] の並びで返す
const LONG = {                                                   // 空白のない長い曲名は、切れ目を決めておく
  MONEYMONEYMONEY: ["MONEY", "MONEY", "MONEY"], YOUNGCREATORCREW: ["YOUNG", "CREATOR", "CREW"], Mamihlapinatapai: ["Mamihla", "pinatapai"],
  LOVEPOCALYPSE: ["LOVE", "POCALYPSE"], GROUNDWORK: ["GROUND", "WORK"],
};
const JA = /^[\u3040-\u30ff\u4e00-\u9fff々、。]{7,}$/;
function pieces(text) {
  const out = [];
  for (const word of text.split(" ")) {
    if (word === ":" && out.length) { out.at(-1)[0] += " :"; continue; }        // 「:」だけ次の行に落とさない
    let parts = LONG[word] ?? word.split(/(?<=[A-Za-z]{4}-)(?=[A-Za-z]{4})/);
    if (JA.test(word) && Intl.Segmenter) {
      parts = [""];
      for (const { segment } of new Intl.Segmenter("ja", { granularity: "word" }).segment(word))
        parts.at(-1).length >= 4 && segment.length > 1 ? parts.push(segment) : parts[parts.length - 1] += segment;
    }
    parts.forEach((p, i) => out.push([p, i ? (LONG[word] ? null : "") : " "]));
  }
  return out;
}
// 1〜4行に分ける全パターン
function splits(text) {
  const words = pieces(text), out = [];
  for (let m = 0; m < 1 << (words.length - 1); m++) {
    const lines = [words[0][0]];                                  // つなぎが null の所は必ず改行する
    for (let i = 1; i < words.length; i++) m >> (i - 1) & 1 || words[i][1] === null ? lines.push(words[i][0]) : lines[lines.length - 1] += words[i][1] + words[i][0];
    if (lines.length <= 4) out.push(lines);
  }
  return out;
}
// 全部の行を同じ大きさにする。曲どうしもそろうように上限をつける（カードの幅に対する割合）
// 上下の余白は、3行以上の長い曲名ほど詰まって見えるので広めにとる（そのぶん文字を小さくする）
const margin = (rows) => (rows > 2 ? 0.095 : 0.06);
function fit(x, song, w, W, bandH, small, max) {
  x.font = font(100);
  const heads = splits(song.title);
  const tails = song.version ? splits(song.version) : [[]];
  let best = null;
  for (const head of heads) for (const tail of tails) {
    const lines = [...head, ...tail];
    const widest = Math.max(...lines.map((l) => x.measureText(l).width));
    const H = bandH - small * 1.2 - w * margin(lines.length + (small ? 1 : 0)) * 2;
    const size = Math.min((W / widest) * 100, H / (lines.length * theme.lead), max);
    // 「(」の途中で切れる分け方は読みにくいので、大きさがあまり変わらなければ避ける
    const score = size * (lines.some((l) => /^\(.$/.test(l) || (l.lastIndexOf("(") > 0 && !l.includes(")", l.lastIndexOf("(")))) ? 0.78 : 1);
    if (!best || score > best.score) best = { lines, size, score };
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
  const W = w - pad * 2, cx = left + w / 2;
  // ソロ曲は、曲名の下にメンバー名を括弧つきで小さく入れる
  const member = song.member ? `(${song.member})` : "";
  let small = 0;
  if (member) { x.font = font(100); small = Math.min(w * 0.1, (W / x.measureText(member).width) * 100); }
  const { lines, size } = fit(x, song, w, W, bandH, small, w * (song.version ? theme.maxSmall : theme.max)), step = size * theme.lead;
  const y = top + artH + (bandH - step * lines.length - small * 1.2) / 2;
  x.font = font(size);
  lines.forEach((line, i) => x.fillText(line, cx, y + step * (i + 0.8)));
  if (member) { x.font = font(small); x.fillText(member, cx, y + step * lines.length + small); }
  x.restore();
}
