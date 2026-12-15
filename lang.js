// 画面の言葉。最初はスマホ・パソコンの言語に合わせ（5つになければ英語）、選び直した言語は次に開いたときも覚えておく。index.html の先頭で、groups.js より先に読む。
// 数えるときの名前（置いた- など）と曲名・グループ名は、どの言語でも変えない。
(() => {
const LANGS = { ja: "日本語", ko: "한국어", zh: "繁體中文", th: "ไทย", en: "English" };
const FONTS = { ko: "Noto Sans KR", zh: "Noto Sans TC", th: "Noto Sans Thai" };   // 日本語の文字セットにない字を足す
// 並びは [日本語, 韓国語, 中国語（繁体字）, タイ語, 英語]。{n} には数、{x} には名前が入る
const TEXT = {
  siteTitle: ["K-Popティアリストメーカー", "K-Pop 티어표 메이커", "K-Pop Tier List 產生器", "เว็บทำ K-Pop Tier List", "K-Pop Tier List Maker"],
  lead: ["好きなグループの曲を並べて、画像にしよう", "좋아하는 그룹의 곡을 줄 세우고 이미지로 만들어요", "把喜歡的團體的歌排一排，做成圖片", "จัดอันดับเพลงของวงที่ชอบ แล้วทำเป็นรูป", "Rank your favorite group’s songs and turn them into an image"],
  pick: ["グループを選ぶ", "그룹 선택", "選擇團體", "เลือกวง", "Choose a group"],
  how: ["使い方", "사용법", "使用方法", "วิธีใช้", "How to use"],
  how1: ["グループを選ぶ", "그룹을 골라요", "選擇團體", "เลือกวง", "Choose a group"],
  how2: ["曲をタップして、SからDに置く", "곡을 눌러 S~D에 놓아요", "點歌曲，放到 S～D", "แตะเพลง แล้ววางในระดับ S ถึง D", "Tap a song and place it from S to D"],
  how3: ["画像にして、「画像つきでシェア」からXに投稿", "이미지로 만들고 ‘이미지로 공유’를 눌러 X에 올려요", "做成圖片，按「分享圖片」發到 X", "ทำเป็นรูป แล้วกด “แชร์พร้อมรูป” เพื่อโพสต์ลง X", "Make an image, then tap “Share image” to post on X"],
  scale: ["SからDのめやす", "S~D 기준", "S～D 的標準", "ความหมายของ S ถึง D", "What S to D mean"],
  scaleS: ["神", "갓곡", "神曲", "เพลงระดับเทพ", "Masterpiece"],
  scaleA: ["かなり刺さった", "취향 저격", "超對味", "โดนใจมาก", "Love it"],
  scaleB: ["好き", "좋아요", "喜歡", "ชอบ", "Like it"],
  scaleC: ["ふつう", "무난해요", "普通", "เฉย ๆ", "It’s okay"],
  scaleD: ["刺さらなかった", "안 꽂혔어요", "沒有打中我", "ไม่ค่อยโดนใจ", "Not for me"],
  girls: ["ガールズグループ", "걸그룹", "女團", "เกิร์ลกรุ๊ป", "Girl groups"],
  boys: ["ボーイズグループ", "보이그룹", "男團", "บอยแบนด์", "Boy groups"],
  soon: ["準備中", "준비 중", "準備中", "เร็ว ๆ นี้", "Coming soon"],
  genAll: ["全部", "전체", "全部", "ทั้งหมด", "All"],
  gen3: ["3世代", "3세대", "三代", "เจน 3", "3rd gen"],
  gen4: ["4世代", "4세대", "四代", "เจน 4", "4th gen"],
  gen5: ["5世代", "5세대", "五代", "เจน 5", "5th gen"],
  gen: ["世代でしぼる", "세대별로 보기", "依世代篩選", "เลือกตามเจน", "Filter by generation"],
  credit: ["曲名・ジャケット・試聴はApple Music、ロゴは各グループのものです。ファンが作った非公式のページです。", "곡명·앨범 커버·미리듣기는 Apple Music, 로고는 각 그룹의 것입니다. 팬이 만든 비공식 페이지입니다.", "歌名、專輯封面和試聽來自 Apple Music，標誌屬於各團體。這是粉絲製作的非官方網頁。", "ชื่อเพลง ปก และตัวอย่างเพลงมาจาก Apple Music โลโก้เป็นของแต่ละวง เว็บนี้แฟนคลับทำขึ้น ไม่ใช่เว็บทางการ", "Song titles, covers and previews are from Apple Music. Logos belong to each group. This is an unofficial fan-made page."],
  language: ["言語", "언어", "語言", "ภาษา", "Language"],
  toHome: ["ホームに戻る", "홈으로", "回到首頁", "กลับหน้าแรก", "Back to home"],
  make: ["画像にする", "이미지 만들기", "做成圖片", "ทำเป็นรูป", "Make image"],
  making: ["作っています", "만드는 중", "製作中", "กำลังทำรูป", "Making…"],
  scope: ["並べる曲", "정렬할 곡", "要排的歌", "เพลงที่จะจัดอันดับ", "Songs to rank"],
  all: ["全曲（{n}）", "전곡 ({n})", "全部（{n}）", "ทุกเพลง ({n})", "All songs ({n})"],
  main: ["タイトル曲だけ（{n}）", "타이틀곡만 ({n})", "主打歌（{n}）", "เพลงไตเติล ({n})", "Title tracks ({n})"],
  versions: ["日本語版・リミックスなども入れる", "일본어 버전·리믹스 등도 넣기", "加入日文版、Remix 等版本", "รวมเวอร์ชันญี่ปุ่นและรีมิกซ์", "Include Japanese versions and remixes"],
  reset: ["最初からやり直す", "처음부터 다시 하기", "全部重來", "เริ่มใหม่ทั้งหมด", "Start over"],
  resetAsk: ["置いた曲を全部戻します。いいですか？", "놓은 곡을 모두 되돌릴까요?", "要把排好的歌全部放回去嗎？", "นำเพลงที่วางไว้ออกทั้งหมดใช่ไหม", "Take all songs off the list?"],
  dock: ["まだ置いていない曲", "아직 놓지 않은 곡", "還沒排的歌", "เพลงที่ยังไม่ได้วาง", "Songs not placed yet"],
  hint: ["あと{n}曲。タップするか、長押しして動かす", "{n}곡 남음. 누르거나 길게 눌러 옮겨요", "還剩 {n} 首。點一下，或長按拖曳", "เหลือ {n} เพลง แตะ หรือกดค้างแล้วลาก", "{n} left. Tap, or press and hold to drag"],
  panel: ["選んだ曲", "선택한 곡", "選擇的歌", "เพลงที่เลือก", "Selected song"],
  put: ["{x}に置く", "{x}에 놓기", "放到 {x}", "วางที่ {x}", "Place in {x}"],
  play: ["試聴する", "미리듣기", "試聽", "ฟังตัวอย่าง", "Preview"],
  stop: ["止める", "멈추기", "停止", "หยุด", "Stop"],
  apple: ["Apple Musicで開く", "Apple Music에서 열기", "在 Apple Music 開啟", "เปิดใน Apple Music", "Open in Apple Music"],
  close: ["閉じる", "닫기", "關閉", "ปิด", "Close"],
  prev: ["前へ", "앞으로", "往前", "เลื่อนไปก่อน", "Move left"],
  next: ["後ろへ", "뒤로", "往後", "เลื่อนไปหลัง", "Move right"],
  remove: ["表から外す", "표에서 빼기", "從表中移除", "เอาออก", "Remove"],
  release: ["{x}（{n}年）", "{x} ({n}년)", "{x}（{n}年）", "{x} ({n})", "{x} ({n})"],
  made: ["できた画像", "완성된 이미지", "完成的圖片", "รูปที่ทำเสร็จ", "Your image"],
  madeOf: ["できあがった{x}のティアリスト", "완성된 {x} 티어표", "完成的 {x} Tier List", "Tier List ของ {x}", "{x} tier list"],
  share: ["画像つきでシェア", "이미지로 공유", "分享圖片", "แชร์พร้อมรูป", "Share image"],
  download: ["画像を保存する", "이미지 저장", "儲存圖片", "บันทึกรูป", "Save image"],
  toPhotos: ["写真に保存", "사진에 저장", "存到照片", "บันทึกลงรูปภาพ", "Save to Photos"],
  tierList: ["ティアリスト", "티어표", "Tier List", "Tier List", "Tier List"],
  noSave: ["この画面では保存できません", "이 화면에서는 저장할 수 없어요", "這個畫面無法儲存", "หน้านี้บันทึกไม่ได้", "Your list can’t be saved in this browser"],
  done: ["全部置けた！画像にしてシェアしよう", "다 놓았어요! 이미지로 만들어 공유해요", "全部排好了！做成圖片分享吧", "วางครบแล้ว! ทำเป็นรูปแล้วแชร์เลย", "All placed! Make an image and share it"],
  noPlay: ["試聴できませんでした", "미리듣기를 재생할 수 없어요", "無法播放試聽", "เล่นตัวอย่างไม่ได้", "Couldn’t play the preview"],
  noArt: ["ジャケットが{n}枚読み込めませんでした", "앨범 커버 {n}장을 불러오지 못했어요", "有 {n} 張封面無法載入", "โหลดปกไม่ได้ {n} รูป", "Covers that didn’t load: {n}"],
  needOne: ["先に曲を1つ以上置いてね", "먼저 곡을 하나 이상 놓아 주세요", "請先放至少一首歌", "วางเพลงอย่างน้อย 1 เพลงก่อนนะ", "Place at least one song first"],
  morePick: ["ほかのグループも選ぶと、1つの投稿でまとめてシェアできるよ（{n}つまで）", "다른 그룹도 고르면 한 게시물로 함께 공유할 수 있어요 (최대 {n}개)", "再選其他團體，就能在同一則貼文一起分享（最多 {n} 個）", "เลือกวงอื่นเพิ่ม เพื่อแชร์รวมกันในโพสต์เดียวได้ (สูงสุด {n} วง)", "Add other groups to share them in one post (up to {n})"],
  moreMake: ["ほかのグループの表も作ると、1つの投稿でまとめてシェアできるよ", "다른 그룹의 표도 만들면 한 게시물로 함께 공유할 수 있어요", "也做其他團體的表，就能在同一則貼文一起分享", "ทำตารางของวงอื่นด้วย แล้วแชร์รวมกันในโพสต์เดียวได้", "Make lists for other groups too, and share them in one post"],
  noImage: ["画像にできませんでした。もう一度押してね", "이미지를 만들지 못했어요. 다시 눌러 주세요", "圖片製作失敗，請再按一次", "ทำรูปไม่สำเร็จ ลองกดอีกครั้งนะ", "Couldn’t make the image. Please try again"],
  tooMany: ["1つの投稿に付けられる画像は{n}枚まで。どれかを外してね", "한 게시물에는 이미지를 {n}장까지 넣을 수 있어요. 하나를 빼 주세요", "一則貼文最多 {n} 張圖片，請先取消一個", "หนึ่งโพสต์ใส่รูปได้สูงสุด {n} รูป เอาออกก่อน 1 รูปนะ", "One post can have up to {n} images. Remove one first"],
  noSongs: ["{x}は、今の設定だと見せる曲がないよ", "{x}: 지금 설정에서는 보여 줄 곡이 없어요", "{x}：目前的設定下沒有可顯示的歌", "{x}: ไม่มีเพลงที่จะแสดงในการตั้งค่านี้", "{x}: no songs to show with the current settings"],
  sharePhone: ["「画像つきでシェア」を押して、Xを選んでね", "‘이미지로 공유’를 누르고 X를 선택해 주세요", "按「分享圖片」，再選擇 X", "กด “แชร์พร้อมรูป” แล้วเลือก X", "Tap “Share image” and choose X"],
  sharePC: ["「画像つきでシェア」を押すと、画像をコピーしてXを開くよ", "‘이미지로 공유’를 누르면 이미지를 복사하고 X를 열어요", "按「分享圖片」會複製圖片並開啟 X", "กด “แชร์พร้อมรูป” เพื่อคัดลอกรูปและเปิด X", "“Share image” copies the image and opens X"],
  noShare: ["シェアできませんでした。画像を保存してね", "공유하지 못했어요. 이미지를 저장해 주세요", "無法分享，請先儲存圖片", "แชร์ไม่สำเร็จ บันทึกรูปแทนนะ", "Couldn’t share. Save the image instead"],
  savePhone: ["メニューの「画像を保存」を押すと、写真アプリに入るよ", "메뉴에서 ‘이미지 저장’을 누르면 사진 앱에 저장돼요", "在選單按「儲存影像」，就會存到照片", "กด “บันทึกรูปภาพ” ในเมนู รูปจะเข้าแอปรูปภาพ", "Tap “Save Image” in the menu to add it to Photos"],
  copied: ["画像をコピーしたよ。Xの投稿画面で貼り付けてね", "이미지를 복사했어요. X 게시 화면에 붙여 넣어 주세요", "圖片已複製，請在 X 的發文畫面貼上", "คัดลอกรูปแล้ว วางในหน้าโพสต์ของ X ได้เลย", "Image copied. Paste it into your post on X"],
  notCopied: ["画像はコピーできませんでした。保存してXで付けてね", "이미지를 복사하지 못했어요. 저장한 뒤 X에 첨부해 주세요", "無法複製圖片，請儲存後在 X 附上", "คัดลอกรูปไม่ได้ บันทึกรูปแล้วแนบใน X นะ", "Couldn’t copy the image. Save it and attach it on X"],
  // 日本語のタグはどの言語でも付けて、投稿が1か所に集まるようにする
  tags: ["#KPOPティアリスト", ...Array(4).fill("#KPOPTierlist #KPOPティアリスト")],
};

// 端末の言語の並び（例: ["ko-KR", "en-US"]）から、上から順に見て最初に合うもの
const pick = (list) => list.map((l) => l.toLowerCase().split("-")[0]).find((l) => Object.hasOwn(LANGS, l)) ?? "en";
let lang = pick(navigator.languages?.length ? [...navigator.languages] : [navigator.language ?? "ja"]);
try { const saved = localStorage.getItem("lang"); if (Object.hasOwn(LANGS, saved ?? "")) lang = saved; } catch { /* 覚えられない画面では自動のまま */ }
const at = Object.keys(LANGS).indexOf(lang);
window.LANG = lang;
window.pickLang = pick;   // 確かめる用
window.LANG_FONT = FONTS[lang] ?? "";
window.say = (key, values = {}) => TEXT[key][at].replace(/\{(\w)\}/g, (_, k) => values[k]);
document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;

// index.html に書いてある日本語を、選んだ言語に入れかえる。切り替えの場所もここで作る
window.sayAll = () => {
  for (const el of document.querySelectorAll("[data-say]")) el.textContent = say(el.dataset.say);
  for (const el of document.querySelectorAll("[data-label]")) el.setAttribute("aria-label", say(el.dataset.label));
  document.title = say("siteTitle");
  const tag = (id) => (id === "zh" ? "zh-Hant" : id);
  const list = document.getElementById("home-lang"), select = document.getElementById("lang-select");
  list.innerHTML = Object.entries(LANGS).map(([id, name]) => `<button data-lang="${id}" lang="${tag(id)}" aria-pressed="${id === lang}">${name}</button>`).join("");
  select.innerHTML = Object.entries(LANGS).map(([id, name]) => `<option value="${id}" lang="${tag(id)}">${name}</option>`).join("");
  select.value = lang;
  document.getElementById("lang-name").textContent = LANGS[lang];
  list.onclick = (e) => change(e.target.closest("[data-lang]")?.dataset.lang);
  select.onchange = () => change(select.value);
};
function change(to) {
  if (!to || to === lang) return;
  try { localStorage.setItem("lang", to); } catch { return; }
  try { window.goatcounter.count({ path: `言語-${to}`, title: `言語（${LANGS[to]}）`, event: true }); } catch { /* 数えられなくてもよい */ }
  location.reload();                                            // 置いた曲は保存してあるので、読み直しても消えない
}
})();
