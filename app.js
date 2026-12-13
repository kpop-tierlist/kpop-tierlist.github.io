import { drawTile, loadArt, drawMark, markSVG, font, theme, TIERS, RATIO } from "./draw.js";

const $ = (id) => document.getElementById(id);
const groupId = document.documentElement.dataset.group;   // groups.js で決まる
const [logoSrc, logoRatio] = GROUPS[groupId].logo;
const group = await (await fetch(`data/${groupId}.json`)).json();
const songs = new Map(group.songs.map((s) => [s.id, s]));
const fullTitle = (s) => s.title + (s.version || s.member ? `（${s.version || s.member}）` : "");

/* ---------- 保存 ---------- */
const KEY = `tier:${group.id}`;
const blank = () => ({ scope: "all", versions: false, tiers: Object.fromEntries(TIERS.map((t) => [t, []])) });
let state = load();
function load() {
  const s = blank();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    const used = new Set();
    s.versions = !!saved?.versions;
    if (saved?.scope === "main") s.scope = "main";
    for (const t of TIERS) for (const id of saved?.tiers?.[t] ?? [])
      if (songs.has(id) && !used.has(id)) { used.add(id); s.tiers[t].push(id); }
  } catch { /* 壊れていたら最初から */ }
  return s;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { toast("この画面では保存できません"); } }

// 見せる曲。隠れた曲も、置いた場所は覚えたまま
const visible = (id) => (state.scope === "main" ? songs.get(id).main : state.versions || !songs.get(id).version);
const tierOf = (id) => TIERS.find((t) => state.tiers[t].includes(id)) ?? "pool";
const pool = () => group.songs.filter((s) => visible(s.id) && tierOf(s.id) === "pool").map((s) => s.id);

function place(id, tier, beforeId = null) {
  if (beforeId === id) return;
  for (const t of TIERS) state.tiers[t] = state.tiers[t].filter((x) => x !== id);
  if (tier !== "pool") {
    const list = state.tiers[tier];
    const i = beforeId ? list.indexOf(beforeId) : -1;
    list.splice(i < 0 ? list.length : i, 0, id);
  }
  save();
}

/* ---------- 表示 ---------- */
const markHTML = (t) => `<span class="mark">${markSVG(t)}<b style="color:${theme.tiers[t][1]}">${t}</b></span>`;
$("group-logo").ariaLabel = group.name;
$("group-logo").style.cssText = `--logo: url(${logoSrc}); --ratio: ${logoRatio}`;
document.title = `${group.name} ティアリスト`;
$("group-select").innerHTML = Object.entries(GROUPS).filter(([, t]) => t.look).map(([id, t]) => `<option value="${id}">${t.name}</option>`).join("");
$("group-select").value = groupId;
$("group-select").onchange = (e) => { location.search = `?g=${e.target.value}`; };
$("tiers").innerHTML = TIERS.map((t) => `<div class="row" data-tier="${t}"><div class="label">${markHTML(t)}</div><div class="slot"></div></div>`).join("");
$("panel-tiers").innerHTML = TIERS.map((t) => `<button data-put="${t}" aria-label="${t}に置く">${markHTML(t)}</button>`).join("");

function makeCanvas(song, w) {
  const c = document.createElement("canvas");
  const scale = Math.min(3, window.devicePixelRatio || 1);
  c.width = Math.round(w * scale); c.height = Math.round(w * RATIO * scale);
  const paint = (img) => drawTile(c.getContext("2d"), 0, 0, c.width, song, img);
  paint(null);
  loadArt(song).then(paint, () => {});
  return c;
}
const tiles = new Map();
function tile(id) {
  if (!tiles.has(id)) {
    const b = document.createElement("button");
    b.className = "tile"; b.dataset.id = id;
    b.setAttribute("aria-label", fullTitle(songs.get(id)));
    b.append(makeCanvas(songs.get(id), 92));
    tiles.set(id, b);
  }
  return tiles.get(id);
}

let selected = null;
function render() {
  const focusId = document.activeElement?.dataset?.id;
  for (const t of TIERS) document.querySelector(`.row[data-tier=${t}] .slot`).replaceChildren(...state.tiers[t].filter(visible).map(tile));
  const rest = pool();
  const scroll = $("pool").scrollLeft;
  $("pool").replaceChildren(...rest.map(tile));
  $("pool").scrollLeft = scroll;
  for (const [id, b] of tiles) b.setAttribute("aria-pressed", id === selected);
  $("show-versions").checked = state.versions;
  $("versions-label").hidden = state.scope === "main";
  for (const b of $("scope").children) b.setAttribute("aria-pressed", b.dataset.scope === state.scope);
  $("dock-hint").textContent = `あと${rest.length}曲。タップするか、長押しして動かす`;
  $("dock").hidden = !!selected || !rest.length;
  $("panel").hidden = !selected;
  if (focusId && tiles.get(focusId)?.isConnected) tiles.get(focusId).focus({ preventScroll: true });
  if (selected) renderPanel();
}
let panelId = null;
function renderPanel() {
  const s = songs.get(selected), t = tierOf(selected);
  if (panelId !== selected) { $("panel-tile").replaceChildren(makeCanvas(s, 84)); panelId = selected; }
  $("panel-title").textContent = fullTitle(s);
  $("panel-release").textContent = `${s.release}（${s.date.slice(0, 4)}年）`;
  $("panel-link").href = s.link;
  $("play").hidden = !s.preview;
  for (const b of $("panel-tiers").children) b.setAttribute("aria-pressed", b.dataset.put === t);
  $("panel-move").hidden = t === "pool";
}

const count = (f) => group.songs.filter(f).length;
$("scope").children[0].textContent = `全曲（${count((s) => !s.version)}）`;
$("scope").children[1].textContent = `タイトル曲だけ（${count((s) => s.main)}）`;
$("scope").onclick = (e) => {
  const to = e.target.closest("[data-scope]")?.dataset.scope;
  if (!to || to === state.scope) return;
  state.scope = to; save();
  if (selected && !visible(selected)) select(null); else render();
};

/* ---------- 選んで置く ---------- */
function select(id) {
  const wasPlaying = !audio.paused;
  if (id !== selected) stop();
  selected = id; render();
  if (id) { if (wasPlaying) play(); tiles.get(id).scrollIntoView({ block: "nearest" }); }
}
$("panel-close").onclick = () => select(null);
$("panel-tiers").onclick = (e) => {
  const to = e.target.closest("[data-put]")?.dataset.put;
  if (!to || to === tierOf(selected)) return;
  const from = tierOf(selected), before = pool(), i = before.indexOf(selected);
  place(selected, to);
  if (from !== "pool") return render();
  const rest = pool();               // 続けて次の曲へ
  if (!rest.length) toast("全部置けた！画像にしてシェアしよう");
  select(rest[i] ?? rest[0] ?? null);
};
function shift(d) {
  const t = tierOf(selected), list = state.tiers[t].filter(visible), i = list.indexOf(selected);
  if (i + d < 0 || i + d >= list.length) return;
  place(selected, t, d < 0 ? list[i - 1] : list[i + 2] ?? null);
  render();
}
$("move-prev").onclick = () => shift(-1);
$("move-next").onclick = () => shift(1);
$("remove").onclick = () => { place(selected, "pool"); select(null); };
$("show-versions").onchange = (e) => {
  state.versions = e.target.checked; save();
  if (selected && !visible(selected)) select(null); else render();
};
$("reset").onclick = () => {
  if (!confirm("置いた曲を全部戻します。いいですか？")) return;
  for (const t of TIERS) state.tiers[t] = [];
  save(); select(null);
};

/* ---------- 試聴 ---------- */
const audio = $("audio");
async function play() {
  const s = songs.get(selected);
  audio.src = s.preview;
  try { await audio.play(); }
  catch (e) {
    if (e.name === "AbortError" || selected !== s.id) return;
    try {                            // 試聴の場所が変わっていたら取り直す
      const r = await (await fetch(`https://itunes.apple.com/lookup?id=${s.id}&country=jp`)).json();
      if (selected !== s.id) return;
      s.preview = r.results[0].previewUrl; audio.src = s.preview; await audio.play();
    } catch { toast("試聴できませんでした"); }
  }
}
function stop() { audio.pause(); }
$("play").onclick = () => (audio.paused ? play() : stop());
for (const ev of ["play", "pause", "ended"]) audio.addEventListener(ev, () => { $("play").textContent = audio.paused ? "試聴する" : "止める"; });

/* ---------- 指・マウスで動かす ---------- */
let drag = null, justDragged = false;
document.addEventListener("pointerdown", (e) => {
  const el = e.target.closest(".tile");
  justDragged = false;
  if (!el || e.button || drag) return;
  drag = { id: el.dataset.id, el, pointer: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, on: false };
  if (e.pointerType !== "mouse") drag.timer = setTimeout(lift, 220);
  else e.preventDefault();
});
function lift() {
  if (!drag) return;
  drag.on = true;
  drag.ghost = makeCanvas(songs.get(drag.id), 92);
  drag.ghost.className = "ghost";
  document.body.append(drag.ghost);
  drag.el.classList.add("lifted");
  navigator.vibrate?.(10);
  hover(); requestAnimationFrame(edgeScroll);
}
function clearMarks() {
  document.querySelectorAll(".over,.before,.after").forEach((n) => n.classList.remove("over", "before", "after"));
}
function hover() {
  const { x, y, ghost } = drag;
  ghost.style.transform = `translate(${x - ghost.offsetWidth / 2}px, ${y - ghost.offsetHeight * 0.75}px)`;
  clearMarks();
  const under = document.elementFromPoint(x, y);
  const row = under?.closest(".row"), inDock = under?.closest("#dock");
  drag.to = row ? row.dataset.tier : inDock ? "pool" : null;
  drag.before = null;
  if (inDock) $("dock").classList.add("over");
  if (!row) return;
  row.classList.add("over");
  const list = [...row.querySelectorAll(".tile")].filter((n) => n !== drag.el);
  const next = list.find((n) => { const r = n.getBoundingClientRect(); return y < r.top || (y <= r.bottom + 4 && x < r.left + r.width / 2); });
  if (next) { drag.before = next.dataset.id; next.classList.add("before"); }
  else list.at(-1)?.classList.add("after");
}
function edgeScroll() {
  if (!drag?.on) return;
  const r = $("board").getBoundingClientRect(), old = $("board").scrollTop;
  if (drag.y < r.top + 36) $("board").scrollTop -= 7;
  else if (drag.y > r.bottom - 36 && drag.y < r.bottom) $("board").scrollTop += 7;
  if ($("board").scrollTop !== old) hover();
  requestAnimationFrame(edgeScroll);
}
document.addEventListener("pointermove", (e) => {
  if (!drag || e.pointerId !== drag.pointer) return;
  drag.x = e.clientX; drag.y = e.clientY;
  if (drag.on) return hover();
  if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 7) e.pointerType === "mouse" ? lift() : endDrag(false);
});
function endDrag(drop) {
  if (!drag) return;
  const d = drag; drag = null;
  clearTimeout(d.timer);
  if (!d.on) return;
  justDragged = true; setTimeout(() => { justDragged = false; }, 50);
  d.ghost.remove(); d.el.classList.remove("lifted"); clearMarks();
  if (drop && d.to) { place(d.id, d.to, d.before); render(); }
}
document.addEventListener("pointerup", (e) => { if (drag?.pointer === e.pointerId) endDrag(true); });
document.addEventListener("pointercancel", (e) => { if (drag?.pointer === e.pointerId) endDrag(false); });
document.addEventListener("touchmove", (e) => { if (drag?.on) e.preventDefault(); }, { passive: false });
document.addEventListener("contextmenu", (e) => { if (e.target.closest(".tile")) e.preventDefault(); });
document.addEventListener("click", (e) => {
  const el = e.target.closest(".tile");
  if (justDragged) { justDragged = false; return; }
  if (el) select(el.dataset.id === selected ? null : el.dataset.id);
});

/* ---------- 画像にする ---------- */
// ロゴの形だけ使って、そのグループの文字の色で塗る
async function loadLogo() {
  try {
    const img = new Image(); img.src = logoSrc; await img.decode();
    const c = document.createElement("canvas"), x = c.getContext("2d");
    c.width = 900; c.height = Math.round(900 / logoRatio);
    x.drawImage(img, 0, 0, c.width, c.height);
    x.globalCompositeOperation = "source-in"; x.fillStyle = theme.ink; x.fillRect(0, 0, c.width, c.height);
    return c;
  } catch { return null; }
}
async function makeImage() {
  const pad = 30, label = 150, w = 160, gap = 12, h = w * RATIO;
  const rows = TIERS.map((t) => ({ t, ids: state.tiers[t].filter(visible) }));
  // 曲が多いときは横に並べる数を増やして、縦に長くなりすぎないようにする
  let per = 5, W, H;
  const height = (r) => Math.max(1, Math.ceil(r.ids.length / per)) * (h + gap) + gap;
  for (; ; per++) {
    W = pad * 2 + label + per * (w + gap);
    H = 130 + rows.reduce((a, r) => a + height(r) + 10, 0) + 20;
    if (H <= W * 1.3 || per >= 14) break;
  }
  const c = document.createElement("canvas");
  c.width = W; c.height = Math.round(H);
  const x = c.getContext("2d");
  const bg = x.createLinearGradient(0, 0, W, c.height);
  theme.bg.forEach((color, i) => bg.addColorStop(theme.bg.length > 1 ? i / (theme.bg.length - 1) : 0, color));
  x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = theme.ink; x.textBaseline = "middle";
  const logo = await loadLogo(), lw = Math.min(logoRatio * 88, 330), lh = lw / logoRatio;
  let nameW = lw;
  if (logo) x.drawImage(logo, pad, 66 - lh / 2, lw, lh);
  else { x.font = font(60); x.fillText(group.name, pad, 68); nameW = x.measureText(group.name).width; }
  const jp = `900 34px ${theme.jp}`;
  await document.fonts.load(jp, "ティアリスト").catch(() => {});
  x.font = jp; x.fillText("ティアリスト", pad + nameW + 22, 68);
  let y = 130, failed = 0;
  for (const r of rows) {
    const rh = height(r);
    x.fillStyle = theme.row; x.beginPath(); x.roundRect(pad, y, W - pad * 2, rh, 26); x.fill();
    drawMark(x, pad + label / 2, y + rh / 2, 108, r.t);
    for (const [i, id] of r.ids.entries()) {
      const s = songs.get(id), img = await loadArt(s).catch(() => (failed++, null));
      drawTile(x, pad + label + (i % per) * (w + gap), y + gap + Math.floor(i / per) * (h + gap), w, s, img, 14);
    }
    y += rh + 10;
  }
  if (failed) toast(`ジャケットが${failed}枚読み込めませんでした`);
  return new Promise((ok, ng) => c.toBlob((b) => (b ? ok(b) : ng(new Error("blob"))), "image/png"));
}
let file = null, url = null, canShare = false, toPhotos = false;
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
$("make-image").onclick = async () => {
  if (!TIERS.some((t) => state.tiers[t].some(visible))) return toast("先に曲を1つ以上置いてね");
  const b = $("make-image"); b.disabled = true; b.textContent = "作っています";
  try {
    const blob = await makeImage();
    file = new File([blob], `${group.id}-tier.png`, { type: "image/png" });
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob);
    $("result").src = url; $("download").href = url; $("download").download = file.name;
    canShare = !!navigator.canShare?.({ files: [file] });
    toPhotos = IOS && canShare;
    $("download").textContent = toPhotos ? "写真に保存" : "画像を保存する";
    note(canShare ? "「画像つきでシェア」を押して、Xを選んでね" : "「画像つきでシェア」を押すと、画像をコピーしてXを開くよ");
    stop(); $("image-dialog").showModal();
  } catch { toast("画像にできませんでした。もう一度押してね"); }
  finally { b.disabled = false; b.textContent = "画像にする"; }
};
const note = (text) => { $("image-note").textContent = text; };
// 自動で入れるのはハッシュタグとリンクだけ。文章は本人が書く（「K-Pop」の「-」はXだとタグが切れるので入れない）
const postText = () => `#KPOPティアリスト\n${new URL(`?g=${group.id}`, location.href)}`;
const share = (data) => navigator.share(data).catch((e) => { if (e.name !== "AbortError") note("シェアできませんでした。画像を保存してね"); });
// 共有メニューでXを選ぶと、画像・ハッシュタグ・リンクをまとめて渡せる
$("share").onclick = () => (canShare ? share({ files: [file], text: postText() }) : openX());
// iPhoneは普通に保存するとファイルアプリに入るので、共有メニューの「画像を保存」で写真アプリに入れてもらう
$("download").onclick = (e) => {
  if (!toPhotos) return;
  e.preventDefault(); note("メニューの「画像を保存」を押すと、写真アプリに入るよ"); share({ files: [file] });
};
// 共有メニューがないパソコンではXを直接開く。この開き方では画像を付けられないので、先に画像をコピーしておく
async function openX() {
  let copied = false;
  try {
    const write = navigator.clipboard.write([new ClipboardItem({ "image/png": file })]).then(() => (copied = true));
    await Promise.race([write, new Promise((r) => setTimeout(r, 500))]);   // 待ちすぎると投稿画面を開けなくなる
  } catch {}
  const link = `https://x.com/intent/post?text=${encodeURIComponent(postText())}`, opened = window.open(link, "_blank");
  if (opened) opened.opener = null;
  note(copied ? "画像をコピーしたよ。Xの投稿画面で貼り付けてね" : "画像はコピーできませんでした。保存してXで付けてね");
  if (!opened) location.href = link;                          // 新しいタブを止められたら、このページのまま開く
}
$("dialog-close").onclick = () => $("image-dialog").close();

let toastTimer;
function toast(text) {
  $("toast").textContent = text; $("toast").classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2600);
}

await Promise.race([fontsReady.then(() => document.fonts.load(font(40))), new Promise((r) => setTimeout(r, 3000))]).catch(() => {});
render();
