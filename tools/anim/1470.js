const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1470, Shuffle the Array. Cell 2i of the result comes from place i, and cell 2i+1 from place i+n. No searching, only two index rules. Viewers play, pause, step or scrub, switch language, change speed and try random 2 to 5 pairs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 1, 3, 4, 7], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 4, 3, 2, 1], 4] },
    ex1: { name: ["Chỉ một cặp", "A single pair"], input: [[7, 9], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5); return [arr(2 * n, () => r(1, 9)), n];
  },
  code: [
    "result = []",
    "for i in range(n):",
    "    result.append(nums[i])        # x",
    "    result.append(nums[i + n])    # y",
    "return result",
  ],

  record([A, n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = []; for (let i = 0; i < n; i++) answer.push(A[i], A[i + n]);
    if (answer.some((v, k) => v !== A[(k >> 1) + (k % 2) * n])) throw new Error("differs from the index rule"); const toy = n <= 5;
    push(0, ["Trộn xen kẽ hai nửa", "Interleave the two halves"], [`Nửa đầu là ${num(n)} số x, nửa sau là ${num(n)} số y. Xếp lại thành <b>x, y, x, y, …</b>`, `The first half is ${numE(n)} x value${es(n)}, the second half ${numE(n)} y value${es(n)}. Rearrange to <b>x, y, x, y, …</b>`]);
    push(0, ["Kết quả", "The result"], ["Mỗi cặp x, y đứng cạnh nhau, giữ nguyên thứ tự.", "Each x stands next to its y, in the same order as before."], { upto: 2 * n });
    push(1, ["Ghi đè thẳng lên mảng cũ?", "Write straight over the old array?"], n > 1 ? [`Ô 1 phải là ${num(A[n])}. Ghi vào đó thì số <b>${num(A[1])}</b> đang ở đấy <b>mất luôn</b>, trong khi lát nữa còn cần.`, `Cell 1 must become ${numE(A[n])}. Writing it there <b>destroys ${numE(A[1])}</b>, which is needed a moment later.`] : ["Một cặp thì không sao. Từ hai cặp trở lên, ghi vào ô 1 là <b>mất</b> số x thứ hai.", "With one pair it does no harm. From two pairs on, writing to cell 1 <b>destroys</b> the second x."], n > 1 ? { over: true } : {});
    push(1, ["Hỏi: ô này lấy từ đâu?", "Ask: where does this cell come from?"], [`Ô <b>2i</b> lấy từ vị trí <b>i</b>. Ô <b>2i + 1</b> lấy từ vị trí <b>i + ${num(n)}</b>. Viết sang mảng mới thì không mất gì.`, `Cell <b>2i</b> comes from place <b>i</b>. Cell <b>2i + 1</b> comes from place <b>i + ${numE(n)}</b>. Writing to a new array loses nothing.`]);
    if (toy) for (let i = 0; i < n; i++) { push(2, [`Ô ${num(2 * i)} lấy x ở vị trí ${num(i)}`, `Cell ${numE(2 * i)} takes x from place ${numE(i)}`], [`Đó là <b>${num(A[i])}</b>.`, `That is <b>${numE(A[i])}</b>.`], { upto: 2 * i + 1, now: 2 * i, lines: [1, 2] }); push(2, [`Ô ${num(2 * i + 1)} lấy y ở vị trí ${num(i + n)}`, `Cell ${numE(2 * i + 1)} takes y from place ${numE(i + n)}`], [`${num(i)} + ${num(n)} = ${num(i + n)}, là <b>${num(A[i + n])}</b>.`, `${numE(i)} + ${numE(n)} = ${numE(i + n)}, which is <b>${numE(A[i + n])}</b>.`], { upto: 2 * i + 2, now: 2 * i + 1, lines: [1, 3] }); }
    else push(2, ["Lấy từng cặp", "Take the pairs one by one"], [`${num(n)} cặp.`, `${numE(n)} pairs.`], { lines: [1, 2, 3] });
    end(["Đã xen kẽ xong.", "The halves are interleaved."], ["Mỗi số chép một lần: <b>O(n)</b> thời gian và bộ nhớ.", "Each number is copied once: <b>O(n)</b> time and memory."], ["Bài sắp lại vị trí? Tìm công thức <b>ô thứ k lấy từ đâu</b>, đừng nghĩ tới việc dời từng số. Bài 1920 cũng vậy.", "Rearranging? Find the rule for <b>where cell k comes from</b> instead of moving numbers around. Problem 1920 is alike."], { upto: 2 * n });
    return { answer, steps, A, n, toy };
  },

  draw(st, g, { A, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      const m = 2 * n, src = (k) => (k >> 1) + (k % 2) * n, from = st.now === undefined ? -1 : src(st.now), c = Math.min(48, (W - 14) / m), X = (i) => W / 2 + (i - (m - 1) / 2) * c;
      g.text("hx", (X(0) + X(n - 1)) / 2, y + 9, "x", { size: 14, bold: true, c: "g0" }); g.text("hy", (X(n) + X(m - 1)) / 2, y + 9, "y", { size: 14, bold: true, c: "g4" }); y += 18;
      const R = cells("a", A, (v, i) => (st.over && i === 1 ? "red#" : i === from ? "g1#" : i < n ? "g0" : "g4"), { h: 38, max: 48 });
      y += 56; const Y = y + 19;
      if (st.over) g.line("ov", R.X(n), R.y + 42, R.X(1), R.y + 42, { c: "red", w: 2.2, bend: 18, arrow: true });
      if (st.upto !== undefined) for (let k = 0; k < m; k++) { g.box("o" + k, X(k), Y, c - 6, 38, { r: 6, layer: 0, ...look("line~") }); g.text("i" + k, X(k), Y + 30, k, { size: 12 }); if (k < st.upto) g.box("r" + k, X(k), Y, c - 6, 38, { t: answer[k], size: Math.min(19, c * .48), bold: true, r: 6, ...look(k === st.now ? "g1#" : k % 2 ? "g4" : "g0") }); }
      if (from >= 0) g.line("ar", R.X(from), R.y + 43, X(st.now), Y - 23, { c: "g1", w: 2.2, arrow: true });
      y += 64;
    }
    if (st.done) ans(answer.length <= 10 ? "[" + answer.join(", ") + "]" : answer.length + " …");
    g.text("floor", 0, y, "");
  },
};
