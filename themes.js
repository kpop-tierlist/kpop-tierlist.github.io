// グループごとの見た目。色は style.css の [data-group] とそろえる。
const heart = { path: "M50 90C18 66 3 48 3 28 3 13 14 3 27 3c10 0 18 5 23 14C55 8 63 3 73 3c13 0 24 10 24 25 0 20-15 38-47 62z", shine: [], letterY: 0.13 };
// カットした宝石。shine は面の光り方 [形, 明るさ]
const gem = {
  path: "M24 4H76L97 32 50 90 3 32z",
  shine: [["M24 4H76L68 20H32z", 0.38], ["M24 4L32 20 20 32H3z", 0.2], ["M76 4L97 32H80L68 20z", 0.06], ["M3 32H20L50 90z", 0.1], ["M97 32H80L50 90z", -0.16]],
  letterY: 0.11,
};
export const THEMES = {
  hearts2hearts: {
    name: "Hearts2Hearts", font: '700 {}px "Fredoka", "Hiragino Maru Gothic ProN", sans-serif', jp: '900 38px "Zen Maru Gothic", sans-serif',
    nameSize: 62, shape: heart, letter: 0.46, max: 0.2, maxSmall: 0.15, lead: 1.06,
    bg: ["#A9DDF7"], row: "#E9F7FE", ink: "#17246B", meta: "#A9DDF7",
    tiers: { S: ["#FF4F93", "#fff"], A: ["#FFB3D1", "#17246B"], B: ["#FFE23D", "#17246B"], C: ["#7CC8F2", "#17246B"], D: ["#17246B", "#fff"] },
  },
  ive: {
    name: "IVE", font: '900 {}px "Playfair Display", "Hiragino Mincho ProN", "Apple SD Gothic Neo", serif', jp: '900 38px "Zen Old Mincho", serif',
    nameSize: 78, shape: gem, letter: 0.44, max: 0.2, maxSmall: 0.15, lead: 1.06,
    bg: ["#A8062C", "#E5225A", "#8E0530"], row: "#4A0520", ink: "#FFF1E4", meta: "#A8062C",
    tiers: { S: ["#FF3D78", "#fff"], A: ["#EFC987", "#3A0418"], B: ["#F7E7DF", "#3A0418"], C: ["#C98BA6", "#2B0312"], D: ["#7C4A63", "#fff"] },
  },
};
