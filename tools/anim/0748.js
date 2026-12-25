const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 748, Shortest Completing Word. Letters are counted, capitals treated as small, and each word must reach every count. Viewers play, pause, step or scrub, switch language, change speed and try random plates. It reads like a letter count visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1s3 PSt", ["step", "steps", "stripe", "stepple"]] },
    tie: { name: ["Dài bằng nhau", "Equal lengths"], input: ["AaBb", ["ab", "aabb", "bbaa", "aabbc"]] },
    one: { name: ["Một chữ s", "A single s"], input: ["1s3 456", ["looks", "pest", "stew", "show"]] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), abc = "abcde", need = Array.from({ length: 2 + f(3) }, () => abc[f(5)]), mix = (a) => a.sort(() => Math.random() - .5);
    const plate = mix([...need.map((c) => f(2) ? c.toUpperCase() : c), String(f(10)), String(f(10))]).join(""), full = () => mix([...need, ...Array.from({ length: f(3) }, () => abc[f(5)])]).join("");
    return [plate, mix([full(), full(), ...Array.from({ length: 2 + f(2) }, () => Array.from({ length: 2 + f(4) }, () => abc[f(5)]).join(""))])];
  },
  code: [
    "need = Counter(c.lower() for c in plate if c.isalpha())",
    "ans = None",
    "for w in words:",
    "    if ans is not None and len(w) >= len(ans): continue",
    "    have = Counter(w)",
    "    if all(have[c] >= need[c] for c in need): ans = w",
    "return ans",
  ],

  record([plate, words]) {
    const small = [...plate.toLowerCase()].filter((c) => c >= "a" && c <= "z"), count = (s) => { const m = {}; for (const c of s) m[c] = (m[c] ?? 0) + 1; return m; }, need = count(small), keys = Object.keys(need).sort(), steps = [], state = {};
    // Reference answer: cross letters out of each word, then take the shortest.
    const fits = (w) => { const left = [...w]; return small.every((c) => { const k = left.indexOf(c); if (k < 0) return false; left.splice(k, 1); return true; }); }, good = words.filter(fits), len = Math.min(...good.map((w) => w.length)), plain = good.find((w) => w.length === len);
    let ans = -1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ans, state: { ...state }, ...extra }), list = keys.map((c) => `${need[c]} ${c}`).join(", ") || "–";

    push(0, ["Từ ngắn nhất chứa đủ chữ trên biển số", "The shortest word with all the plate's letters"], ["Bỏ qua <b>chữ số và khoảng trắng</b>, không phân biệt hoa thường. Chữ nào lặp lại thì từ cũng phải có <b>đủ số lần</b>. Bằng độ dài thì lấy từ <b>đứng trước</b>.", "Ignore <b>digits and spaces</b>, and treat capitals as small. A repeated letter must appear <b>as many times</b>. For equal lengths take the <b>earlier</b> word."]);
    push(0, [`Ở đây là “${plain}”`, `Here it is “${plain}”`], [`Cần có: <b>${list}</b>.`, `Needed: <b>${list}</b>.`], { ans: words.indexOf(plain) });
    push(1, ["Chỉ kiểm tra có mặt?", "Only check that letters are present?"], ["Chưa đủ: biển số có hai chữ s thì từ phải có <b>ít nhất hai</b> chữ s.", "Not enough: with two s on the plate, the word needs <b>at least two</b>."]);
    push(1, ["So hai bảng đếm", "Compare two tables of counts"], ["Đếm chữ của biển số <b>một lần</b>. Với mỗi từ, đếm rồi so từng chữ. Từ <b>không ngắn hơn</b> đáp án đang có thì khỏi đếm.", "Count the plate's letters <b>once</b>. For each word, count and compare. A word that is <b>not shorter</b> than the current answer needs no counting."]);

    push(2, ["Đếm chữ trên biển số", "Count the plate's letters"], [keys.length ? `Cần có: <b>${list}</b>.` : "Không có chữ cái nào: từ nào cũng đủ.", keys.length ? `Needed: <b>${list}</b>.` : "There are no letters: any word will do."], { bars: true, lines: [0, 1] });
    words.forEach((w, i) => {
      if (ans >= 0 && w.length >= words[ans].length) { state[i] = "skip"; push(2, [`“${w}”: bỏ qua`, `“${w}”: skip`], [`Dài ${w.length}, không ngắn hơn “${words[ans]}”.`, `Length ${w.length}, not shorter than “${words[ans]}”.`], { i, bars: true, lines: [2, 3] }); return; }
      const have = count(w), miss = keys.find((c) => (have[c] ?? 0) < need[c]);
      if (miss === undefined) { ans = i; state[i] = "ok"; } else state[i] = "no";
      push(2, miss === undefined ? [`“${w}”: đủ chữ`, `“${w}”: complete`] : [`“${w}”: thiếu`, `“${w}”: not complete`], miss === undefined ? [`Dài ${w.length}. <b>Đáp án tạm thời.</b>`, `Length ${w.length}. <b>The answer so far.</b>`] : [`Chữ <b>${miss}</b>: cần ${need[miss]}, chỉ có ${have[miss] ?? 0}.`, `Letter <b>${miss}</b>: ${need[miss]} needed, only ${have[miss] ?? 0} there.`], { i, have, bars: true, lines: miss === undefined ? [2, 3, 4, 5] : [2, 3, 4] });
    });
    const answer = words[ans];
    if (answer !== plain) throw new Error("recorded run differs from crossing letters out");

    push(3, ["Xong", "Done"], [`Trả về <b>“${answer}”</b>.`, `Return <b>“${answer}”</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Đọc mỗi chữ một lần: thời gian <b>O(tổng độ dài các từ)</b>. Bảng đếm chỉ 26 ô: bộ nhớ <b>O(1)</b>.", "Each letter is read once: <b>O(total word length)</b> time. The counts take 26 cells: <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Chứa đủ chữ” nghĩa là <b>đếm được ≥ cần ở mọi chữ</b>. Bài 383 (Ransom Note) dùng đúng phép so này.", "“Has all the letters” means <b>have ≥ need for every letter</b>. 383 (Ransom Note) uses this very test."]);
    return { plate, words, need, keys, answer, steps };
  },

  draw(st, g, { plate, words, need, keys }) {
    const { W } = g, m = words.length, pl = plate.length, q = Math.min(38, (W - 20) / pl), cols = W < 500 ? 2 : Math.min(m, 4), cw = Math.min(170, (W - 12) / cols), rows = Math.ceil(m / cols), h = 40, y0 = 86;
    [...plate].forEach((c, i) => { const on = /[a-z]/i.test(c); g.box("p" + i, W / 2 + (i - (pl - 1) / 2) * q, 26, q - 4, 34, { t: c.trim(), size: Math.min(20, q * .58), c: on ? "g1" : "line", fill: on ? "tint" : "pane", dim: !on && .5 }); });
    words.forEach((w, i) => { const r = Math.floor(i / cols), here = Math.min(cols, m - r * cols), s = st.state[i], best = st.ans === i, now = st.i === i; g.box("w" + i, W / 2 + (i % cols - (here - 1) / 2) * cw, y0 + r * (h + 8), cw - 8, h, { t: w, size: Math.min(20, (cw - 16) / w.length * 1.7), c: best ? "g2" : now && s === "no" ? "red" : "g0", fill: best || now ? "tint" : "pane", on: now || best && !st.bars, dim: s && !best && !now && .35 }); });
    // Each letter: cells to fill, filled by the word's own letters.
    const y1 = y0 + rows * (h + 8) + 22, kw = Math.min(74, (W - 12) / Math.max(keys.length, 4)), most = Math.max(1, ...keys.map((c) => need[c])), ch = Math.min(26, 110 / most);
    if (st.bars) keys.forEach((c, k) => {
      const x = W / 2 + (k - (keys.length - 1) / 2) * kw, got = st.have?.[c] ?? 0;
      for (let j = 0; j < need[c]; j++) g.box(`c${c}${j}`, x, y1 + (most - 1 - j + .5) * ch, kw * .55, ch - 4, { t: "", c: st.have ? j < got ? "g2" : "red" : "g1", fill: st.have && j < got ? "solid" : "none", dash: !st.have || j >= got, r: 5 });
      g.text("k" + c, x, y1 + most * ch + 15, c, { size: 19, bold: true, c: st.have ? got >= need[c] ? "g2" : "red" : "g1" });
      g.text("n" + c, x, y1 + most * ch + 38, st.have ? `${got} / ${need[c]}` : String(need[c]), { size: 15, c: "soft" });
    });
    g.text("floor", 0, keys.length ? y1 + most * ch + 52 : y1, "");
  },
};
