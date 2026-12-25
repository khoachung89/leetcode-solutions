const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2453, Destroy Sequential Targets. Two targets fall to the same shot only if they leave the same remainder. Drop every number into the column of its remainder, take the tallest columns, and of those the smallest number. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and jump lengths.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 4, 14, 7, 19, 12, 2, 1, 17], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 7, 8, 1, 1, 5], 2] },
    ex1: { name: ["Không số nào chung nhóm", "All in different groups"], input: [[6, 2, 5], 100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => r(1, 30)), r(1, 6)];
  },
  code: [
    ["đếm = rỗng", "count = empty"],
    ["với mỗi x:   đếm[x mod bước] += 1", "for each x:   count[x mod space] += 1"],
    ["cao = giá trị lớn nhất trong đếm", "top = largest value in count"],
    ["trả về x nhỏ nhất có đếm[x mod bước] = cao", "return the smallest x with count[x mod space] = top"],
  ],

  record([A, p]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = new Map(), T = []; A.forEach((x, i) => { const q = x % p, c = (C.get(q) || 0) + 1; C.set(q, c); if (n <= 11) T.push({ i, q, c }); }); let top = 0; for (const c of C.values()) top = Math.max(top, c); let answer = Infinity, mn = Infinity; for (const x of A) { if (C.get(x % p) === top) answer = Math.min(answer, x); mn = Math.min(mn, x); } const R = p <= 8 ? Array.from({ length: p }, (_, i) => i) : [...C.keys()].sort((a, b) => a - b), sm = n <= 11 && R.length <= 9, hitn = (s) => A.filter((x) => x >= s && (x - s) % p === 0), W1 = [...C].filter((e) => e[1] === top).map((e) => e[0]), H1 = hitn(answer);
    push(0, ["Một phát bắn trúng nhiều đích", "One shot, many targets"], [`Chọn một số s trong mảng, phá được s, s + ${num(p)}, s + ${num(2 * p)}, … Chọn s phá <b>nhiều nhất</b>, hoà thì s <b>nhỏ nhất</b>.`, `Pick a number s from the array; it destroys s, s + ${numE(p)}, s + ${numE(2 * p)}, … Pick the s with the <b>most hits</b>, smallest on a tie.`], {});
    push(0, [`Chọn s = ${num(answer)}`, `Pick s = ${numE(answer)}`], [`Phá được <b>${num(H1.length)}</b> đích.`, `It destroys <b>${numE(H1.length)}</b> target${es(H1.length)}.`], { hit: H1, sd: answer });
    const bm = hitn(mn).length; push(1, ["Cứ chọn số nhỏ nhất?", "Just pick the smallest number?"], bm < top ? [`s = ${num(mn)} chỉ phá được <b>${num(bm)}</b> đích.`, `s = ${numE(mn)} destroys just <b>${numE(bm)}</b> target${es(bm)}.`] : ["Lần này trúng, nhưng không phải lúc nào cũng vậy. Còn thử từng s rồi đếm thì <b>O(n²)</b>.", "It works here, but not always. And trying each s and counting is <b>O(n²)</b>."], { hit: hitn(mn), sd: mn, bad: bm < top });
    push(2, ["Cùng số dư thì cùng bị phá", "Same remainder, same shot"], [`Hai đích cách nhau <b>bội số của ${num(p)}</b> khi chia cho ${num(p)} dư như nhau. Trong mỗi nhóm, số nhỏ nhất với tới tất cả.`, `Two targets differ by a <b>multiple of ${numE(p)}</b> when they leave the same remainder. In a group the smallest reaches all others.`], { u: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${num(A[t.i])} chia ${num(p)} dư ${num(t.q)}`, `${numE(A[t.i])} mod ${numE(p)} is ${numE(t.q)}`], [`Nhóm dư ${num(t.q)} có <b>${t.c}</b> số.`, `Group ${numE(t.q)} now has <b>${t.c}</b>.`], { u: t.i + 1, cur: t.i, lines: [1] })); else push(2, ["Chia nhóm theo số dư", "Group by remainder"], ["Mỗi số một phép chia lấy dư.", "One remainder per number."], { lines: [1] });
    push(2, [`Nhóm lớn nhất có ${num(top)} số`, `The largest group has ${numE(top)}`], [W1.length > 1 ? `Có ${num(W1.length)} nhóm như vậy. Số nhỏ nhất trong đó là <b>${num(answer)}</b>.` : `Số nhỏ nhất trong nhóm là <b>${num(answer)}</b>.`, W1.length > 1 ? `${numE(W1.length)} groups tie. The smallest number among them is <b>${numE(answer)}</b>.` : `Its smallest number is <b>${numE(answer)}</b>.`], { u: n, win: true, lines: [2, 3] });
    end([`Chọn <b>s = ${num(answer)}</b>.`, `Pick <b>s = ${numE(answer)}</b>.`], ["Hai lượt qua mảng: <b>O(n)</b>.", "Two passes over the array: <b>O(n)</b>."], ["Nhảy đều một khoảng? Chia nhóm theo <b>số dư</b>.", "Equal jumps? Group by <b>remainder</b>."], { u: n, win: true, lines: [3] });
    return { answer, steps, A, p, n, R, sm, W0: W1.length < 20 ? W1 : [], mc: Math.max(top, 1), a0: answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, p, n, R, sm, W0, mc, a0, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { cells("a", A, (v, i) => (st.hit ? (v === st.sd ? (st.bad ? "red!" : "g2!") : st.hit.includes(v) ? (st.bad ? "red" : "g2") : "-") : st.u == null ? "g0" : i === st.cur ? "g1!" : i < st.u ? "-" : "g0"), { max: 42, idx: false }); if (st.u != null) { const m = R.length, cw = Math.min(56, (W - 10) / m), X = (j) => W / 2 + (j - (m - 1) / 2) * cw, h = 26, base = y + 8 + mc * h; R.forEach((q, j) => { const w = st.win && W0.includes(q); g.line("f" + j, X(j) - cw / 2 + 4, base, X(j) + cw / 2 - 4, base, { c: w ? "g2" : "soft", w: w ? 3.4 : 1.8 }); g.text("r" + j, X(j), base + 14, m > 6 || String(q).length > 3 ? String(q) : ["dư " + q, "rem " + q], { size: 12, bold: w, c: w ? "g2" : "soft" }); }); const top0 = {}; A.forEach((v, i) => { if (i >= st.u) return; const q = v % p, j = R.indexOf(q), z = top0[q] = (top0[q] || 0) + 1, w = st.win && W0.includes(q); g.box("d" + i, X(j), base - 2 - (z - 0.5) * h, cw - 8, h - 4, { t: String(v), size: Math.min(14, (cw - 8) / (String(v).length * 0.62)), bold: true, r: 5, c: i === st.cur ? "g1" : w ? "g2" : "g0", fill: w && v === a0 ? "solid" : "tint", on: i === st.cur }); }); y = base + 24; } }
    if (st.done) ans([`s = ${out}`, `s = ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
