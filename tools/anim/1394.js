const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1394, Find Lucky Integer in an Array. Count every value and keep the largest one that equals its own count. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a frequency count hash map visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 2, 3, 3, 3]] },
    one: { name: ["Một số may mắn", "One lucky number"], input: [[2, 2, 3, 4]] },
    none: { name: ["Không có", "None"], input: [[2, 2, 2, 3, 3]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(5) }, () => 1 + Math.min(f(5), f(5)))]; },
  code: [
    "freq = Counter(arr)",
    "best = -1",
    "for value, times in freq.items():",
    "    if value == times and value > best:",
    "        best = value",
    "return best",
  ],

  record([A]) {
    const n = A.length, steps = [], show = (v) => String(v).replace("-", "−"), U = [...new Set(A)].sort((a, b) => a - b), cnt = U.map((v) => A.filter((x) => x === v).length);
    // Reference answer: sort downwards and measure each run.
    const D = [...A].sort((a, b) => b - a);
    let plain = -1;
    for (let i = 0; i < n && plain < 0;) { let j = i; while (j < n && D[j] === D[i]) j++; if (j - i === D[i]) plain = D[i]; i = j; }
    let best = -1; const done = [];
    const calc = () => [{ c: "g2", t: [`best <strong>${show(best)}</strong>`, `best <strong>${show(best)}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: [...done], best, ...extra });

    push(0, ["Số may mắn", "A lucky number"], ["Số có <b>số lần xuất hiện bằng chính nó</b>. Tìm số may mắn <b>lớn nhất</b>, không có thì trả về −1.", "A number whose <b>count equals its value</b>. Find the <b>largest</b> lucky one, or −1."]);
    push(0, [`Ở đây là ${show(plain)}`, `Here the answer is ${show(plain)}`], plain > 0 ? [`Số ${plain} xuất hiện đúng ${plain} lần.`, `${plain} occurs exactly ${plain} time${plain === 1 ? "" : "s"}.`] : ["Không số nào có số lần bằng chính nó.", "No number occurs as often as its value."], { best: plain });
    push(1, ["Với mỗi số, đếm lại cả mảng?", "Recount the array for each number?"], ["Đúng nhưng <b>O(n²)</b>, và đếm lại những số đã đếm.", "Right but <b>O(n²)</b>, and it recounts what was counted."]);
    push(1, ["Đếm một lần, xét từng giá trị", "Count once, test each value"], ["Xếp thành cột: cột của số v phải <b>cao đúng v ô</b>.", "Stack them in columns: the column of v must be <b>exactly v tall</b>."]);

    push(2, ["Đếm bằng bảng băm", "Count with a hash map"], [U.length + " giá trị khác nhau.", `${U.length} distinct value${U.length === 1 ? "" : "s"}.`], { stack: true, calc: calc(), lines: [0, 1] });
    U.forEach((v, k) => { const ok = v === cnt[k]; if (ok && v > best) best = v; done.push(k); push(2, [`${v} xuất hiện ${cnt[k]} lần`, `${v} occurs ${cnt[k]} time${cnt[k] === 1 ? "" : "s"}`], ok ? [`Bằng nhau: may mắn. best = <b>${best}</b>.`, `They match: lucky. best = <b>${best}</b>.`] : [`${cnt[k]} khác ${v}: bỏ qua.`, `${cnt[k]} is not ${v}: skip.`], { stack: true, k, calc: calc(), lines: ok ? [2, 3, 4] : [2, 3] }); });
    if (best !== plain) throw new Error("recorded run differs from measuring runs");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(best)}</b>.`, `Return <b>${show(best)}</b>.`], { stack: true, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Đếm một lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "One counting pass: <b>O(n)</b> time, <b>O(n)</b> memory."], { stack: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi về số lần xuất hiện thì <b>đếm trước</b>, rồi làm việc trên bảng đếm. Bài 1207 cũng vậy.", "For questions about counts, <b>count first</b>, then work on the table. 1207 does the same."], { stack: true });
    return { A, U, cnt, answer: best, steps };
  },

  draw(st, g, { A, U, cnt }) {
    const { W } = g, n = A.length, m = U.length, p = Math.min(56, (W - 12) / Math.max(n, 5)), s = p - Math.min(8, p * .16), q = Math.min(76, (W - 12) / Math.max(m, 4)), top = Math.max(...cnt, 3), h = Math.min(s + 4, 38, 170 / top), base = 30 + top * h, C = ["g0", "g1", "g3", "g4"], X = (k) => W / 2 + (k - (m - 1) / 2) * q, w = Math.min(s, q - 8), used = {};
    A.forEach((v, i) => { const k = U.indexOf(v), j = used[k] = (used[k] ?? -1) + 1, win = st.best === v, t = String(v), now = st.k === k; if (st.stack) g.box("a" + i, X(k), base - (j + .5) * h, w, h - 4, { t, size: Math.min(20, h * .56, (w - 4) / t.length * 1.7), r: 6, c: win ? "g2" : C[k % 4], fill: "tint", on: now, dim: !now && !win && st.done.includes(k) && .4 }); else g.box("a" + i, W / 2 + (i - (n - 1) / 2) * p, 14 + s / 2, s, s, { t, size: Math.min(23, s * .48, (s - 4) / t.length * 1.7), c: win ? "g2" : C[k % 4], fill: win ? "tint" : "pane", on: win }); });
    if (st.stack) { g.line("f", X(0) - q / 2 + 2, base + 2, X(m - 1) + q / 2 - 2, base + 2, { c: "line", w: 2 }); U.forEach((v, k) => { const known = st.done.includes(k), ok = v === cnt[k]; g.text("n" + k, X(k), base + 20, `${v} : ${cnt[k]}`, { size: 18, bold: true, c: known ? ok ? "g2" : "red" : "soft" }); if (st.k === k && v <= top) g.line("need", X(k) - q / 2 + 4, base - v * h, X(k) + q / 2 - 4, base - v * h, { c: ok ? "g2" : "red", w: 3, dash: true }); }); }
    g.text("floor", 0, base + 36, "");
  },
};
