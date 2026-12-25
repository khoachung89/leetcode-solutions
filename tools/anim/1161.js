const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1161, Maximum Level Sum of a Binary Tree. A queue that is emptied level by level gives each level's sum in turn. Keep the best and replace it only when a sum is strictly larger, so ties go to the smaller level. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 1, -4, null, 12, -5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 7, 0, 7, -8, null, null]] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-1, -2, -3, -4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), v = arr(n, () => r(-9, 9)), out = [v[0]]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(v[k++]); open++; } } } return [out];
  },
  code: [
    ["hàng đợi = [gốc],     tốt nhất = −∞,     tầng = 0", "queue = [root],     best = −∞,     level = 0"],
    ["lặp khi hàng đợi còn nút:", "while the queue has nodes:"],
    ["    tầng + 1,     tổng = cộng mọi nút trong hàng đợi", "    level + 1,     sum = add all nodes in the queue"],
    ["    tổng > tốt nhất:     ghi lại tổng và tầng này          (bằng thì không đổi)", "    sum > best:     record this sum and level          (no change on a tie)"],
    ["    hàng đợi = các con của những nút vừa cộng", "    queue = the children of the nodes just added"],
    ["trả về tầng đã ghi", "return the recorded level"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, S = Array(D).fill(0); N.forEach((t) => { S[t.d] += t.v; }); const v = (x) => String(x).replace("-", "−"), sm = n <= 13 && D <= 6 && N.every((t) => Math.abs(t.v) <= 99), T = []; let b = -Infinity, answer = 0; S.forEach((s, d) => { const up = s > b; T.push({ d, s, up, pb: b, pa: answer }); if (up) { b = s; answer = d + 1; } }); const M = N.reduce((a, t) => (t.v > a.v ? t : a), N[0]);
    push(0, ["Tầng nào có tổng lớn nhất?", "Which level has the largest sum?"], ["Gốc là <b>tầng 1</b>. Nhiều tầng cùng lớn nhất thì lấy <b>tầng nhỏ nhất</b>.", "The root is <b>level 1</b>. If several tie, take the <b>smallest level</b>."], { k: 0 });
    push(0, [`Tầng ${num(answer)}`, `Level ${numE(answer)}`], [`Tổng của nó là ${v(b)}.`, `Its sum is ${v(b)}.`], { k: 0 });
    push(1, ["Hai chỗ dễ sai", "Two easy mistakes"], M.d + 1 !== answer ? [`Nút lớn nhất là ${v(M.v)} ở tầng ${M.d + 1}, nhưng đó <b>không phải</b> tầng thắng. Và số có thể âm, nên đừng bắt đầu tốt nhất bằng 0.`, `The largest node is ${v(M.v)} on level ${M.d + 1}, yet that level does <b>not</b> win. And values may be negative, so do not start the best at 0.`] : ["Số có thể <b>âm</b>, nên đừng bắt đầu tốt nhất bằng 0. Và khi hòa thì giữ tầng cũ, không thay.", "Values may be <b>negative</b>, so do not start the best at 0. And on a tie keep the earlier level."], { k: 0 });
    push(2, ["Đi qua cây từng tầng một", "Go through the tree level by level"], ["Hàng đợi luôn chứa <b>trọn một tầng</b>. Cộng cả tầng, rồi thay bằng các con của nó.", "The queue always holds <b>one whole level</b>. Add it up, then replace it with its children."], { k: 0, q: 0, lines: [0] });
    if (D <= 12) T.forEach((t) => push(2, [`Tầng ${t.d + 1}: tổng ${v(t.s)}`, `Level ${t.d + 1}: sum ${v(t.s)}`], t.pb === -Infinity ? ["Tầng đầu tiên luôn được ghi.", "The first level is always recorded."] : t.up ? [`${v(t.s)} > ${v(t.pb)}: <b>tốt nhất mới</b>.`, `${v(t.s)} > ${v(t.pb)}: <b>new best</b>.`] : [`Không lớn hơn ${v(t.pb)}, giữ tầng ${t.pa}.`, `Not larger than ${v(t.pb)}, keep level ${t.pa}.`], { k: t.d + 1, q: t.d, bl: t.up ? t.d + 1 : t.pa, lines: [1, 2, 3, 4] })); else push(2, ["Lần lượt từng tầng", "Level after level"], [`Cây có ${num(D)} tầng.`, `The tree has ${numE(D)} levels.`], { k: D, bl: answer, lines: [1, 2, 3, 4] });
    end([`Tầng <b>${num(answer)}</b>.`, `Level <b>${numE(answer)}</b>.`], ["Mỗi nút vào và ra hàng đợi một lần: <b>O(n)</b>.", "Each node enters and leaves the queue once: <b>O(n)</b>."], ["Câu hỏi <b>theo tầng</b>? Duyệt theo chiều rộng, mỗi vòng xử lý trọn một tầng.", "A question <b>per level</b>? Go breadth first and handle one whole level per round."], { k: D, bl: answer, lines: [5] });
    return { answer, steps, N: sm ? N : [], rk, S: S.slice(0, 12).map(v), n, D, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, S, n, D, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const v = (x) => String(x).replace("-", "−"), rw = 62, lw = 26, cw = Math.min(54, (W - rw - lw - 12) / n), cx = lw + (W - rw - lw) / 2, X = (k) => cx + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(16, cw / 2 - 1)), h = 52, y0 = y + r + 6, Y = (d) => y0 + d * h; for (let d = 0; d < D; d++) { const on = st.q === d && !st.done, bs = st.bl === d + 1; if (on || bs) g.box("bd" + d, (W - rw) / 2 + 2, Y(d), W - rw - 4, 2 * r + 12, { t: "", r: 10, c: bs ? "g2" : "g1", fill: "tint", layer: 0 }); g.text("lv" + d, 16, Y(d), String(d + 1), { size: 14, bold: true, c: on ? "g1" : bs ? "g2" : "soft" }); g.box("sm" + d, W - rw / 2, Y(d), rw - 14, 28, { t: d < st.k ? S[d] : "", size: 14.5, bold: true, r: 8, c: d >= st.k ? "line" : bs ? "g2" : "g3", fill: d >= st.k ? "pane" : bs ? "solid" : "tint", dash: d >= st.k }); } N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: "soft", w: 1.8 }); }); N.forEach((t, i) => g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: v(t.v), size: Math.min(15, r + 1), bold: true, r, c: st.q === t.d && !st.done ? "g1" : "g0", fill: st.q === t.d && !st.done ? "tint" : "pane", on: st.q === t.d && !st.done })); y = Y(D - 1) + r + 12; note("cp", ["trái: số tầng, phải: tổng của tầng", "left: level number, right: its sum"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`tầng ${out}`, `level ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
