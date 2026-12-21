// グループの一覧と見た目。index.html の先頭で読み、画面の色・文字・ロゴを全部ここから決める。
// 曲名は font（読みやすさ優先）、グループ名と段の印は display（ロゴに寄せた文字。なければ font）。
// 並びはデビュー順。look があるグループだけ開ける。ないグループはホームの「準備中」に出る。
(() => {
// 丸にハートの耳（TWICE）
const lovely = { path: ["M50 23A33 33 0 1 1 50 89A33 33 0 1 1 50 23Z", "M32.3 29.4C21.4 27.2 15.0 24.9 12.5 19.5C10.4 15.1 12.4 10.9 16.2 9.1C19.0 7.8 21.6 8.6 23.3 10.1C23.3 7.8 24.4 5.3 27.1 4.0C30.9 2.3 35.4 3.5 37.5 7.8C40.0 13.3 37.7 19.6 32.3 29.4Z", "M67.7 29.4C62.3 19.6 60.0 13.3 62.5 7.8C64.6 3.5 69.1 2.3 72.9 4.0C75.6 5.3 76.7 7.8 76.7 10.1C78.4 8.6 81.0 7.8 83.8 9.1C87.6 10.9 89.6 15.1 87.5 19.5C85.0 24.9 78.6 27.2 67.7 29.4Z"], shine: [["M24 44A33 33 0 0 1 76 44Z", 0.25]], letterY: 0.253, shift: "13cqw" };
// オオカミの顔（&TEAM）
const wolf = { path: "M12 2L34 24L66 24L88 2L92 42Q92 76 50 90Q8 76 8 42Z", shine: [["M12 2L34 24 22 30 10 40Z", 0.3], ["M88 2L66 24 78 30 90 40Z", 0.3]], letterY: 0.253, shift: "13cqw" };
// 香水のびん（RESCENE）
const perfume = { path: "M40 2H60V14H40ZM44 14H56V22H44ZM16 30Q16 22 26 22H74Q84 22 84 30V80Q84 90 74 90H26Q16 90 16 80Z", shine: [["M22 30Q22 27 27 27H36L26 84Q22 84 22 80Z", 0.35]], letterY: 0.253, shift: "13cqw" };
const heart = { path: "M50 90C18 66 3 48 3 28 3 13 14 3 27 3c10 0 18 5 23 14C55 8 63 3 73 3c13 0 24 10 24 25 0 20-15 38-47 62z", shine: [], letterY: 0.13, shift: "-2px" };
// カットした宝石。shine は面の光り方 [形, 明るさ]
const gem = {
  path: "M24 4H76L97 32 50 90 3 32z",
  shine: [["M24 4H76L68 20H32z", 0.38], ["M24 4L32 20 20 32H3z", 0.2], ["M76 4L97 32H80L68 20z", 0.06], ["M3 32H20L50 90z", 0.1], ["M97 32H80L50 90z", -0.16]],
  letterY: 0.11, shift: "-2px",
};
// 光の粒（四つ角の星）。真ん中は文字が入るようにふっくらさせる
const spark = {
  path: "M50 0C57 17 72 33 100 46 72 59 57 75 50 92 43 75 28 59 0 46 28 33 43 17 50 0z",
  shine: [["M50 0C43 17 28 33 0 46L50 46z", 0.35], ["M100 46C72 59 57 75 50 92L50 46z", -0.14]],
  letterY: 0.125, shift: "0.5px",
};

// 広げた羽（LE SSERAFIM。セラフィムの羽から）
const wing = { path: "M50 26C58 12 78 4 100 0C100 14 95 25 86 31C90 32 95 32 99 31C97 44 90 52 81 55C85 57 89 57 93 57C89 68 81 74 72 75C74 77 78 79 81 79C73 88 61 92 50 92C39 92 27 88 19 79C22 79 26 77 28 75C19 74 11 68 7 57C11 57 15 57 19 55C10 52 3 44 1 31C5 32 10 32 14 31C5 25 0 14 0 0C22 4 42 12 50 26z", shine: [], letterY: 0.19, shift: "2px" };
// ドット絵のハート（ILLIT）
const pixel = { path: "M14 0H38V10H62V0H86V10H100V48H86V62H72V76H58V90H42V76H28V62H14V48H0V10H14z", shine: [["M14 10H28V24H14z", 0.6]], letterY: 0.11, shift: "-3px" };
// 角のあるモンスター（BABYMONSTER）
const monster = { path: "M8 0C18 10 26 13 34 12 44 8 56 8 66 12 74 13 82 10 92 0 98 16 100 34 97 50 92 76 74 92 50 92S8 76 3 50C0 34 2 16 8 0z", shine: [], letterY: 0.18, shift: "2px" };
// 荒く割った石（Stray Kids）
const rock = { path: "M14 8L52 0 92 14 100 50 78 88 36 92 4 66 0 30z", shine: [["M14 8L52 0 50 40 0 30z", 0.16], ["M100 50L78 88 36 92 50 40z", -0.16]], letterY: 0.15, shift: "0" };
// たし算の形（TOMORROW X TOGETHER）
const plus = { path: "M30 5Q30 0 35 0H65Q70 0 70 5V25H95Q100 25 100 30V62Q100 67 95 67H70V87Q70 92 65 92H35Q30 92 30 87V67H5Q0 67 0 62V30Q0 25 5 25H30z", shine: [], letterY: 0.15, shift: "0" };
// しずく（ENHYPEN）
const drop = { path: "M50 0C61 22 88 37 88 59 88 78 71 92 50 92S12 78 12 59C12 37 39 22 50 0z", shine: [["M36 37C26 45 20 56 24 66 26 70 32 69 31 64 29 54 31 46 36 37z", 0.5]], letterY: 0.24, shift: "5px" };
// 前にかたむいた面（RIIZE）
const slant = { path: "M26 6H96Q101 6 99 11L79 81Q77 86 72 86H4Q-1 86 1 81L21 11Q22 6 26 6z", shine: [], letterY: 0.15, shift: "0" };
// 願い星（NCT WISH）
const star = { path: "M50.0 -1.0L68.2 23.9L97.6 33.5L79.5 58.6L79.4 89.5L50.0 80.0L20.6 89.5L20.5 58.6L2.4 33.5L31.8 23.9z", shine: [], letterY: 0.16, shift: "1px" };
// 手で描いた丸（CORTIS）
const blob = { path: "M46 1C72-3 95 14 98 40 101 68 82 91 53 92 24 94 2 76 1 49 0 24 18 5 46 1z", shine: [], letterY: 0.15, shift: "0" };

// ふきだし（izna。「BEEP」から）
const bubble = { path: "M20 2H80Q98 2 98 20V56Q98 74 80 74H54L30 92V74H20Q2 74 2 56V20Q2 2 20 2z", shine: [["M12 21Q12 10 23 10H29V15H24Q17 15 17 22V27H12z", 0.5]], letterY: 0.07, shift: "-7cqw" };
// ギザギザのシール（KiiiKiii）
const sticker = { path: "M50 -3L59.1 6.8L71.7 1.9L75.6 14.6L89.1 15.4L86.9 28.6L98.7 35.1L91 46L98.7 56.9L86.9 63.4L89.1 76.6L75.6 77.4L71.7 90.1L59.1 85.2L50 95L40.9 85.2L28.3 90.1L24.4 77.4L10.9 76.6L13.1 63.4L1.3 56.9L9 46L1.3 35.1L13.1 28.6L10.9 15.4L24.4 14.6L28.3 1.9L40.9 6.8z", shine: [], letterY: 0.15, shift: "0" };
// 切手（ZEROBASEONE。「ROSES」のジャケットから）
const stamp = { path: "M4 2L5.5 2A4.2 4.2 0 0 0 13.9 2L17.1 2A4.2 4.2 0 0 0 25.4 2L28.6 2A4.2 4.2 0 0 0 37 2L40 2A4.2 4.2 0 0 0 48.5 2L51.5 2A4.2 4.2 0 0 0 60 2L63 2A4.2 4.2 0 0 0 71.5 2L74.5 2A4.2 4.2 0 0 0 83 2L86 2A4.2 4.2 0 0 0 94.5 2L96 2L96 3.3A4.2 4.2 0 0 0 96 11.7L96 14.3A4.2 4.2 0 0 0 96 22.7L96 25.3A4.2 4.2 0 0 0 96 33.7L96 36.3A4.2 4.2 0 0 0 96 44.7L96 47.3A4.2 4.2 0 0 0 96 55.7L96 58.3A4.2 4.2 0 0 0 96 66.7L96 69.3A4.2 4.2 0 0 0 96 77.7L96 80.3A4.2 4.2 0 0 0 96 88.7L96 90L94.5 90A4.2 4.2 0 0 0 86 90L83 90A4.2 4.2 0 0 0 74.5 90L71.5 90A4.2 4.2 0 0 0 63 90L60 90A4.2 4.2 0 0 0 51.5 90L48.5 90A4.2 4.2 0 0 0 40 90L37 90A4.2 4.2 0 0 0 28.5 90L25.5 90A4.2 4.2 0 0 0 17 90L14 90A4.2 4.2 0 0 0 5.5 90L4 90L4 88.7A4.2 4.2 0 0 0 4 80.3L4 77.7A4.2 4.2 0 0 0 4 69.3L4 66.7A4.2 4.2 0 0 0 4 58.3L4 55.7A4.2 4.2 0 0 0 4 47.3L4 44.7A4.2 4.2 0 0 0 4 36.3L4 33.7A4.2 4.2 0 0 0 4 25.3L4 22.7A4.2 4.2 0 0 0 4 14.3L4 11.7A4.2 4.2 0 0 0 4 3.3L4 2z", shine: [["M13 11H87V81H13zM16 14V78H84V14z", 0.55]], letterY: 0.155, shift: "0" };
// まるい王冠（ITZY。王冠を丸く可愛く）
const crown = { path: "M12 38L29 52 44 27Q50 19 56 27L71 52 88 38Q96 34 95 44L89 82Q88 90 80 90H20Q12 90 11 82L5 44Q4 34 12 38zM50 5A9 9 0 1 1 50 23A9 9 0 1 1 50 5zM9 24A7 7 0 1 1 9 38A7 7 0 1 1 9 24zM91 24A7 7 0 1 1 91 38A7 7 0 1 1 91 24z", shine: [["M12 76H88L89 82Q88 90 80 90H20Q12 90 11 82z", -0.14], ["M50 10A4 4 0 1 1 50 18A4 4 0 1 1 50 10z", 0.55], ["M30 83A3 3 0 1 1 30 84zM70 83A3 3 0 1 1 70 84z", 0.5]], letterY: 0.335, shift: "22cqw" };   // cqw＝印の幅の1%。印の大きさが変わっても文字の位置がずれない
// 猫の顔（TWS。公式のキャラクターから）
const cat = { path: "M50 24A38 32 0 1 1 50 88A38 32 0 1 1 50 24zM16 40L22 6 44 26zM56 26L78 6 84 40zM2 50L20 54 20 58 1 55zM1 66L20 63 20 67 2 71zM98 50L99 55 80 58 80 54zM99 66L98 71 80 67 80 63z", shine: [["M23 14L37 27 21 34zM77 14L79 34 63 27z", -0.3]], letterY: 0.253, shift: "13cqw" };
// 丸（i-dle。しっくりくるマークがなかったので、簡単な形にした）
const circle = { path: "M50 2A44 44 0 1 1 50 90A44 44 0 1 1 50 2z", shine: [["M14 40Q18 14 46 8Q26 18 22 44z", 0.5]], letterY: 0.135, shift: "0" };
// ダイヤ（TREASURE。公式のダイヤのマークから、形だけ）
const diamond = { path: "M24 4H76L98 32 50 90 2 32z", shine: [["M24 4H50L32 32H2z", 0.35]], letterY: 0.086, shift: "-3.5cqw" };
// クジラ（NMIXX。ペンライト MIXXTICK の中のクジラ）
const whale = { path: "M15.8 60Q15.8 32 49.1 32Q75.4 32 84.2 52L93 38Q97.4 33 98.2 41L95.6 60 100 74Q100.9 83 93.9 79L84.2 70Q73.7 90 47.4 90Q15.8 90 15.8 60zM45.6 27Q41.2 16 33.3 13Q43 10 48.3 19Q50.9 7 62.3 6Q54.4 13 51.8 27z", shine: [["M19.3 68Q35.1 84 63.2 82Q49.1 92 33.3 87Q21.1 82 19.3 68z", 0.35]], letterY: 0.28, shift: "15cqw" };   // 文字が体の真ん中に来るよう、少し右に寄せて細くした
// 手描きの家（BOYNEXTDOOR。1色＋ハイライト）
const home = { path: "M50 4L61 13 73 23 85 34 97 46 83 45 82 67 83 90 60 89 41 90 17 90 18 68 17 46 3 47 16 35 28 24 40 13z", shine: [["M50 4L40 13 28 24 16 35 3 47 17 46 50 46z", 0.35]], letterY: 0.308, shift: "22cqw" };
// とがった紋章（ALPHA DRIVE ONE。ロゴから）
const blade = { path: "M50 -2L59 15 99 4 84 33 101 47 80 61 50 95 20 61 -1 47 16 33 1 4 41 15z", shine: [["M50 -2L59 15 99 4 84 33 50 44z", 0.22], ["M101 47L80 61 50 95V44z", -0.22]], letterY: 0.13, shift: "-1px" };

// 輪っかと蝶結び（Red Velvet。リボンのイメージ）。部品ごとに塗るので path は配列
const bowRing = { path: ["M88.0 40.0A38 38 0 1 1 12.0 40.0A38 38 0 1 1 88.0 40.0ZM82.5 40.0A32.5 32.5 0 1 1 17.5 40.0A32.5 32.5 0 1 1 82.5 40.0Z", "M47 79Q42 86 33 91L36 94.5Q45 89 50.5 81Z M53 79Q58 86 67 91L64 94.5Q55 89 49.5 81Z", "M49.1 68.3A12.5 6.8 -22 1 1 25.9 77.7A12.5 6.8 -22 1 1 49.1 68.3ZM45.8 69.6A9 3.3 -22 1 1 29.2 76.4A9 3.3 -22 1 1 45.8 69.6Z", "M74.1 77.7A12.5 6.8 22 1 1 50.9 68.3A12.5 6.8 22 1 1 74.1 77.7ZM70.8 76.4A9 3.3 22 1 1 54.2 69.6A9 3.3 22 1 1 70.8 76.4Z", "M50 84C44 80 42 77 42 74.5C42 72 44 70.5 46 70.5C48 70.5 49.3 71.7 50 73C50.7 71.7 52 70.5 54 70.5C56 70.5 58 72 58 74.5C58 77 56 80 50 84Z"], shine: [["M14.3 30.4A37 37 0 0 1 37.3 5.2L38.4 8.1A34 34 0 0 0 17.2 31.2Z", 0.55]], letterY: 0.056, shift: "-6cqw" };
// 立方体（NCT DREAM。NCTのペンライトの形）
const cube = { path: "M50 0L89.8 23V69L50 92L10.2 69V23Z", shine: [["M50 0L89.8 23L50 46L10.2 23Z", 0.35], ["M50 46L89.8 23V69L50 92Z", -0.15]], letterY: 0.124, shift: "0" };
const bunny = { path: ["M44.3 24.0 44.7 26.1 45.0 28.1 45.3 30.2 45.4 32.2 45.5 34.1 45.5 36.0 45.5 37.8 45.3 39.6 45.1 41.2 44.8 42.7 44.4 44.1 44.0 45.3 43.4 46.4 42.9 47.4 42.2 48.2 41.5 48.8 40.8 49.2 40.0 49.5 39.2 49.6 38.3 49.5 37.4 49.2 36.5 48.7 35.6 48.1 34.7 47.3 33.8 46.4 32.8 45.3 32.0 44.0 31.1 42.6 30.3 41.1 29.4 39.4 28.7 37.7 28.0 35.9 27.3 34.0 26.7 32.0 26.2 30.0 25.7 28.0 25.3 25.9 25.0 23.9 24.7 21.8 24.6 19.8 24.5 17.9 24.5 16.0 24.5 14.2 24.7 12.4 24.9 10.8 25.2 9.3 25.6 7.9 26.0 6.7 26.6 5.6 27.1 4.6 27.8 3.8 28.5 3.2 29.2 2.8 30.0 2.5 30.8 2.4 31.7 2.5 32.6 2.8 33.5 3.3 34.4 3.9 35.3 4.7 36.2 5.6 37.2 6.7 38.0 8.0 38.9 9.4 39.7 10.9 40.6 12.6 41.3 14.3 42.0 16.1 42.7 18.0 43.3 20.0 43.8 22.0Z", "M74.3 28.0 73.8 30.0 73.3 32.0 72.7 34.0 72.0 35.9 71.3 37.7 70.6 39.4 69.7 41.1 68.9 42.6 68.0 44.0 67.2 45.3 66.2 46.4 65.3 47.3 64.4 48.1 63.5 48.7 62.6 49.2 61.7 49.5 60.8 49.6 60.0 49.5 59.2 49.2 58.5 48.8 57.8 48.2 57.1 47.4 56.6 46.4 56.0 45.3 55.6 44.1 55.2 42.7 54.9 41.2 54.7 39.6 54.5 37.8 54.5 36.0 54.5 34.1 54.6 32.2 54.7 30.2 55.0 28.1 55.3 26.1 55.7 24.0 56.2 22.0 56.7 20.0 57.3 18.0 58.0 16.1 58.7 14.3 59.4 12.6 60.3 10.9 61.1 9.4 62.0 8.0 62.8 6.7 63.8 5.6 64.7 4.7 65.6 3.9 66.5 3.3 67.4 2.8 68.3 2.5 69.2 2.4 70.0 2.5 70.8 2.8 71.5 3.2 72.2 3.8 72.9 4.6 73.4 5.6 74.0 6.7 74.4 7.9 74.8 9.3 75.1 10.8 75.3 12.4 75.5 14.2 75.5 16.0 75.5 17.9 75.4 19.8 75.3 21.8 75.0 23.9 74.7 25.9Z", "M80.0 62.0 79.9 64.4 79.5 66.7 79.0 69.0 78.2 71.2 77.2 73.4 76.0 75.5 74.6 77.5 73.0 79.4 71.2 81.1 69.3 82.7 67.2 84.1 65.0 85.4 62.7 86.5 60.3 87.4 57.8 88.1 55.2 88.6 52.6 88.9 50.0 89.0 47.4 88.9 44.8 88.6 42.2 88.1 39.7 87.4 37.3 86.5 35.0 85.4 32.8 84.1 30.7 82.7 28.8 81.1 27.0 79.4 25.4 77.5 24.0 75.5 22.8 73.4 21.8 71.2 21.0 69.0 20.5 66.7 20.1 64.4 20.0 62.0 20.1 59.6 20.5 57.3 21.0 55.0 21.8 52.8 22.8 50.6 24.0 48.5 25.4 46.5 27.0 44.6 28.8 42.9 30.7 41.3 32.8 39.9 35.0 38.6 37.3 37.5 39.7 36.6 42.2 35.9 44.8 35.4 47.4 35.1 50.0 35.0 52.6 35.1 55.2 35.4 57.8 35.9 60.3 36.6 62.7 37.5 65.0 38.6 67.2 39.9 69.3 41.3 71.2 42.9 73.0 44.6 74.6 46.5 76.0 48.5 77.2 50.6 78.2 52.8 79.0 55.0 79.5 57.3 79.9 59.6Z"], shine: [["M39.8 20.1 40.0 21.2 40.2 22.2 40.3 23.3 40.4 24.3 40.5 25.4 40.5 26.3 40.5 27.3 40.5 28.2 40.4 29.0 40.3 29.8 40.1 30.5 40.0 31.1 39.7 31.7 39.5 32.2 39.2 32.6 38.9 32.9 38.6 33.1 38.2 33.2 37.8 33.3 37.4 33.2 37.0 33.0 36.6 32.8 36.2 32.5 35.7 32.0 35.3 31.5 34.9 30.9 34.5 30.3 34.0 29.5 33.6 28.7 33.3 27.9 32.9 27.0 32.5 26.0 32.2 25.0 31.9 24.0 31.6 23.0 31.4 21.9 31.2 20.8 31.0 19.8 30.9 18.7 30.8 17.7 30.7 16.6 30.7 15.7 30.7 14.7 30.7 13.8 30.8 13.0 30.9 12.2 31.1 11.5 31.2 10.9 31.5 10.3 31.7 9.8 32.0 9.4 32.3 9.1 32.6 8.9 33.0 8.8 33.4 8.7 33.8 8.8 34.2 9.0 34.6 9.2 35.0 9.5 35.5 10.0 35.9 10.5 36.3 11.1 36.7 11.7 37.2 12.5 37.6 13.3 37.9 14.1 38.3 15.0 38.7 16.0 39.0 17.0 39.3 18.0 39.6 19.0Z", -0.2], ["M68.6 21.9 68.4 23.0 68.1 24.0 67.8 25.0 67.5 26.0 67.1 27.0 66.7 27.9 66.4 28.7 66.0 29.5 65.5 30.3 65.1 30.9 64.7 31.5 64.3 32.0 63.8 32.5 63.4 32.8 63.0 33.0 62.6 33.2 62.2 33.3 61.8 33.2 61.4 33.1 61.1 32.9 60.8 32.6 60.5 32.2 60.3 31.7 60.0 31.1 59.9 30.5 59.7 29.8 59.6 29.0 59.5 28.2 59.5 27.3 59.5 26.3 59.5 25.4 59.6 24.3 59.7 23.3 59.8 22.2 60.0 21.2 60.2 20.1 60.4 19.0 60.7 18.0 61.0 17.0 61.3 16.0 61.7 15.0 62.1 14.1 62.4 13.3 62.8 12.5 63.3 11.7 63.7 11.1 64.1 10.5 64.5 10.0 65.0 9.5 65.4 9.2 65.8 9.0 66.2 8.8 66.6 8.7 67.0 8.8 67.4 8.9 67.7 9.1 68.0 9.4 68.3 9.8 68.5 10.3 68.8 10.9 68.9 11.5 69.1 12.2 69.2 13.0 69.3 13.8 69.3 14.7 69.3 15.7 69.3 16.6 69.2 17.7 69.1 18.7 69.0 19.8 68.8 20.8Z", -0.2], ["M26.5 53.4 26.8 52.6 27.2 51.7 27.6 50.8 28.1 50.0 28.5 49.2 29.0 48.4 29.6 47.6 30.1 46.8 30.7 46.1 31.3 45.4 32.0 44.7 32.6 44.0 33.3 43.4 34.0 42.8 34.8 42.2 35.5 41.6 36.3 41.1 37.1 40.6 37.9 40.1 38.8 39.7 39.6 39.3 40.5 38.9 41.4 38.5 42.3 38.2 43.2 37.9 44.1 37.7 45.0 37.5 45.9 37.3 46.9 37.2 47.8 37.1 48.2 41.1 47.4 41.2 46.6 41.3 45.8 41.4 45.0 41.6 44.3 41.8 43.5 42.0 42.8 42.3 42.0 42.6 41.3 42.9 40.6 43.2 39.9 43.6 39.2 44.0 38.5 44.4 37.9 44.9 37.2 45.3 36.6 45.8 36.0 46.4 35.4 46.9 34.9 47.5 34.3 48.0 33.8 48.6 33.3 49.3 32.8 49.9 32.4 50.6 32.0 51.2 31.6 51.9 31.2 52.6 30.9 53.3 30.6 54.1 30.3 54.8Z", 0.55]], letterY: 0.264, shift: "16cqw" };
const sixStar = { path: "M45.4 10.0 46.6 7.8 47.7 6.2 48.9 5.3 50.0 5.0 51.1 5.3 52.3 6.2 53.4 7.8 54.6 10.0 57.4 16.3 58.7 18.6 60.1 20.5 61.8 22.2 63.6 23.5 65.6 24.4 67.9 25.0 70.3 25.3 72.9 25.2 79.8 24.5 82.3 24.4 84.2 24.6 85.5 25.2 86.4 26.0 86.7 27.1 86.5 28.6 85.7 30.4 84.4 32.4 80.3 38.1 79.0 40.3 78.0 42.5 77.4 44.8 77.2 47.0 77.4 49.2 78.0 51.5 79.0 53.7 80.3 55.9 84.4 61.6 85.7 63.6 86.5 65.4 86.7 66.9 86.4 68.0 85.5 68.8 84.2 69.4 82.3 69.6 79.8 69.5 72.9 68.8 70.3 68.7 67.9 69.0 65.6 69.6 63.6 70.5 61.8 71.8 60.1 73.5 58.7 75.4 57.4 77.7 54.6 84.0 53.4 86.2 52.3 87.8 51.1 88.7 50.0 89.0 48.9 88.7 47.7 87.8 46.6 86.2 45.4 84.0 42.6 77.7 41.3 75.4 39.9 73.5 38.2 71.8 36.4 70.5 34.4 69.6 32.1 69.0 29.7 68.7 27.1 68.8 20.2 69.5 17.7 69.6 15.8 69.4 14.5 68.8 13.6 68.0 13.3 66.9 13.5 65.4 14.3 63.6 15.6 61.6 19.7 55.9 21.0 53.7 22.0 51.5 22.6 49.2 22.8 47.0 22.6 44.8 22.0 42.5 21.0 40.3 19.7 38.1 15.6 32.4 14.3 30.4 13.5 28.6 13.3 27.1 13.6 26.0 14.5 25.2 15.8 24.6 17.7 24.4 20.2 24.5 27.1 25.2 29.7 25.3 32.1 25.0 34.4 24.4 36.4 23.5 38.2 22.2 39.9 20.5 41.3 18.6 42.6 16.3Z", shine: [["M28.8 43.3 29.0 42.4 29.2 41.5 29.5 40.6 29.7 39.8 30.1 38.9 30.4 38.1 30.8 37.3 31.2 36.5 31.7 35.7 32.2 35.0 32.7 34.2 33.2 33.5 33.8 32.8 34.4 32.2 35.1 31.5 35.7 30.9 36.4 30.3 37.1 29.8 37.9 29.3 38.6 28.8 39.4 28.3 40.2 27.9 41.0 27.5 41.8 27.1 42.6 26.8 43.5 26.5 44.4 26.3 45.2 26.0 46.1 25.9 47.0 25.7 47.6 30.2 46.9 30.3 46.2 30.4 45.5 30.6 44.9 30.8 44.2 31.0 43.5 31.3 42.9 31.6 42.2 31.9 41.6 32.2 41.0 32.6 40.4 33.0 39.8 33.4 39.3 33.8 38.7 34.3 38.2 34.8 37.7 35.3 37.2 35.8 36.8 36.3 36.3 36.9 35.9 37.5 35.5 38.1 35.2 38.7 34.8 39.3 34.5 40.0 34.2 40.6 34.0 41.3 33.8 42.0 33.6 42.7 33.4 43.3 33.3 44.0Z", 0.55], ["M17.9 30.0 17.1 28.9 16.9 28.2 17.2 27.7 17.9 27.6 19.2 27.7 24.4 28.7 25.7 29.0 26.6 29.2 27.2 29.5 27.3 29.9 27.0 30.2 25.3 31.2 24.8 31.6 24.5 32.0 24.2 32.4 24.0 32.9 24.0 33.5 23.9 35.5 23.8 35.9 23.5 36.0 22.9 35.7 22.2 35.0 21.3 34.0Z", 0.5]], letterY: 0.114, shift: "0" };
// SEVENTEEN：さかさ三角の宝石（上の平らな面に文字）
const trillion = { path: "M10.4 17.8 9.1 15.0 8.4 12.6 8.3 10.6 8.8 8.9 9.9 7.7 11.6 6.7 14.0 6.2 16.9 6.0 83.1 6.0 86.0 6.2 88.4 6.7 90.1 7.7 91.2 8.9 91.7 10.6 91.6 12.6 90.9 15.0 89.6 17.8 56.4 78.2 54.8 80.8 53.2 82.6 51.6 83.8 50.0 84.1 48.4 83.8 46.8 82.7 45.2 80.8 43.6 78.2Z", shine: [["M7.2 8.0 92.8 8.0 76.7 17.8 23.3 17.8Z", 0.45], ["M7.2 8.0 23.3 17.8 50.0 66.5 50.0 83.3Z", 0.15], ["M92.8 8.0 50.0 83.3 50.0 66.5 76.7 17.8Z", -0.2], ["M23.3 17.8 76.7 17.8 50.0 66.5Z", -0.04]], letterY: 0.035, shift: "-8.5cqw" };
// ATEEZ：宝の地図の方位の星
const compass = { path: "M48.9 2.1 49.4 0.9 50.0 0.5 50.6 0.9 51.1 2.1 58.1 21.7 58.7 23.1 59.3 24.1 59.9 24.7 60.6 24.9 69.8 25.7 70.4 25.8 70.9 26.1 71.2 26.6 71.3 27.2 72.1 36.4 72.3 37.1 72.9 37.7 73.9 38.3 75.3 38.9 94.9 45.9 96.1 46.4 96.5 47.0 96.1 47.6 94.9 48.1 75.3 55.1 73.9 55.7 72.9 56.3 72.3 56.9 72.1 57.6 71.3 66.8 71.2 67.4 70.9 67.9 70.4 68.2 69.8 68.3 60.6 69.1 59.9 69.3 59.3 69.9 58.7 70.9 58.1 72.3 51.1 91.9 50.6 93.1 50.0 93.5 49.4 93.1 48.9 91.9 41.9 72.3 41.3 70.9 40.7 69.9 40.1 69.3 39.4 69.1 30.2 68.3 29.6 68.2 29.1 67.9 28.8 67.4 28.7 66.8 27.9 57.6 27.7 56.9 27.1 56.3 26.1 55.7 24.7 55.1 5.1 48.1 3.9 47.6 3.5 47.0 3.9 46.4 5.1 45.9 24.7 38.9 26.1 38.3 27.1 37.7 27.7 37.1 27.9 36.4 28.7 27.2 28.8 26.6 29.1 26.1 29.6 25.8 30.2 25.7 39.4 24.9 40.1 24.7 40.7 24.1 41.3 23.1 41.9 21.7Z", shine: [["M29.7 41.6 29.9 40.8 30.2 40.0 30.5 39.2 30.8 38.5 31.2 37.7 31.5 37.0 31.9 36.3 32.4 35.6 32.8 34.9 33.3 34.3 33.8 33.6 34.3 33.0 34.9 32.4 35.5 31.8 36.1 31.3 36.7 30.7 37.4 30.2 38.0 29.8 38.7 29.3 39.4 28.9 40.1 28.5 40.8 28.1 41.6 27.8 42.3 27.4 43.1 27.2 43.9 26.9 44.7 26.7 45.5 26.5 46.3 26.3 47.1 26.2 47.6 30.2 47.0 30.3 46.3 30.4 45.7 30.6 45.0 30.7 44.4 30.9 43.8 31.2 43.2 31.4 42.6 31.7 42.0 32.0 41.4 32.3 40.8 32.7 40.3 33.0 39.8 33.4 39.2 33.8 38.7 34.3 38.2 34.7 37.8 35.2 37.3 35.7 36.9 36.2 36.5 36.7 36.1 37.2 35.7 37.8 35.4 38.3 35.0 38.9 34.7 39.5 34.5 40.1 34.2 40.7 34.0 41.3 33.8 42.0 33.6 42.6Z", 0.5]], letterY: 0.14, shift: "1.5cqw" };

// 開いた扉（BTS。ファンクラブ ARMY のロゴ）。真ん中のすき間は上と下だけで、文字の後ろには通さない（優の直し）
const doors = { path: "M48.8 0L4 14V78L48.8 92V71H51.2V92L96 78V14L51.2 0V21H48.8Z", shine: [["M48.8 0L4 14V30L48.8 16Z", 0.3], ["M51.2 0L96 14V30L51.2 16Z", 0.14]], letterY: 0.16, shift: "0" };
// 六角形（EXO。ペンライトの形。面で光る）
const hexagon = { path: "M26 4H74L98 46L74 88H26L2 46Z", shine: [["M26 4H74L50 46Z", 0.42], ["M26 4L50 46H2Z", 0.2], ["M98 46L74 88L50 46Z", -0.14], ["M26 88H74L50 46Z", -0.22]], letterY: 0.16, shift: "-2cqw" };
// ハート（BLACKPINK。ペンライトのハートから）
const loveHeart = { path: "M50.0 89.8C17.5 65.2 3.0 47.2 3.0 27.1C3.0 10.3 14.2 0.2 27.6 0.2C37.7 0.2 45.5 5.8 50.0 15.9C54.5 5.8 62.3 0.2 72.4 0.2C85.8 0.2 97.0 10.3 97.0 27.1C97.0 47.2 82.5 65.2 50.0 89.8Z", shine: [["M10 32Q11 6 32 5Q18 14 18 38z", 0.55]], letterY: 0.12, shift: "-4cqw" };
// 肉球（MEOVV。ペンライトのボタンから）
const paw = { path: ["M3 38A11 14 0 1 1 25 38A11 14 0 1 1 3 38Z", "M25 17A12 16 0 1 1 49 17A12 16 0 1 1 25 17Z", "M51 17A12 16 0 1 1 75 17A12 16 0 1 1 51 17Z", "M75 38A11 14 0 1 1 97 38A11 14 0 1 1 75 38Z", "M50 36C64 36 72 47 80 58C90 72 82 90 67 90C60 90 56 87 50 87S40 90 33 90C18 90 10 72 20 58C28 47 36 36 50 36Z"], shine: [["M29 14Q31 6 37 5Q33 10 33 18z", 0.5], ["M55 14Q57 6 63 5Q59 10 59 18z", 0.5]], letterY: 0.34, shift: "19cqw" };
// ななめのスケートボード（KickFlip。ペンライトの中のスケボー）。車輪は濃くする
const board = { path: ["M43.3 4.8L46.5 6.9Q49.7 8.9 47.7 12.1L43.2 19.3Q41.2 22.5 37.9 20.5L34.7 18.5Q31.5 16.5 33.5 13.3L38.0 6.0Q40.0 2.8 43.3 4.8Z", "M18.6 44.3L21.8 46.3Q25.0 48.3 23.0 51.5L18.5 58.8Q16.5 62.1 13.2 60.0L10.0 58.0Q6.8 56.0 8.8 52.7L13.3 45.5Q15.3 42.3 18.6 44.3Z", "M86.8 32.0L90.0 34.0Q93.2 36.0 91.2 39.3L86.7 46.5Q84.7 49.7 81.4 47.7L78.2 45.7Q75.0 43.7 77.0 40.5L81.5 33.2Q83.5 29.9 86.8 32.0Z", "M62.1 71.5L65.3 73.5Q68.5 75.5 66.5 78.7L62.0 86.0Q60.0 89.2 56.7 87.2L53.5 85.1Q50.3 83.1 52.3 79.9L56.8 72.7Q58.8 69.5 62.1 71.5Z", "M77.2 2.5C90.8 11.0 90.9 23.5 83.9 34.7L54.8 81.4C47.7 92.7 36.5 98.1 22.8 89.5C9.1 81.0 9.1 68.5 16.1 57.3L45.2 10.6C52.3 -0.7 63.5 -6.1 77.2 2.5Z"], shine: [["M43.3 4.8L44.0 5.3Q47.2 7.3 45.2 10.6L40.7 17.8Q38.7 21.0 35.5 19.0L34.7 18.5Q31.5 16.5 33.5 13.3L38.0 6.0Q40.0 2.8 43.3 4.8ZM18.6 44.3L19.4 44.8Q22.6 46.9 20.6 50.0L16.1 57.3Q14.1 60.5 10.9 58.4L10.0 58.0Q6.8 56.0 8.8 52.7L13.3 45.5Q15.3 42.3 18.6 44.3ZM89.1 33.6L90.0 34.0Q93.2 36.0 91.2 39.3L86.7 46.5Q84.7 49.7 81.4 47.7L80.6 47.2Q77.4 45.1 79.5 42.0L83.9 34.7Q85.9 31.5 89.1 33.6ZM64.5 73.0L65.3 73.5Q68.5 75.5 66.5 78.7L62.0 86.0Q60.0 89.2 56.7 87.2L56.0 86.7Q52.8 84.7 54.8 81.4L59.3 74.2Q61.3 71.0 64.5 73.0Z", -0.5], ["M46.6 19.2C54.7 6.3 62.4 1.1 70.6 4.0C61.3 8.2 55.4 15.8 49.4 25.5Z", 0.5]], letterY: 0.155, shift: "0" };
// 普通の猫（SAY MY NAME。公式の猫のキャラクターから）
const kitty = { path: ["M9 52L10 6Q11 0 16 3L39 19Q50 16 61 19L84 3Q89 0 90 6L91 52Z", "M4 54A46 38 0 1 1 96 54A46 38 0 1 1 4 54Z"], shine: [["M17 28L18 12L33 23Z", -0.22], ["M83 28L82 12L67 23Z", -0.22], ["M10 54Q12 34 30 26Q19 38 18 58z", 0.45]], letterY: 0.23, shift: "7cqw" };

window.GROUPS = {
  redvelvet: { name: "Red Velvet", team: "girls", tile: ["#FFB7A8", "#4A0A14"], logo: ["logos/redvelvet.svg", 3.6, 1.2], added: "2026-12-16",
    look: {
      color: "#FFB7A8", fonts: "DM+Sans:wght@700&family=Abril+Fatface&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "DM Sans", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Abril Fatface", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: bowRing, letter: 0.3, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#FFF1EC", "#FFD6CC"], row: "#FFF8F5", rowOver: "#FFFFFF", ink: "#4A0A14", surface: "#FFFFFF", accent: "#E8344E", focus: "#E8344E", button: "#4A0A14", onButton: "#FFF1EC",
      tiers: { S: ["#E8344E", "#4A0A14"], A: ["#FF8A7A", "#4A0A14"], B: ["#FFB59F", "#4A0A14"], C: ["#C9B3B0", "#4A0A14"], D: ["#6E2230", "#4A0A14"] },   // 文字は輪の中（背景の上）なので全部こげ茶
    },
  },
  blackpink: { name: "BLACKPINK", team: "girls", tile: ["#141414", "#F598AF"], logo: ["logos/blackpink.svg", 4.461], added: "2026-12-21",
    look: {
      color: "#141414", fonts: "Jost:wght@700&family=Archivo+Black&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Jost", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Archivo Black", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: loveHeart, letter: 0.46, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#141414", "#3A1226"], row: "#1E1A1C", rowOver: "#33282D", ink: "#FFF0F6", surface: "#0E0D0E", accent: "#FF5FA8", focus: "#FF92C4", button: "#FF5FA8", onButton: "#141414",
      tiers: { S: ["#FF5FA8", "#141414"], A: ["#FFA3CC", "#141414"], B: ["#FFFFFF", "#D81F72"], C: ["#8E8A90", "#141414"], D: ["#4A464C", "#fff"] },
    },
  },
  idle: { name: "i-dle", team: "girls", tile: ["#3B1E5C", "#F5EDFF"], logo: ["logos/idle.svg", 2.939], added: "2026-12-16",
    look: {
      color: "#3B1E5C", fonts: "Outfit:wght@700&family=Unbounded:wght@800&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Outfit", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '800 {}px "Unbounded", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: circle, letter: 0.36, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#3B1E5C", "#1E0E33"], row: "#2A1445", rowOver: "#3A1D5E", ink: "#F5EDFF", surface: "#140823", accent: "#C9A2FF", focus: "#C9A2FF", button: "#F5EDFF", onButton: "#3B1E5C",
      tiers: { S: ["#C9A2FF", "#2A0F4F"], A: ["#9B5CF0", "#FFFFFF"], B: ["#F2E9FF", "#2A0F4F"], C: ["#8A7FA3", "#FFFFFF"], D: ["#5A4478", "#FFFFFF"] },
    },
  },
  newjeans: { name: "NewJeans", team: "girls", tile: ["#DCEBFF", "#1D2F8F"], logo: ["logos/newjeans.png", 1.944, 1.45], added: "2026-12-20",
    look: {
      color: "#EAF3FF", fonts: "Outfit:wght@700;900&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Outfit", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '900 {}px "Outfit", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: bunny, letter: 0.36, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#EAF3FF", "#CFE2FF"], row: "#F5F9FF", rowOver: "#E3EEFF", ink: "#1D2F8F", surface: "#FFFFFF", accent: "#2F6BFF", focus: "#2F6BFF", button: "#1D2F8F", onButton: "#FFFFFF",
      tiers: { S: ["#1D2F8F", "#FFFFFF"], A: ["#4F7DF5", "#FFFFFF"], B: ["#9DC0FF", "#1D2F8F"], C: ["#D6E4FA", "#1D2F8F"], D: ["#7C88A8", "#FFFFFF"] },
    },
  },
  izone: { name: "IZ*ONE", team: "girls", tile: ["linear-gradient(135deg, #F7A7C8, #B9A0EC)", "#FFFFFF"], logo: ["logos/izone.png", 2.446], added: "2026-12-20",
    look: {
      color: "#FFF0F7", fonts: "Quicksand:wght@700&family=Fredoka:wght@600&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Quicksand", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '600 {}px "Fredoka", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: sixStar, letter: 0.36, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#FFF0F7", "#EBDFFF"], row: "#FFF8FC", rowOver: "#FBE8F3", ink: "#5A2A6E", surface: "#FFFFFF", accent: "#EE5A9C", focus: "#EE5A9C", button: "#EE5A9C", onButton: "#FFFFFF",
      tiers: { S: ["#EE5A9C", "#FFFFFF"], A: ["#F7A7C8", "#5A2A6E"], B: ["#C9B4F2", "#5A2A6E"], C: ["#E9E0F2", "#5A2A6E"], D: ["#8A6A9E", "#FFFFFF"] },
    },
  },
  itzy: { name: "ITZY", team: "girls", tile: ["#FF2E88", "#FFFFFF"], logo: ["logos/itzy.png", 1.593],
    look: {
      color: "#E0156E", fonts: "Montserrat:wght@700&family=Anton&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Montserrat", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Anton", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: crown, letter: 0.4, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#F2207C", "#C40E5A"], row: "#A60A4B", rowOver: "#C81460", ink: "#FFFFFF", surface: "#7C0637", accent: "#FFE14D", focus: "#FFE14D", button: "#FFFFFF", onButton: "#C40E5A",
      tiers: { S: ["#FFE14D", "#7C0637"], A: ["#FFFFFF", "#C40E5A"], B: ["#FF9EC6", "#5A0328"], C: ["#D6B3C3", "#3A0A20"], D: ["#3A0A20", "#FFFFFF"] },
    },
  },
  aespa: {
    name: "aespa", team: "girls", tile: ["linear-gradient(135deg, #17123A, #6A58D8 60%, #A9E4F0)", "#F3F0FF"], logo: ["logos/aespa.svg", 2.7],
    look: {
      color: "#17123A", fonts: "Chakra+Petch:wght@700&family=Federo&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Chakra Petch", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Federo", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: spark, letter: 0.4, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#17123A", "#5B4AC6", "#1B1546"], row: "#100C2B", rowOver: "#2A2163", ink: "#F3F0FF", surface: "#1A1440", accent: "#A9F0F7", focus: "#A9F0F7", button: "#C9F4F8", onButton: "#17123A",
      tiers: { S: ["#A9F0F7", "#17123A"], A: ["#C3B2FF", "#17123A"], B: ["#E9E9F4", "#17123A"], C: ["#8E8BB8", "#100C2B"], D: ["#4A4578", "#F3F0FF"] },
    },
  },
  ive: {
    name: "IVE", team: "girls", tile: ["linear-gradient(135deg, #A8062C, #E5225A)", "#FFF1E4"], logo: ["logos/ive.svg", 0.741],
    look: {
      color: "#A8062C", fonts: "Playfair+Display:wght@900&family=Zen+Old+Mincho:wght@700;900",
      font: '900 {}px "Playfair Display", "Zen Old Mincho", "Hiragino Mincho ProN", "Apple SD Gothic Neo", serif', jp: '"Zen Old Mincho", "Hiragino Mincho ProN", serif',
      shape: gem, letter: 0.44, max: 0.2, maxSmall: 0.15, lead: 1.06,
      bg: ["#A8062C", "#E5225A", "#8E0530"], row: "#4A0520", rowOver: "#6B0A31", ink: "#FFF1E4", surface: "#2B0312", accent: "#EFC987", focus: "#EFC987", button: "#EFC987", onButton: "#3A0418",
      tiers: { S: ["#FF3D78", "#fff"], A: ["#EFC987", "#3A0418"], B: ["#F7E7DF", "#3A0418"], C: ["#C98BA6", "#2B0312"], D: ["#7C4A63", "#fff"] },
    },
  },
  nmixx: { name: "NMIXX", team: "girls", tile: ["#BFE6FA", "#0B2F5C"], logo: ["logos/nmixx.svg", 2.413], added: "2026-12-16",
    look: {
      color: "#E8F6FF", fonts: "Plus+Jakarta+Sans:wght@800&family=Bungee&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '800 {}px "Plus Jakarta Sans", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Bungee", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: whale, letter: 0.36, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#EAF7FF", "#BFE6FA"], row: "#FFFFFF", rowOver: "#F0FAFF", ink: "#0B2F5C", surface: "#FFFFFF", accent: "#1F8FE0", focus: "#1F8FE0", button: "#0B2F5C", onButton: "#FFFFFF",
      tiers: { S: ["#1F8FE0", "#FFFFFF"], A: ["#7FD3F7", "#0B2F5C"], B: ["#FF8FB8", "#3A0A22"], C: ["#C3D3E2", "#0B2F5C"], D: ["#0B2F5C", "#FFFFFF"] },
    },
  },
  lesserafim: {
    name: "LE SSERAFIM", team: "girls", tile: ["#101114", "#FFFFFF"], logo: ["logos/lesserafim.svg", 3.187],
    look: {
      color: "#E9F0F8", fonts: "Lexend:wght@700&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Lexend", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: wing, letter: 0.4, max: 0.185, maxSmall: 0.14, lead: 1.08,
      bg: ["#F6F9FC", "#AFC6E2"], row: "#D3E0EF", rowOver: "#FFFFFF", ink: "#101114", surface: "#FFFFFF", accent: "#1F3BFF", focus: "#1F3BFF", button: "#101114", onButton: "#FFFFFF",
      tiers: { S: ["#1F3BFF", "#fff"], A: ["#101114", "#fff"], B: ["#7E8EA3", "#fff"], C: ["#A9BACD", "#101114"], D: ["#FFFFFF", "#101114"] },
    },
  },
  illit: {
    name: "ILLIT", team: "girls", tile: ["#FFC4DF", "#8E1457"], logo: ["logos/illit.svg", 3.15],
    look: {
      color: "#FFC4DF", fonts: "Quicksand:wght@700&family=Zen+Maru+Gothic:wght@500;700;900",
      font: '700 {}px "Quicksand", "Zen Maru Gothic", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif',
      shape: pixel, letter: 0.44, max: 0.2, maxSmall: 0.15, lead: 1.08,
      bg: ["#FFC4DF", "#DCCBFF"], row: "#FFF5FA", rowOver: "#FFFFFF", ink: "#7A1450", surface: "#FFFFFF", accent: "#FF5FA8", focus: "#B01468", button: "#7A1450", onButton: "#FFFFFF",
      tiers: { S: ["#FF5FA8", "#fff"], A: ["#FFB0D3", "#7A1450"], B: ["#CDB8FF", "#4A1A70"], C: ["#BFE3F5", "#4A1A70"], D: ["#7A1450", "#fff"] },
    },
  },
  babymonster: {
    name: "BABYMONSTER", team: "girls", tile: ["#E5142B", "#160204"], logo: ["logos/babymonster.svg", 10.48],
    look: {
      color: "#E5142B", fonts: "Outfit:wght@700&family=Saira+Stencil+One&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Outfit", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Saira Stencil One", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: monster, letter: 0.42, max: 0.2, maxSmall: 0.15, lead: 1.06,
      bg: ["#E5142B", "#8A0617"], row: "#1C0205", rowOver: "#4A0610", ink: "#FFFFFF", surface: "#1C0205", accent: "#FFC629", focus: "#FFC629", button: "#FFFFFF", onButton: "#A5091C",
      tiers: { S: ["#FF2A41", "#fff"], A: ["#FFC629", "#1C0205"], B: ["#FFFFFF", "#1C0205"], C: ["#C9868E", "#1C0205"], D: ["#5E2A31", "#fff"] },
    },
  },
  meovv: { name: "MEOVV", team: "girls", tile: ["#F1EFEA", "#141414"], logo: ["logos/meovv.png", 4.545], added: "2026-12-21",
    look: {
      color: "#E4E0D8", fonts: "Jost:wght@600&family=Archivo+Black&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '600 {}px "Jost", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Archivo Black", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: paw, letter: 0.42, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#F1EFEA", "#D3CEC4"], row: "#FFFFFF", rowOver: "#F7F5F1", ink: "#1B1A19", surface: "#FFFFFF", accent: "#C41F34", focus: "#C41F34", button: "#141414", onButton: "#FFFFFF",
      tiers: { S: ["#141414", "#fff"], A: ["#D7263D", "#fff"], B: ["#8C8C92", "#141414"], C: ["#C9C5BC", "#141414"], D: ["#5C5650", "#fff"] },
    },
  },
  saymyname: { name: "SAY MY NAME", team: "girls", tile: ["#C8DAF2", "#5A3F9E"], logo: ["logos/saymyname.png", 5.618], added: "2026-12-21",
    look: {
      color: "#DCCBF7", fonts: "Nunito:wght@800&family=Lilita+One&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '800 {}px "Nunito", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Lilita One", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: kitty, letter: 0.46, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#EFE6FB", "#CFDFF7"], row: "#FFFFFF", rowOver: "#F8F4FE", ink: "#33205F", surface: "#FFFFFF", accent: "#6E4FB3", focus: "#6E4FB3", button: "#6E4FB3", onButton: "#FFFFFF",
      tiers: { S: ["#6E4FB3", "#fff"], A: ["#B79BEB", "#2C1A57"], B: ["#F6A9CC", "#4A1435"], C: ["#F7EE86", "#2C1A57"], D: ["#A7C8EE", "#16325C"] },
    },
  },
  izna: { name: "izna", team: "girls", tile: ["#0F6B5C", "#FFFFFF"], logo: ["logos/izna.svg", 1.433],
    look: {
      color: "#0F6B5C", fonts: "Poppins:wght@600;700&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '600 {}px "Poppins", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '700 {}px "Poppins", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: bubble, letter: 0.42, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#0F6B5C", "#2E9C80"], row: "#07352D", rowOver: "#0F5145", ink: "#FFFFFF", surface: "#07352D", accent: "#FFB8D6", focus: "#FFB8D6", button: "#FFFFFF", onButton: "#0B4A3F",
      tiers: { S: ["#FF4B2B", "#fff"], A: ["#FFB8D6", "#5A0F33"], B: ["#FFF2BF", "#07352D"], C: ["#7CCBB5", "#07352D"], D: ["#2A6A5C", "#fff"] },
    },
  },
  rescene: { name: "RESCENE", team: "girls", tile: ["linear-gradient(135deg, #F7C6D0, #C3D7F4)", "#3A2A40"], logo: ["logos/rescene.png", 0.974], added: "2026-12-18",
    look: {
      color: "#FBE3E8", fonts: "Cormorant+Garamond:wght@700&family=Zen+Maru+Gothic:wght@500;700;900",
      font: '700 {}px "Cormorant Garamond", "Zen Maru Gothic", "Apple SD Gothic Neo", "Hiragino Sans", serif', jp: '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif',
      shape: perfume, letter: 0.38, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#FBE3E8", "#E3ECFA"], row: "#FFFFFF", rowOver: "#FFF4F6", ink: "#3A2A40", surface: "#FFFFFF", accent: "#EE6F8C", focus: "#C9446A", button: "#3A2A40", onButton: "#FFFFFF",
      tiers: { S: ["#EE6F8C", "#FFFFFF"], A: ["#F6B9C6", "#7A2840"], B: ["#B7D0F2", "#23406E"], C: ["#CBC3D8", "#4A3D5C"], D: ["#6B5A7C", "#FFFFFF"] },
    },
  },
  hearts2hearts: {
    name: "Hearts2Hearts", team: "girls", tile: ["#A9DDF7", "#17246B"], logo: ["logos/hearts2hearts.svg", 1.126],
    look: {
      color: "#A9DDF7", fonts: "Zen+Maru+Gothic:wght@500;700;900",
      font: '700 {}px "Fredoka", "Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif', jp: '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif',
      shape: heart, letter: 0.46, max: 0.2, maxSmall: 0.15, lead: 1.06,
      bg: ["#A9DDF7"], row: "#E9F7FE", rowOver: "#fff", ink: "#17246B", surface: "#fff", accent: "#FF4F93", focus: "#C9195F", button: "#17246B", onButton: "#fff",
      tiers: { S: ["#FF4F93", "#fff"], A: ["#FFB3D1", "#17246B"], B: ["#FFE23D", "#17246B"], C: ["#7CC8F2", "#17246B"], D: ["#17246B", "#fff"] },
    },
  },
  twice: { name: "TWICE", team: "girls", tile: ["linear-gradient(135deg, #FF5FA2, #FCC89B)", "#FFFFFF"], logo: ["logos/twice.png", 0.898], added: "2026-12-18",
    look: {
      color: "#FFE9EF", fonts: "Fredoka:wght@600;700&family=Zen+Maru+Gothic:wght@500;700;900",
      font: '700 {}px "Fredoka", "Zen Maru Gothic", "Apple SD Gothic Neo", "Hiragino Maru Gothic ProN", sans-serif', jp: '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif',
      shape: lovely, letter: 0.34, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#FFE3EC", "#FFF1E4"], row: "#FFFFFF", rowOver: "#FFF0F5", ink: "#5A1F3A", surface: "#FFFFFF", accent: "#FF5FA2", focus: "#D8306F", button: "#FF5FA2", onButton: "#FFFFFF",
      tiers: { S: ["#FF5FA2", "#FFFFFF"], A: ["#FCC89B", "#7A2E4A"], B: ["#FFD6E6", "#B0306A"], C: ["#CDBBC5", "#4A2A3A"], D: ["#5A2A44", "#FFFFFF"] },
    },
  },
  exo: { name: "EXO", team: "boys", tile: ["#15181E", "#E3E8EE"], logo: ["logos/exo.png", 1.132], added: "2026-12-21",
    look: {
      color: "#15181E", fonts: "Exo+2:wght@700;900&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Exo 2", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '900 {}px "Exo 2", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: hexagon, letter: 0.46, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#15181E", "#2B323D"], row: "#1D222A", rowOver: "#2A313C", ink: "#EEF2F6", surface: "#0F1216", accent: "#63D2D6", focus: "#8FE4E7", button: "#E3E8EE", onButton: "#15181E",
      tiers: { S: ["#E3E8EE", "#15181E"], A: ["#63D2D6", "#0B2A2C"], B: ["#8D9BB0", "#10151C"], C: ["#5B6574", "#fff"], D: ["#363D48", "#fff"] },
    },
  },
  bts: { name: "BTS", team: "boys", tile: ["#2A1650", "#FFFFFF"], logo: ["logos/bts.svg", 0.471, 1.15], added: "2026-12-21",
    look: {
      color: "#2A1650", fonts: "Montserrat:wght@700&family=Archivo+Black&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Montserrat", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Archivo Black", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: doors, letter: 0.46, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#1B1033", "#3A1E70"], row: "#24153F", rowOver: "#342058", ink: "#F6F0FF", surface: "#180D2C", accent: "#B794F6", focus: "#D3BCFF", button: "#7B3FE4", onButton: "#FFFFFF",
      tiers: { S: ["#7B3FE4", "#fff"], A: ["#B794F6", "#1B1033"], B: ["#F2C14E", "#1B1033"], C: ["#D9D3E6", "#1B1033"], D: ["#6A6280", "#fff"] },
    },
  },
  seventeen: { name: "SEVENTEEN", team: "boys", tile: ["linear-gradient(135deg, #F7CAC9, #92A8D1)", "#2E3B5C"], logo: ["logos/seventeen.png", 6.194], added: "2026-12-16",
    look: {
      color: "#FBEFF1", fonts: "Oswald:wght@500;700&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '500 {}px "Oswald", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '700 {}px "Oswald", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: trillion, letter: 0.34, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#FBEFF1", "#E6ECF7"], row: "#FFFFFF", rowOver: "#F6EEF2", ink: "#2E3B5C", surface: "#FFFFFF", accent: "#E98FA0", focus: "#5B6B8C", button: "#2E3B5C", onButton: "#FFFFFF",
      tiers: { S: ["#E98FA0", "#FFFFFF"], A: ["#F7CAC9", "#2E3B5C"], B: ["#C5D3EC", "#2E3B5C"], C: ["#92A8D1", "#FFFFFF"], D: ["#5B6B8C", "#FFFFFF"] },
    },
  },
  nctdream: { name: "NCT DREAM", team: "boys", tile: ["#1F7A3D", "#E4F06A"], logo: ["logos/nctdream.png", 1.673], added: "2026-12-16",
    look: {
      color: "#1F7A3D", fonts: "Space+Grotesk:wght@700&family=Archivo+Black&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Space Grotesk", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Archivo Black", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: cube, letter: 0.36, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#173D24", "#0D2616"], row: "#1F4A2D", rowOver: "#285A38", ink: "#E4F06A", surface: "#0B1F12", accent: "#C6F432", focus: "#C6F432", button: "#C6F432", onButton: "#173D24",
      tiers: { S: ["#C6F432", "#173D24"], A: ["#7BE0A0", "#173D24"], B: ["#F2F7D0", "#173D24"], C: ["#8FA596", "#173D24"], D: ["#4A7A57", "#E4F06A"] },
    },
  },
  nct127: { name: "NCT 127", team: "boys", tile: ["#161616", "#E9D8B4"], logo: ["logos/nct127.png", 1.203], added: "2026-12-18",
    look: {
      color: "#1C1C1C", fonts: "Inter:wght@700&family=Archivo+Black&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Inter", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Archivo Black", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: cube, letter: 0.36, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#1C1C1C", "#0E0E0E"], row: "#262626", rowOver: "#303030", ink: "#F2E6CC", surface: "#0A0A0A", accent: "#6FE03C", focus: "#6FE03C", button: "#6FE03C", onButton: "#161616",
      tiers: { S: ["#6FE03C", "#111111"], A: ["#A9F07A", "#111111"], B: ["#D7F5C0", "#111111"], C: ["#5C7A55", "#F2E6CC"], D: ["#2F4A2B", "#F2E6CC"] },
    },
  },
  andteam: { name: "&TEAM", team: "boys", tile: ["#161B2E", "#FFFFFF"], logo: ["logos/andteam.png", 4.6], added: "2026-12-20",
    look: {
      color: "#161B2E", fonts: "Barlow+Condensed:wght@700&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Barlow Condensed", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: wolf, letter: 0.4, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#1A2036", "#0B0F1C"], row: "#1F2539", rowOver: "#283049", ink: "#E4E8F0", surface: "#0E1222", accent: "#F2C14E", focus: "#F2C14E", button: "#F2C14E", onButton: "#161B2E",
      tiers: { S: ["#F2C14E", "#1E2433"], A: ["#E4E8F0", "#1E2433"], B: ["#7D9BE0", "#0E1530"], C: ["#5B6788", "#FFFFFF"], D: ["#3A4360", "#E4E8F0"] },
    },
  },
  straykids: {
    name: "Stray Kids", team: "boys", tile: ["#17080A", "#FF3140"], logo: ["logos/straykids.svg", 1.944],
    look: {
      color: "#141416", fonts: "Saira:wght@700&family=Permanent+Marker&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Saira", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Permanent Marker", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: rock, letter: 0.44, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#141416", "#4A4C54", "#141416"], row: "#0A0A0B", rowOver: "#2A2B30", ink: "#F5F5F7", surface: "#141416", accent: "#FF3140", focus: "#FF6B76", button: "#FF3140", onButton: "#140204",
      tiers: { S: ["#FF3140", "#fff"], A: ["#F0F0F3", "#141416"], B: ["#AEB0B8", "#141416"], C: ["#72757F", "#fff"], D: ["#3B3D45", "#fff"] },
    },
  },
  ateez: { name: "ATEEZ", team: "boys", tile: ["#141414", "#FF5A1F"], logo: ["logos/ateez.png", 6.76], added: "2026-12-20",
    look: {
      color: "#141414", fonts: "Kanit:ital,wght@0,500;1,800&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '500 {}px "Kanit", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: 'italic 800 {}px "Kanit", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: compass, letter: 0.34, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#141414", "#2A211B"], row: "#1F1B18", rowOver: "#2B2520", ink: "#F4E9D8", surface: "#0E0E0E", accent: "#FF5A1F", focus: "#FF8A57", button: "#FF5A1F", onButton: "#141414",
      tiers: { S: ["#FF5A1F", "#FFFFFF"], A: ["#FF9A3C", "#141414"], B: ["#F2D3A2", "#141414"], C: ["#6B5A48", "#F4E9D8"], D: ["#3A322B", "#F4E9D8"] },
    },
  },
  txt: {
    name: "TOMORROW X TOGETHER", team: "boys", tile: ["#2F8FE8", "#FFFFFF"], logo: ["logos/txt.png", 11.545],
    look: {
      color: "#8CCBFF", fonts: "Rubik:wght@600&family=Zen+Maru+Gothic:wght@500;700;900",
      font: '600 {}px "Rubik", "Zen Maru Gothic", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif',
      shape: plus, letter: 0.42, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#8CCBFF", "#D6EEFF", "#FFEFA6"], row: "#FFFFFF", rowOver: "#E8F5FF", ink: "#0C2E66", surface: "#FFFFFF", accent: "#2F8FE8", focus: "#1567B8", button: "#0C2E66", onButton: "#FFFFFF",
      tiers: { S: ["#FFD43A", "#0C2E66"], A: ["#4FA8F5", "#0C2E66"], B: ["#8BE3AF", "#0C2E66"], C: ["#CFE0F1", "#0C2E66"], D: ["#0C2E66", "#fff"] },
    },
  },
  treasure: { name: "TREASURE", team: "boys", tile: ["#0E1F5B", "#FFFFFF"], logo: ["logos/treasure.png?v=2", 1.331, 1.35], added: "2026-12-16",
    look: {
      color: "#0E1F5B", fonts: "Sora:wght@700&family=Russo+One&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Sora", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Russo One", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: diamond, letter: 0.36, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#16307E", "#0A1640"], row: "#0F2263", rowOver: "#18307D", ink: "#FFFFFF", surface: "#08112F", accent: "#6FD0FF", focus: "#6FD0FF", button: "#FFFFFF", onButton: "#0E1F5B",
      tiers: { S: ["#6FD0FF", "#06204A"], A: ["#FFD24A", "#0E1F5B"], B: ["#FFFFFF", "#0E1F5B"], C: ["#9AA6C4", "#0E1F5B"], D: ["#3F4E80", "#FFFFFF"] },
    },
  },
  enhypen: {
    name: "ENHYPEN", team: "boys", tile: ["#232B3D", "#E6C98F"], logo: ["logos/enhypen.svg", 6.637],
    look: {
      color: "#161C2B", fonts: "Oxanium:wght@700&family=Goldman&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Oxanium", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Goldman", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: drop, letter: 0.36, max: 0.195, maxSmall: 0.15, lead: 1.08,
      bg: ["#161C2B", "#46557A", "#161C2B"], row: "#0D111C", rowOver: "#26304A", ink: "#F6EAD2", surface: "#121827", accent: "#E6C98F", focus: "#E6C98F", button: "#E6C98F", onButton: "#161C2B",
      tiers: { S: ["#D8232F", "#fff"], A: ["#E6C98F", "#161C2B"], B: ["#F3EEE2", "#161C2B"], C: ["#8E99B3", "#0D111C"], D: ["#465170", "#fff"] },
    },
  },
  boynextdoor: { name: "BOYNEXTDOOR", team: "boys", tile: ["#FFD84A", "#1C1A14"], logo: ["logos/boynextdoor.svg", 0.933, 1.25], added: "2026-12-18",
    look: {
      color: "#FFD84A", fonts: "Nunito:wght@800&family=Luckiest+Guy&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '800 {}px "Nunito", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Luckiest Guy", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: home, letter: 0.36, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#FFE680", "#FFD23F"], row: "#FFF7DA", rowOver: "#FFF0BC", ink: "#1C1A14", surface: "#FFFFFF", accent: "#FF5A36", focus: "#1C1A14", button: "#1C1A14", onButton: "#FFD84A",
      tiers: { S: ["#FF5A36", "#FFFFFF"], A: ["#FF9F1C", "#1C1A14"], B: ["#7CC55B", "#1C1A14"], C: ["#B9B2A2", "#1C1A14"], D: ["#3A352C", "#FFFFFF"] },
    },
  },
  zerobaseone: { name: "ZEROBASEONE", team: "boys", tile: ["#D6EAF5", "#0E2A44"], logo: ["logos/zerobaseone.svg", 7.749],
    look: {
      color: "#BFE3F7", fonts: "Plus+Jakarta+Sans:wght@700;800&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Plus Jakarta Sans", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '800 {}px "Plus Jakarta Sans", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: stamp, letter: 0.42, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#CFEAF8", "#6FB0EE"], row: "#F4FAFE", rowOver: "#FFFFFF", ink: "#0E2A44", surface: "#FFFFFF", accent: "#1C58D6", focus: "#1C58D6", button: "#0E2A44", onButton: "#FFFFFF",
      tiers: { S: ["#1C58D6", "#fff"], A: ["#6DBEF5", "#0E2A44"], B: ["#FFC4D2", "#0E2A44"], C: ["#B9C9D8", "#0E2A44"], D: ["#0E2A44", "#fff"] },
    },
  },
  riize: {
    name: "RIIZE", team: "boys", tile: ["#FF6B16", "#1A0A02"], logo: ["logos/riize.png", 2.875],
    look: {
      color: "#FF6B16", fonts: "Barlow:ital,wght@1,700;1,800&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: 'italic 700 {}px "Barlow", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: 'italic 800 {}px "Barlow", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: slant, letter: 0.5, max: 0.2, maxSmall: 0.15, lead: 1.08,
      bg: ["#FF6B16", "#FFA54A"], row: "#FFF3E6", rowOver: "#FFFFFF", ink: "#2A1003", surface: "#FFF9F3", accent: "#2A1003", focus: "#2A1003", button: "#2A1003", onButton: "#FFFFFF",
      tiers: { S: ["#FF4A00", "#fff"], A: ["#FFB000", "#2A1003"], B: ["#FFE08A", "#2A1003"], C: ["#B7D5DE", "#2A1003"], D: ["#2A1003", "#fff"] },
    },
  },
  tws: { name: "TWS", team: "boys", tile: ["#EAF6FF", "#0A46E0"], logo: ["logos/tws.svg", 3.12],
    look: {
      color: "#CDE8FF", fonts: "Manrope:wght@800&family=Lilita+One&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '800 {}px "Manrope", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Lilita One", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: cat, letter: 0.4, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#E4F3FF", "#B9DDFF"], row: "#FFFFFF", rowOver: "#F1F8FF", ink: "#0A2E8A", surface: "#FFFFFF", accent: "#0A46E0", focus: "#0A46E0", button: "#0A46E0", onButton: "#FFFFFF",
      tiers: { S: ["#0A46E0", "#FFFFFF"], A: ["#4FB3FF", "#062A6B"], B: ["#FFE36B", "#0A2E8A"], C: ["#D3E4F2", "#0A2E8A"], D: ["#7F92B0", "#FFFFFF"] },
    },
  },
  nctwish: {
    name: "NCT WISH", team: "boys", tile: ["#BFF03A", "#123A12"], logo: ["logos/nctwish.png", 1.371],
    look: {
      color: "#BFF03A", fonts: "Nunito:wght@800&family=Righteous&family=Zen+Maru+Gothic:wght@500;700;900",
      font: '800 {}px "Nunito", "Zen Maru Gothic", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Righteous", "Zen Maru Gothic", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif',
      shape: star, letter: 0.38, max: 0.2, maxSmall: 0.15, lead: 1.06,
      bg: ["#BFF03A", "#8BE38A"], row: "#F8FFE8", rowOver: "#FFFFFF", ink: "#123A12", surface: "#FFFFFF", accent: "#1E9E3C", focus: "#15752B", button: "#123A12", onButton: "#FFFFFF",
      tiers: { S: ["#1FB24A", "#fff"], A: ["#FFE03D", "#123A12"], B: ["#FFB8D4", "#123A12"], C: ["#A9DDF0", "#123A12"], D: ["#123A12", "#fff"] },
    },
  },
  kickflip: { name: "KickFlip", team: "boys", tile: ["#1E63D6", "#FFFFFF"], logo: ["logos/kickflip.png", 1.32], added: "2026-12-21",
    look: {
      color: "#BFDCF7", fonts: "Rubik:wght@600&family=Archivo+Black&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '600 {}px "Rubik", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '400 {}px "Archivo Black", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: board, letter: 0.42, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#DCEBFA", "#A9CFF5"], row: "#FFFFFF", rowOver: "#EFF6FD", ink: "#0C2248", surface: "#FFFFFF", accent: "#1E63D6", focus: "#1E63D6", button: "#1E63D6", onButton: "#FFFFFF",
      tiers: { S: ["#1E63D6", "#fff"], A: ["#6FB0F2", "#0C2248"], B: ["#F6DE4B", "#0C2248"], C: ["#DDE6F0", "#0C2248"], D: ["#7E8FA6", "#0C2248"] },
    },
  },
  cortis: {
    name: "CORTIS", team: "boys", tile: ["#D9DEE3", "#15171A"], logo: ["logos/cortis.svg", 4.785],
    look: {
      color: "#D9DEE3", fonts: "Inter:wght@700&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Inter", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: blob, letter: 0.42, max: 0.19, maxSmall: 0.145, lead: 1.06,
      bg: ["#D9DEE3"], row: "#F7F8F9", rowOver: "#FFFFFF", ink: "#15171A", surface: "#FFFFFF", accent: "#2E6BFF", focus: "#1E50D0", button: "#15171A", onButton: "#FFFFFF",
      tiers: { S: ["#FF3B2F", "#fff"], A: ["#2E6BFF", "#fff"], B: ["#FFD400", "#15171A"], C: ["#A3ABB4", "#15171A"], D: ["#15171A", "#fff"] },
    },
  },
  kiiikiii: { name: "KiiiKiii", team: "girls", tile: ["#E4F26B", "#1E2A10"], logo: ["logos/kiiikiii.png", 2.964],
    look: {
      color: "#E4F26B", fonts: "Figtree:wght@700&family=DynaPuff:wght@700&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Figtree", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '700 {}px "DynaPuff", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: sticker, letter: 0.42, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#E4F26B"], row: "#FBFFE0", rowOver: "#FFFFFF", ink: "#1E2A10", surface: "#FFFFFF", accent: "#2F5FC4", focus: "#2F5FC4", button: "#1E2A10", onButton: "#FFFFFF",
      tiers: { S: ["#FF3F78", "#fff"], A: ["#2F5FC4", "#fff"], B: ["#8FDCC8", "#1E2A10"], C: ["#D3D7C0", "#1E2A10"], D: ["#1E2A10", "#fff"] },
    },
  },
  alphadriveone: { name: "ALPHA DRIVE ONE", team: "boys", tile: ["#7A1020", "#FFF1E4"], logo: ["logos/alphadriveone.svg?v=2", 2.902],
    look: {
      color: "#4A0912", fonts: "Archivo:wght@700&family=Orbitron:wght@800&family=Zen+Kaku+Gothic+New:wght@500;700;900",
      font: '700 {}px "Archivo", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', display: '800 {}px "Orbitron", "Zen Kaku Gothic New", "Apple SD Gothic Neo", "Hiragino Sans", sans-serif', jp: '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif',
      shape: blade, letter: 0.38, max: 0.19, maxSmall: 0.145, lead: 1.08,
      bg: ["#7A1020", "#2A0509"], row: "#1A0306", rowOver: "#4A0B15", ink: "#FFF1E4", surface: "#1A0306", accent: "#E9D9C6", focus: "#E9D9C6", button: "#FFF1E4", onButton: "#4A0912",
      tiers: { S: ["#E3173A", "#fff"], A: ["#FFF1E4", "#4A0912"], B: ["#B4B8C2", "#1A0306"], C: ["#9A5A66", "#fff"], D: ["#4A2A30", "#FFF1E4"] },
    },
  },
};

// 古いリンクから来た人の表を引き継ぐ（#move= に入っている）。こちらで作った表があれば、そのまま残す
if (location.hash.startsWith("#move=")) {
  try {
    for (const [k, v] of Object.entries(JSON.parse(decodeURIComponent(location.hash.slice(6)))))
      if (k.startsWith("tier:") && Object.hasOwn(GROUPS, k.slice(5)) && typeof v === "string" && !localStorage.getItem(k)) localStorage.setItem(k, v);
  } catch { /* 読めなければ引き継がずに開く */ }
  history.replaceState(null, "", location.pathname + location.search);
}

// リンクの ?g= があればその表、なければホーム
const root = document.documentElement, g = new URLSearchParams(location.search).get("g");
// 世代（ホームの絞り込み用）。分け方はファンの間でも意見が分かれるので、ここで決める
const GEN = {
  3: ["exo", "bts", "twice", "blackpink", "redvelvet", "seventeen", "nctdream", "nct127"],
  4: ["newjeans", "straykids", "andteam", "ateez", "idle", "izone", "itzy", "txt", "treasure", "aespa", "enhypen", "ive", "nmixx", "lesserafim"],
  5: ["meovv", "saymyname", "kickflip", "boynextdoor", "rescene", "zerobaseone", "riize", "tws", "illit", "babymonster", "nctwish", "izna", "kiiikiii", "hearts2hearts", "cortis", "alphadriveone"],
};
for (const [n, ids] of Object.entries(GEN)) for (const id of ids) GROUPS[id].gen = Number(n);
// soon: true のグループは「準備中」として出す（表はできていて、公開のときに soon を消すだけ）
for (const t of Object.values(GROUPS)) if (t.soon) { t.ready = t.look; delete t.look; }
const look = Object.hasOwn(GROUPS, g ?? "") && GROUPS[g].look;
root.dataset.view = look ? "table" : "home";
const fonts = look ? look.fonts : "Zen+Maru+Gothic:wght@500;700;900";
const more = LANG_FONT && `&family=${LANG_FONT.replaceAll(" ", "+")}:wght@500;700;900`;   // 選んだ言語の文字（lang.js）
document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${fonts}${more}&display=swap">`);
// 文字の設定が届く前にカードを描くと、別の文字で描かれてしまうので、届いたかどうかを app.js に知らせる
window.fontsReady = new Promise((done) => { document.head.lastElementChild.onload = document.head.lastElementChild.onerror = done; });
if (LANG_FONT) root.style.setProperty("--say", `"${LANG_FONT}"`);
if (!look) return;
root.dataset.group = g;
const set = (name, value) => root.style.setProperty(`--${name}`, value), kebab = (k) => k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
for (const k of ["row", "rowOver", "ink", "surface", "accent", "focus", "button", "onButton", "jp"]) set(kebab(k), look[k]);
set("bg", look.bg.length > 1 ? `linear-gradient(135deg, ${look.bg.join(", ")})` : look.bg[0]);
set("shift", look.shape.shift);
set("mark", look.letter / 0.45);
set("latin", (look.display ?? look.font).replace("{}", 19).replace("px ", "px/1 "));
document.querySelector("meta[name=theme-color]").content = look.color;
})();
