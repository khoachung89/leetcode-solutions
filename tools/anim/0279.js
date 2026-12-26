const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 279, Perfect Squares. Take away the last square and what remains must itself be written with as few squares as possible. So every number is one more than the best cell one square back. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 1 to 13.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [13] },
    ex1: { name: ["Cần tới bốn số", "Four are needed"], input: [7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 13)];
  },
  code: [
    ["ít[0] = 0", "few[0] = 0"],
    ["với i từ 1 tới n:", "for i from 1 to n:"],
    ["    với mỗi số chính phương j × j ≤ i:          (số hạng CUỐI)", "    for each square j × j ≤ i:          (the LAST term)"],
    ["        ít[i] = nhỏ nhất(ít[i],     ít[i − j × j] + 1)", "        few[i] = min(few[i],     few[i − j × j] + 1)"],
    ["trả về ít[n]", "return few[n]"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const w = [0], fr = [0], S = [], sm = N <= 13; for (let i = 1; i <= N; i++) { let b = 1e9, q = 0; const p = []; for (let j = 1; j * j <= i; j++) { const v = w[i - j * j] + 1; if (sm) p.push([j, w[i - j * j]]); if (v < b) { b = v; q = j; } } w.push(b); fr.push(q); if (sm) S.push({ i, p, q }); } const answer = w[N], dc = (i) => { const L = []; for (; i > 0; i -= fr[i] * fr[i]) L.push(fr[i]); return L.sort((a, b) => b - a); }, best = dc(N), gr = []; { let m = N; while (m) { const j = Math.floor(Math.sqrt(m)); gr.push(j); m -= j * j; } } const pl = (L, f) => L.map((j) => f(j * j)).join(" + "), ch = []; for (let i = N; i > 0 && sm; i -= fr[i] * fr[i]) ch.push([i, fr[i]]);
    push(0, [`Viết ${num(N)} thành tổng ít số chính phương nhất`, `Write ${numE(N)} with the fewest squares`], ["Chỉ dùng 1, 4, 9, 16…, mỗi số <b>bao nhiêu lần cũng được</b>. Cần ít nhất mấy số hạng?", "Only 1, 4, 9, 16… may be used, each <b>as often as you like</b>. How few terms are enough?"], { k: 0, D: [] });
    push(0, [`Ít nhất ${num(answer)} số`, `At least ${numE(answer)} term${es(answer)}`], [`${num(N)} = <b>${pl(best, num)}</b>.`, `${numE(N)} = <b>${pl(best, numE)}</b>.`], { k: 0, D: best });
    push(1, ["Lấy số chính phương lớn nhất trước?", "Take the largest square first?"], gr.length > answer ? [`${num(N)} = ${pl(gr, num)}: tới <b>${gr.length}</b> số, trong khi ${answer} là đủ.`, `${numE(N)} = ${pl(gr, numE)}: <b>${gr.length}</b> terms, while ${answer} ${answer === 1 ? "is" : "are"} enough.`] : ["Ở đây không sao, nhưng với 12 thì ra 9 + 1 + 1 + 1, trong khi <b>4 + 4 + 4</b> chỉ ba số.", "Harmless here, but 12 becomes 9 + 1 + 1 + 1, while <b>4 + 4 + 4</b> is just three."], { k: 0, D: gr, bad: gr.length > answer });
    push(2, ["Số hạng cuối cùng là số nào?", "What is the last term?"], ["Nếu số hạng cuối là j², phần còn lại <b>i − j²</b> cũng phải viết bằng ít số nhất. Thử mọi j, lấy cái ít nhất rồi <b>cộng 1</b>.", "If the last term is j², the rest <b>i − j²</b> must also use the fewest terms. Try every j, take the smallest and <b>add 1</b>."], { k: 1, D: [], lines: [0] });
    if (sm) S.forEach((s) => push(2, [`${s.i} = ${pl(dc(s.i), num)}`, `${s.i} = ${pl(dc(s.i), numE)}`], [`${s.p.map(([j, v]) => `Bớt ${j * j}: còn ${s.i - j * j}, ${v} + 1`).join(". ")}. Ít nhất: <b>${w[s.i]}</b>.`, `${s.p.map(([j, v]) => `Minus ${j * j}: ${s.i - j * j} left, ${v} + 1`).join(". ")}. Fewest: <b>${w[s.i]}</b>.`], { k: s.i + 1, t: s.i, q: s.q, D: dc(s.i), lines: [1, 2, 3] })); else push(2, ["Điền từ nhỏ tới lớn", "Fill from small to large"], [`Bảng có ${num(N + 1)} ô.`, `The table has ${numE(N + 1)} cells.`], { k: 0, D: [], lines: [1, 2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> số chính phương.`, `At least <b>${numE(answer)}</b> square${es(answer)}.`], ["Mỗi ô thử √n số chính phương: <b>O(n · √n)</b>.", "Each cell tries √n squares: <b>O(n · √n)</b>."], ["Đây là bài <b>đổi tiền</b> với các đồng 1, 4, 9, 16… Đáp án không bao giờ quá 4.", "This is <b>coin change</b> with coins 1, 4, 9, 16… The answer never exceeds 4."], { k: N + 1, fi: 1, D: best, lines: [4] });
    return { answer, steps, N, w: sm ? w : [], ch, sm, best, as: num(answer), answer };
  },

  draw(st, g, { N, w, ch, sm, best, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá dài để vẽ)", "(table too long to draw)"]); else { const u = 15, gp = 14, D = st.D, tw = D.reduce((a, j) => a + j * u + gp, -gp); let x = W / 2 - tw / 2; const yb = y + 3 * u + 6; D.forEach((j, q) => { const c = st.bad ? "red" : ["g1", "g2", "g3"][j - 1]; for (let a = 0; a < j; a++) for (let b = 0; b < j; b++) g.box("s" + q + "_" + a + "_" + b, x + (b + 0.5) * u, yb - (a + 0.5) * u, u - 2, u - 2, { t: "", r: 3, c, fill: "solid" }); g.text("z" + q, x + (j * u) / 2, yb + 11, String(j * j), { size: 13, bold: true, c }); x += j * u + gp; }); y = yb + 26; const n = N + 1, cw = Math.min(46, (W - 6) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, hh = N >= 9 ? 66 : N >= 4 ? 48 : 34, yy = y + hh + 14, on2 = new Set([0, ...ch.map((c) => c[0])]); w.forEach((v, i) => { const on = i < st.k, me = st.t === i, pa = st.fi && on2.has(i); g.box("w" + i, X(i), yy, cw - 4, 34, { t: on ? String(v) : "", size: Math.max(12, Math.min(17, cw * 0.55)), bold: true, r: 6, c: !on ? "line" : pa ? "g2" : "g0", fill: !on ? "none" : me || (st.fi && i === N) ? "solid" : "tint" }); g.text("i" + i, X(i), yy + 27, String(i), { size: Math.max(11, Math.min(12.5, cw * 0.55)), c: me ? "g0" : "soft", bold: me }); }); const ar = (k, j, t, b) => g.line(k, X(t - j * j), yy - 19, X(t), yy - 19, { c: ["g1", "g2", "g3"][j - 1], w: b ? 3 : 1.6, dash: !b, arrow: true, bend: Math.min(hh - 6, 12 + j * j * 5) }); if (st.t != null) for (let j = 1; j * j <= st.t; j++) ar("a" + j, j, st.t, st.q === j); else if (st.fi) ch.forEach(([t, j], q) => ar("h" + q, j, t, true)); y = yy + 40; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
