const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1189, Maximum Number of Balloons. Count the five letters, divide by what one balloon needs, and the scarcest decides. Viewers play, pause, step or scrub, switch language, change speed and try random letters. It reads like a letter counting and bottleneck visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["loonbalxballpoon"] },
    one: { name: ["Một từ", "One word"], input: ["nlaebolko"] },
    zero: { name: ["Thiếu l và o", "Short of l and o"], input: ["balon"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 12 + f(10) }, () => "ballooncloonax"[f(14)]).join("")]; },
  code: [
    "have = Counter(text)",
    "need = {b: 1, a: 1, l: 2, o: 2, n: 1}",
    "return min(have[c] // need[c] for c in need)",
  ],

  record([text]) {
    const NEED = [["b", 1], ["a", 1], ["l", 2], ["o", 2], ["n", 1]], steps = [], have = Object.fromEntries(NEED.map(([c]) => [c, [...text].filter((x) => x === c).length]));
    // Reference answer: keep taking the seven letters away until one is missing.
    let plain = 0;
    for (let box = [...text]; ; plain++) { let ok = true; for (const c of "balloon") { const k = box.indexOf(c); if (k < 0) { ok = false; break; } box.splice(k, 1); } if (!ok) break; }
    const push = (part, title, text2, extra = {}) => steps.push({ part, title, text: text2, best: 0, seen: 0, ...extra }), s = (k) => k === 1 ? "" : "s";

    push(0, ["Ghép được mấy chữ “balloon”?", "How many “balloon”s can we make?"], [`Từ các chữ trong <b>${text}</b>. Mỗi chữ dùng một lần.`, `From the letters of <b>${text}</b>. Use each letter once.`]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], ["Mỗi cột là một loại chữ. Khung gom đủ phần cho một từ.", "Each column is one letter. A frame marks one word's share."], { seen: 5, best: plain });
    push(1, ["Lấy từng từ ra cho tới khi thiếu?", "Take words out until one letter is missing?"], ["Đúng, nhưng phải dò chuỗi <b>rất nhiều lần</b>.", "Right, but it searches the string <b>over and over</b>."]);
    push(1, ["Chữ khan hiếm nhất quyết định", "The scarcest letter decides"], ["Một từ cần b, a, n mỗi thứ <b>một</b>, còn l và o <b>hai</b>. Chia số đang có cho số cần, rồi lấy <b>nhỏ nhất</b>.", "One word needs b, a and n <b>once</b>, but l and o <b>twice</b>. Divide what we have by what we need and take <b>the smallest</b>."]);

    push(2, ["Đếm năm loại chữ", "Count the five letters"], [NEED.map(([c]) => `${c} × ${have[c]}`).join(", ") + ". Chữ khác bỏ qua.", NEED.map(([c]) => `${c} × ${have[c]}`).join(", ") + ". Ignore the others."], { lines: [0, 1] });
    let best = Infinity;
    NEED.forEach(([c, k], i) => { const q = Math.floor(have[c] / k), low = q < best; best = Math.min(best, q); push(2, [`Chữ ${c}: ${have[c]} chia ${k} được ${q}`, `Letter ${c}: ${have[c]} over ${k} gives ${q}`], low ? [i ? `Ít hơn trước: tối đa <b>${q}</b> từ.` : `Tạm thời tối đa <b>${q}</b> từ.`, i ? `Fewer than before: at most <b>${q}</b> word${s(q)}.` : `At most <b>${q}</b> word${s(q)} so far.`] : [`Không ít hơn ${best}, giữ nguyên.`, `No fewer than ${best}, so nothing changes.`], { now: i, seen: i + 1, lines: [2] }); });
    if (best !== plain) throw new Error("recorded run differs from taking words out");

    const end = { seen: 5, best };
    push(3, ["Xong", "Done"], [`Trả về <b>${best}</b>.`, `Return <b>${best}</b>.`], { ...end, lines: [2] });
    push(3, ["Chi phí", "Cost"], ["Đọc chuỗi một lần: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass over the string: <b>O(n)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài “làm được mấy bộ”: với mỗi nguyên liệu lấy <b>có // cần</b>, đáp số là <b>min</b>. Bài 2287 giống hệt.", "For “how many sets”, take <b>have // need</b> per ingredient; the answer is <b>the min</b>. 2287 is the same."], end);
    return { have, NEED, answer: best, steps };
  },

  draw(st, g, { have, NEED }) {
    const { W } = g, p = Math.min(96, (W - 10) / 5), X = (i) => W / 2 + (i - 2) * p, top = Math.max(2, ...Object.values(have)), h = Math.min(34, 190 / top), base = 14 + top * h, w = Math.min(46, p - 16);
    NEED.forEach(([c, k], i) => {
      const n = have[c], q = Math.floor(n / k), on = st.now === i, seen = i < st.seen;
      for (let j = 0; j < n; j++) { const full = seen && j < q * k, win = full && Math.floor(j / k) < st.best; g.box(`t${i}_${j}`, X(i), base - (j + .5) * h, w, h - 5, { t: c, size: Math.min(19, h * .56), r: 6, c: win ? "g2" : full ? "g1" : "g0", fill: full ? "tint" : "pane", dim: seen && !full && .5 }); }
      if (seen) for (let j = 0; j < q; j++) g.box(`f${i}_${j}`, X(i), base - (j + .5) * k * h, w + 10, k * h - 1, { t: "", c: j < st.best ? "g2" : "g1", fill: "none", r: 8, layer: 2 });
      g.box("n" + i, X(i), base + 24, Math.min(66, p - 8), 32, { t: `${n} / ${k}`, size: 17, c: on ? "g1" : "soft", fill: "pane", on });
      if (seen) g.text("q" + i, X(i), base + 58, String(q), { size: 21, bold: true, c: st.part !== 2 && q === st.best ? "g2" : "g1" });
    });
    g.line("fl", X(0) - p / 2, base + 2, X(4) + p / 2, base + 2, { c: "line", w: 2 });
    g.text("floor", 0, base + 74, "");
  },
};
