const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 884, Uncommon Words from Two Sentences. Join both sentences and keep the words counted exactly once. Viewers play, pause, step or scrub, switch language, change speed and try random sentences. It reads like a word count visualizer.",
  limit: 100,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["this apple is sweet", "this apple is sour"] },
    twice: { name: ["Lặp trong một câu", "Repeated in one sentence"], input: ["apple apple", "banana"] },
    none: { name: ["Không có từ nào", "None at all"], input: ["a", "a"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), pool = ["red", "cat", "sun", "is", "my", "big", "owl"], make = () => Array.from({ length: 3 + f(3) }, () => pool[f(7)]).join(" "); return [make(), make()]; },
  code: [
    "counts = Counter()",
    "for w in s1.split() + s2.split():",
    "    counts[w] += 1",
    "return [w for w, c in counts.items() if c == 1]",
  ],

  record([s1, s2]) {
    const A = s1.split(" "), B = s2.split(" "), all = [...A, ...B], steps = [], counts = {}, plain = all.filter((w) => all.indexOf(w) === all.lastIndexOf(w)), show = (a) => a.length ? a.map((w) => `“${w}”`).join(", ") : "–";
    let done = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done, counts: { ...counts }, ...extra });

    push(0, ["Từ nào chỉ có ở một câu?", "Which words belong to one sentence only?"], ["Từ cần tìm phải xuất hiện <b>đúng một lần</b> trong một câu, và <b>không có</b> trong câu kia.", "Such a word appears <b>exactly once</b> in one sentence and <b>never</b> in the other."]);
    push(0, plain.length ? [`Ở đây có ${plain.length} từ`, `Here there ${plain.length === 1 ? "is" : "are"} ${plain.length}`] : ["Ở đây không có từ nào", "Here there is none"], [`<b>${show(plain)}</b>`, `<b>${show(plain)}</b>`], { glow: true });
    push(1, ["Xét riêng từng câu?", "Treat each sentence apart?"], ["Phải đếm hai bảng, rồi kiểm tra <b>hai điều kiện</b> cho mỗi câu. Được, nhưng dài dòng.", "Two tables, then <b>two conditions</b> for each sentence. It works, but it is long."]);
    push(1, ["Gộp hai câu lại là xong", "Join the sentences"], ["“Một lần ở câu này, không lần nào ở câu kia” nghĩa là <b>tổng cộng đúng một lần</b>.", "“Once here, never there” simply means <b>exactly once in total</b>."]);

    push(2, ["Bộ đếm còn trống", "The counter is empty"], [`${A.length} từ câu 1 và ${B.length} từ câu 2.`, `${A.length} word${A.length === 1 ? "" : "s"} in the first, ${B.length} in the second.`], { lines: [0] });
    all.forEach((w, i) => { counts[w] = (counts[w] ?? 0) + 1; done = i + 1; push(2, [`“${w}”: ${counts[w]} lần`, `“${w}”: ${counts[w]} so far`], counts[w] === 1 ? ["Gặp lần đầu.", "Seen for the first time."] : counts[w] === 2 ? ["Lần thứ hai: <b>bị loại</b>.", "The second time: <b>out</b>."] : ["Đã bị loại từ trước.", "Already out."], { i, lines: [1, 2] }); });
    const answer = Object.keys(counts).filter((w) => counts[w] === 1);
    if ([...answer].sort().join() !== [...plain].sort().join()) throw new Error("recorded run differs from first and last places");

    push(3, ["Xong", "Done"], [`Trả về <b>[${show(answer).replace("–", "")}]</b>.`, `Return <b>[${show(answer).replace("–", "")}]</b>.`], { glow: true, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Đọc mỗi chữ một lần: thời gian và bộ nhớ đều <b>O(n + m)</b>.", "Each letter is read once: time and memory are both <b>O(n + m)</b>."], { glow: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Viết lại điều kiện rắc rối thành <b>một điều kiện đơn giản hơn</b> trước khi viết mã.", "Rewrite a tangled condition as <b>one simpler condition</b> before coding."], { glow: true });
    return { A, B, all, kinds: [...new Set(all)], answer, plain, steps };
  },

  draw(st, g, { A, B, all, kinds, plain }) {
    const { W } = g, room = Math.min(W - 10, 680), wide = (w) => Math.min(room, w.length * 12 + 18), size = (w, x) => Math.min(17, (x - 10) / w.length * 1.6), tones = ["g0", "g3"];
    let y = 12, at = 0;
    [A, B].forEach((list, k) => {
      g.text("s" + k, W / 2, y, k ? ["câu 2", "sentence 2"] : ["câu 1", "sentence 1"], { size: 14, c: tones[k] });
      y += 30;
      const rows = [[]];
      let x = 0;
      list.forEach((w, i) => { if (x && x + wide(w) > room) { rows.push([]); x = 0; } rows[rows.length - 1].push([at + i, x]); x += wide(w) + 6; });
      rows.forEach((r, q) => { const [li, lx] = r[r.length - 1], len = lx + wide(all[li]); r.forEach(([i, a]) => { const w = all[i], now = st.i === i, win = st.glow && plain.includes(w), out = i < st.done && st.counts[w] > 1; g.box("w" + i, W / 2 - len / 2 + a + wide(w) / 2, y + q * 40, wide(w), 32, { t: w, size: size(w, wide(w)), c: win ? "g2" : now ? "g1" : tones[k], fill: win || now ? "tint" : "pane", on: now || win, dim: (st.glow && !win || out && !now) && .4 }); }); });
      y += rows.length * 40 + 8;
      at += list.length;
    });
    const y2 = y + 10, h = Math.min(30, 270 / kinds.length), lw = Math.min(130, Math.max(...kinds.map((w) => w.length)) * 11 + 14), most = Math.max(...kinds.map((w) => all.filter((v) => v === w).length)), q = Math.min(28, (W - lw - 40) / most), x0 = W / 2 - (lw + most * q + 26) / 2;
    kinds.forEach((w, k) => { const c = st.counts[w] ?? 0; if (!c) return; const now = all[st.i] === w, col = c > 1 ? "red" : "g2"; g.text("k" + w, x0 + lw / 2, y2 + k * h, w, { size: Math.min(17, h * .62, (lw - 6) / w.length * 1.7), bold: now, c: col }); for (let j = 0; j < c; j++) g.box(`q${w}~${j}`, x0 + lw + (j + .5) * q, y2 + k * h, q - 4, h - 7, { t: "", c: col, fill: now ? "solid" : "tint", r: 4 }); });
    g.text("floor", 0, y2 + kinds.length * h - 4, "");
  },
};
