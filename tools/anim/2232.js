const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2232, Minimize Result by Adding Parentheses to Expression. There are only a few dozen places for the two brackets, so try all of them. An empty outside part means times one, never times zero. Viewers play, pause, step or scrub, switch language, change speed and try random short sums.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["135+42"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["247+38"] },
    ex1: { name: ["Bao hết là tốt nhất", "Around everything is best"], input: ["99+9"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const d = (k) => arr(k, () => r(1, 9)).join(""); return [d(r(1, 3)) + "+" + d(r(1, 3))];
  },
  code: [
    ["tách biểu thức thành A + B", "split the expression into A + B"],
    ["với mỗi chỗ đặt \"(\" trong A,   mỗi chỗ đặt \")\" trong B:", "for each place of \"(\" in A,   each place of \")\" in B:"],
    ["    p = phần A ngoài ngoặc,     s = phần B ngoài ngoặc          (rỗng thì là 1)", "    p = part of A outside,     s = part of B outside          (1 if empty)"],
    ["    giá trị = p × (trong A + trong B) × s", "    value = p × (inside A + inside B) × s"],
    ["    nhỏ hơn kỷ lục thì lưu cách này", "    smaller than the record: keep this way"],
    ["trả về cách đã lưu", "return the kept way"],
  ],

  record([S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pl = S.indexOf("+"), A = S.slice(0, pl), B = S.slice(pl + 1), R = [], sm = A.length <= 4 && B.length <= 4; let best = null, answer = ""; const T = []; for (let i = 0; i < A.length; i++) { const row = []; for (let j = 1; j <= B.length; j++) { const p = i ? +A.slice(0, i) : 1, a = +A.slice(i), b = +B.slice(0, j), s = j < B.length ? +B.slice(j) : 1, v = p * (a + b) * s, up = best === null || v < best; if (up) { best = v; answer = A.slice(0, i) + "(" + A.slice(i) + "+" + B.slice(0, j) + ")" + B.slice(j); T.bi = [i, j]; } row.push(v); T.push({ i, j, p, a, b, s, v, up, bi: T.bi, po: i > 0, so: j < B.length }); } R.push(row); } const bi = T.bi, al = +A + +B, tot = A.length * B.length;
    push(0, ["Chèn một cặp ngoặc", "Insert one pair of brackets"], ["Dấu <b>+</b> phải nằm trong ngoặc. Chữ số dính bên ngoài là <b>phép nhân</b>. Làm giá trị nhỏ nhất.", "The <b>+</b> must be inside. Digits touching from outside <b>multiply</b>. Make the value smallest."], { ex: null });
    push(0, [`${answer} = ${num(best)}`, `${answer} = ${numE(best)}`], ["Cách đặt cho giá trị nhỏ nhất.", "The placement with the smallest value."], { ex: bi, k: tot, bi });
    push(1, ["Bao hết cả biểu thức?", "Wrap the whole expression?"], al > best ? [`Được ${A} + ${B} = <b>${num(al)}</b>, trong khi có cách chỉ ${num(best)}.`, `That gives ${A} + ${B} = <b>${numE(al)}</b>, but another way gives ${numE(best)}.`] : ["Lần này đúng, nhưng thường cắt bớt chữ số đầu ra ngoài lại <b>nhỏ hơn</b>.", "Right this time, but moving leading digits outside is often <b>smaller</b>."], { ex: [0, B.length], bad: al > best });
    push(2, ["Cứ thử hết", "Just try them all"], [`${num(A.length)} chỗ cho “(” × ${num(B.length)} chỗ cho “)” = <b>${num(tot)}</b> cách. Biểu thức dài tối đa 10 ký tự nên luôn ít.`, `${numE(A.length)} place${es(A.length)} for “(” × ${numE(B.length)} for “)” = <b>${numE(tot)}</b> way${es(tot)}. With at most 10 characters it is always few.`], { ex: null, k: 0, lines: [0, 1] });
    if (sm) T.forEach((t, z) => { if (tot > 9 && !t.up && z % 2) return; const f = `${t.po ? t.p + " × " : ""}(${t.a} + ${t.b})${t.so ? " × " + t.s : ""}`; push(2, [`${f} = ${num(t.v)}`, `${f} = ${numE(t.v)}`], t.up ? (z ? ["Nhỏ hơn: <b>kỷ lục mới</b>.", "Smaller: <b>a new record</b>."] : ["Cách đầu tiên là kỷ lục.", "The first way is the record."]) : [`Không nhỏ hơn ${num(R[t.bi[0]][t.bi[1] - 1])}.`, `Not smaller than ${numE(R[t.bi[0]][t.bi[1] - 1])}.`], { ex: [t.i, t.j], k: z + 1, cur: [t.i, t.j], bi: t.bi, lines: [1, 2, 3, 4] }); }); else push(2, ["Tính giá trị từng cách", "Compute every value"], [`Nhỏ nhất: <b>${num(best)}</b>.`, `The smallest: <b>${numE(best)}</b>.`], { ex: bi, lines: [2, 3, 4] });
    end([`<b>${answer}</b> = ${num(best)}.`, `<b>${answer}</b> = ${numE(best)}.`], ["O(n²) cách, mỗi cách cắt chuỗi O(n): <b>O(n³)</b>, n ≤ 10.", "O(n²) ways, O(n) slicing each: <b>O(n³)</b>, n ≤ 10."], ["Ít khả năng thì <b>thử hết</b>. Phần rỗng của phép nhân là <b>1</b>.", "Few options? <b>Try them all</b>. An empty factor is <b>1</b>."], { ex: bi, k: tot, bi, lines: [5] });
    return { answer, steps, A, B, R, RV: R.map((q) => q.map(num)), RE: R.map((q) => q.map(numE)), sm, answer };
  },

  draw(st, g, { A, B, R, RV, RE, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const e = st.ex, ch = []; [...A].forEach((c, i) => { if (e && e[0] === i) ch.push(["(", "br", "o"]); ch.push([c, e ? (i < e[0] ? "g1" : "g0") : "ink", "a" + i]); }); ch.push(["+", e ? "g0" : "ink", "p"]); [...B].forEach((c, j) => { ch.push([c, e ? (j < e[1] ? "g0" : "g1") : "ink", "b" + j]); if (e && e[1] === j + 1) ch.push([")", "br", "c"]); }); const s = Math.min(27, (W - 20) / ch.length), yc = y + 24; ch.forEach(([c, k, id], i) => g.text("e" + id, W / 2 + (i - (ch.length - 1) / 2) * s, yc, c, { size: Math.min(32, s * 1.25), bold: true, c: k === "br" ? (st.bad ? "red" : "g2") : k })); y = yc + 26; note("lg", ["xanh: trong ngoặc, cam: nhân từ ngoài", "blue: inside, orange: multiplied outside"], { size: 12.5, c: "soft" }); if (sm) { const nb = B.length, sw = 64, cw = Math.min(66, (W - sw - 8) / nb), x0 = W / 2 - (sw + cw * nb) / 2 + sw, y0 = y + 12, V = g.t(["v", "e"]) === "v" ? RV : RE; for (let j = 1; j <= nb; j++) g.text("h" + j, x0 + (j - 0.5) * cw, y0, B.slice(0, j) + ")" + B.slice(j), { size: 13, bold: st.cur && st.cur[1] === j, c: st.cur && st.cur[1] === j ? "ink" : "soft" }); R.forEach((q, i) => { const Y = y0 + 30 + i * 38; g.text("s" + i, x0 - sw / 2 - 2, Y, A.slice(0, i) + "(" + A.slice(i), { size: 13, bold: st.cur && st.cur[0] === i, c: st.cur && st.cur[0] === i ? "ink" : "soft" }); q.forEach((v, z) => { const on = i * nb + z < (st.k || 0), cu = st.cur && st.cur[0] === i && st.cur[1] === z + 1, bs = st.bi && st.bi[0] === i && st.bi[1] === z + 1; g.box(`v${i}_${z}`, x0 + (z + 0.5) * cw, Y, cw - 6, 32, { t: on ? V[i][z] : "", size: V[i][z].length > 6 ? 12 : 15, bold: true, r: 6, c: on ? (bs ? "g2" : cu ? "g1" : "soft") : "line", fill: on ? (bs || cu ? "tint" : "pane") : "none", dash: !on, on: cu || (bs && st.done) }); }); }); y = y0 + 30 + (R.length - 1) * 38 + 24; }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
