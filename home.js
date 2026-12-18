const $ = (id) => document.getElementById(id);

/* ---------- グループ ---------- */
const all = Object.entries(GROUPS);
const title = (key) => `<h3>${say(key)}</h3>`;
// 横長でも縦長でも、ロゴの見た目の大きさがそろうようにする
const face = ({ tile: [bg, ink], logo: [src, ratio, zoom = 1] }) =>   // zoom：小さく見えるロゴだけ大きくする
  `<span class="face" style="background:${bg};color:${ink}"><span class="logo" style="--logo:url(${src});--ratio:${ratio};width:${Math.min(83, Math.sqrt(ratio) * 36 * zoom)}%"></span></span>`;
// 世代でしぼる。押してもページは移らず、その場でロゴが入れかわる（対応しているブラウザではなめらかに動く）
let gen = 0;                                                     // 0＝全部
const pick = ([, g]) => !gen || g.gen === gen;
const name = (id) => `style="view-transition-name:g-${id}"`;
// いちばん新しく追加した日のグループだけ、7日のあいだロゴの右上に NEW を出す（added に公開した日を書く）
const latest = Object.values(GROUPS).filter((g) => !g.soon && g.added).map((g) => g.added).sort().pop();
const fresh = (g) => g.added && g.added === latest && Date.now() - Date.parse(g.added + "T00:00:00+09:00") < 7 * 864e5;
const badge = (g) => fresh(g) ? `<b class="new">NEW</b>` : "";
const cards = (team) => all.filter(([, g]) => g.look && g.team === team).filter(pick);
const list = (key, items, cls = "") => items.length ? `<h3 style="view-transition-name:h-${key}">${say(key)}</h3><ul${cls}>${items.join("")}</ul>` : "";
const render = () => {
  const soon = all.filter(([, g]) => !g.look).filter(pick);
  $("groups").innerHTML = list("girls", cards("girls").map(([id, g]) => `<li ${name(id)}><a href="?g=${id}" aria-label="${g.name}">${face(g)}${badge(g)}</a></li>`))
    + list("boys", cards("boys").map(([id, g]) => `<li ${name(id)}><a href="?g=${id}" aria-label="${g.name}">${face(g)}${badge(g)}</a></li>`))
    + list("soon", soon.map(([id, g]) => `<li ${name(id)} role="img" aria-label="${g.name}">${face(g)}</li>`), ' class="soon"');
  for (const b of $("gen").children) b.setAttribute("aria-pressed", String(Number(b.dataset.gen) === gen));
};
$("gen").setAttribute("aria-label", say("gen"));
$("gen").innerHTML = [0, 3, 4, 5].map((n) => `<button data-gen="${n}">${say(n ? "gen" + n : "genAll")}</button>`).join("");
$("gen").onclick = (e) => {
  const b = e.target.closest("button"); if (!b || Number(b.dataset.gen) === gen) return;
  gen = Number(b.dataset.gen);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !still) document.startViewTransition(render).ready.catch(() => {});   // 続けて押したときに前の動きが飛ばされても困らない
  else render();
};
render();

/* ---------- めやすのイラスト：曲がハートにどれだけ刺さったか ---------- */
const INK = "#2A2140";
const heart = (fill) => `<path d="M60 98C29 75 15 58 15 39 15 25 26 15 39 15c9 0 17 5 21 13 4-8 12-13 21-13 13 0 24 10 24 24 0 19-14 36-45 59z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
// 先が (0,0) にある、右向きの矢
const arrow = (move, len = 92) => `<g transform="${move}" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M${-len} 0H-8"/><path d="M0 0L-16-8V8z" fill="#FFD84A"/><path d="M${-len} 0l-9-8h13l8 8-8 8h-13z" fill="#fff"/></g>`;
const line = (d, w = 4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dots = `<circle cx="45" cy="46" r="4.5" fill="${INK}"/><circle cx="75" cy="46" r="4.5" fill="${INK}"/>`;
const mini = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 8C-7 3-9 0-9-4-9-11-1-11 0-6 1-11 9-11 9-4 9 0 7 3 0 8z" fill="#FF4F93" stroke="${INK}" stroke-width="${3 / s}"/>`;
const mouth = `<path d="M48 56H72C72 70 66 76 60 76S48 70 48 56z" fill="${INK}"/><path d="M53 70c3-4 11-4 14 0-3 6-11 6-14 0z" fill="#FF9DB8"/>`;
const rays = Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30} 60 56)" d="M60 56L50-30H70z"/>`).join("");
const wing = `<path d="M22 48C8 48-8 40-14 24-2 28 2 26 6 22 10 30 18 32 26 32z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;

const SCALE = [
  ["S", "#FFE88A", `<g class="rays" fill="#FFF7D1">${rays}</g>${wing}<g transform="matrix(-1 0 0 1 120 0)">${wing}</g>${arrow("translate(114 84) rotate(32)", 112)}${heart("#FF4F93")}${line("M38 47c2-7 12-7 14 0M68 47c2-7 12-7 14 0")}${mouth}<path d="M31 53v8M89 53v8" stroke="#BDEBFF" stroke-width="5" stroke-linecap="round"/><ellipse cx="60" cy="4" rx="22" ry="6.5" fill="none" stroke="${INK}" stroke-width="9"/><ellipse cx="60" cy="4" rx="22" ry="6.5" fill="none" stroke="#FFC928" stroke-width="4.5"/>`],
  ["A", "#FFD3E4", `${arrow("translate(114 84) rotate(32)", 112)}${heart("#FF86B5")}${dots}${mouth}${mini(103, 12, 0.9)}${mini(16, 92, 0.7)}`],
  ["B", "#FFF0A8", `${arrow("translate(34 42) rotate(26)", 44)}${heart("#FFB3D1")}${dots}${line("M51 59c4 7 14 7 18 0")}`],
  ["C", "#CDEBFA", `${heart("#CFE3F5")}${dots}${line("M52 62H68")}${arrow("translate(13 62) rotate(8)", 34)}`],
  ["D", "#DCD9E8", `${heart("#B9B4CE")}${line("M39 46H51M69 46H81")}${line("M52 65c4-5 12-5 16 0")}<g transform="translate(4 -3)">${line("M-10 102L14 92 40 104")}<path d="M54 110L37 111 43 97z" fill="#FFD84A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-10 102l-11-3 11-8 10 6-1 10-10 5z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`],
];
$("scale-list").innerHTML = SCALE.map(([t, bg, art]) => `<li style="background:${bg}"><b>${t}</b><svg viewBox="-24 -14 168 134" aria-hidden="true">${art}</svg><p>${say("scale" + t)}</p></li>`).join("");
