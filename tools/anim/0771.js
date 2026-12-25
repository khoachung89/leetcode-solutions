const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 771, Jewels and Stones. Put the jewel kinds in a set, then each stone is answered with one look. Viewers play, pause, step or scrub, switch language, change speed and try random stones. It reads like a hash set visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aA", "aAAbbbb"] },
    none: { name: ["Khác hoa thường", "Capital and small differ"], input: ["z", "ZZ"] },
    all: { name: ["Đá quý hết", "All are jewels"], input: ["zZ", "zZzZ"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), abc = [..."abcABC"].sort(() => Math.random() - .5), k = 1 + f(3); return [abc.slice(0, k).join(""), Array.from({ length: 5 + f(6) }, () => abc[f(6)]).join("")]; },
  code: [
    "kinds = set(jewels)",
    "count = 0",
    "for c in stones:",
    "    if c in kinds:",
    "        count += 1",
    "return count",
  ],

  record([jewels, stones]) {
    const n = stones.length, k = jewels.length, plain = [...jewels].reduce((t, j) => t + stones.split(j).length - 1, 0), kinds = new Set(jewels), steps = [];
    let count = 0, done = 0;
    const calc = () => [{ c: "g2", t: [`đá quý <strong>${count}</strong>`, `jewels <strong>${count}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done, ...extra });

    push(0, ["Có bao nhiêu viên là đá quý?", "How many stones are jewels?"], [`Các loại quý: <b>${[...jewels].join(", ")}</b>. Mỗi viên đá là một chữ. <b>a</b> và <b>A</b> là hai loại khác nhau.`, `Jewel kinds: <b>${[...jewels].join(", ")}</b>. Each stone is a letter. <b>a</b> and <b>A</b> are different kinds.`]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], [`Trên tổng số ${n} viên.`, `Out of ${n} stone${n === 1 ? "" : "s"}.`], { done: n });
    push(1, ["Mỗi viên dò cả danh sách loại quý?", "Search the jewel list for each stone?"], [`Nhiều nhất ${k} × ${n} = ${k * n} lần so: <b>O(j · s)</b>.`, `Up to ${k} × ${n} = ${k * n} comparison${k * n === 1 ? "" : "s"}: <b>O(j · s)</b>.`]);
    push(1, ["Cho loại quý vào tập hợp", "Put the kinds in a set"], ["Hỏi “có trong tập hợp không?” chỉ tốn <b>một bước</b>, dù có bao nhiêu loại.", "Asking “is it in the set?” takes <b>one step</b>, however many kinds there are."]);

    push(2, ["Tạo tập hợp loại quý", "Build the set of kinds"], [`Có ${k} loại. Bộ đếm bằng 0.`, `It has ${k} kind${k === 1 ? "" : "s"}. The counter is 0.`], { set: true, calc: calc(), lines: [0, 1] });
    if (n > 16) { count = plain; done = n; push(2, [`Xét cả ${n} viên`, `Look at all ${n} stones`], ["Mỗi viên một lần tra.", "One look per stone."], { set: true, calc: calc(), lines: [2, 3, 4] }); }
    else [...stones].forEach((c, i) => { const ok = kinds.has(c); if (ok) count++; done = i + 1; push(2, [`Viên ${i + 1}: ${c}`, `Stone ${i + 1}: ${c}`], ok ? ["Có trong tập hợp: <b>đá quý</b>.", "It is in the set: <b>a jewel</b>."] : ["Không có trong tập hợp.", "It is not in the set."], { i, ok, set: true, calc: calc(), lines: ok ? [2, 3, 4] : [2, 3] }); });
    if (count !== plain) throw new Error("recorded run differs from splitting by each kind");

    push(3, ["Xong", "Done"], [`Trả về <b>${count}</b>.`, `Return <b>${count}</b>.`], { set: true, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Thời gian <b>O(j + s)</b> thay vì O(j · s). Bộ nhớ <b>O(j)</b>.", "<b>O(j + s)</b> time in place of O(j · s). <b>O(j)</b> memory."], { set: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Phải hỏi “có thuộc nhóm này không?” <b>nhiều lần</b>? Bỏ nhóm đó vào <b>tập hợp</b> trước.", "Asking “is it in this group?” <b>many times</b>? Put the group in a <b>set</b> first."], { set: true });
    return { jewels, stones, answer: count, steps };
  },

  draw(st, g, { jewels, stones }) {
    const { W } = g, n = stones.length, k = jewels.length, q = Math.min(52, (W - 30) / k), cols = Math.min(n, W < 500 ? 8 : 16), p = Math.min(60, (W - 12) / Math.max(cols, 5)), s = p - 8, rows = Math.ceil(n / cols), J = (j) => W / 2 + (j - (k - 1) / 2) * q, X = (i) => W / 2 + (i % cols - (Math.min(cols, n - Math.floor(i / cols) * cols) - 1) / 2) * p, y2 = 158, Y = (i) => y2 + Math.floor(i / cols) * p;
    g.text("jl", W / 2, 12, st.set ? ["tập hợp loại quý", "set of jewel kinds"] : ["loại quý", "jewel kinds"], { size: 15, c: "g3" });
    if (st.set) g.box("set", W / 2, 54, k * q + 14, Math.min(q, 46) + 14, { t: "", c: "g3", fill: "none", r: 18, layer: 0 });
    [...jewels].forEach((c, j) => { const hit = st.i !== undefined && stones[st.i] === c; g.box("j" + j, J(j), 54, q - 8, Math.min(q, 46) - 6, { t: c, size: Math.min(22, q * .5), c: hit ? "g2" : "g3", fill: "tint", on: hit }); });
    [...stones].forEach((c, i) => { const now = st.i === i, seen = i < st.done, ok = seen && jewels.includes(c); g.box("s" + i, X(i), Y(i), s, s, { t: c, size: s * .5, r: s / 2, c: ok ? "g2" : now ? "red" : "g0", fill: ok || now ? "tint" : "pane", on: now, dim: seen && !ok && !now && .35 }); if (now && ok) g.line("m", X(i), Y(i) - s / 2 - 6, J(jewels.indexOf(c)), 54 + Math.min(q, 46) / 2 + 10, { arrow: true, c: "g2", w: 3 }); });
    g.text("floor", 0, y2 + (rows - 1) * p + s / 2 + 12, "");
  },
};
