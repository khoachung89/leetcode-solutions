const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2364, Count Number of Bad Pairs. A pair is good exactly when both numbers lie on the same diagonal, that is when number minus position is equal. Count partners on the same diagonal, everything else is bad. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 4, 3, 8, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 1, 3, 3]] },
    ex1: { name: ["Không có cặp xấu", "No bad pair"], input: [[1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(1, 9))];
  },
  code: [
    ["đếm = bảng rỗng,     xấu = 0", "count = empty table,     bad = 0"],
    ["với mỗi vị trí j, từ trái sang:", "for each position j, left to right:"],
    ["    khoá = nums[j] − j", "    key = nums[j] − j"],
    ["    xấu += j − đếm[khoá]          (j số đứng trước, trừ những số cùng khoá)", "    bad += j − count[key]          (j earlier numbers, minus those with the same key)"],
    ["    đếm[khoá] += 1", "    count[key] += 1"],
    ["trả về xấu", "return bad"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, K = A.map((v, i) => v - i), C = new Map(), T = [], neg = (v) => String(v).replace("-", "−"); let b = 0; K.forEach((x, j) => { const c = C.get(x) || 0; b += j - c; C.set(x, c + 1); if (n <= 10) T.push({ j, x, c, b }); }); const answer = b, all = (n * (n - 1)) / 2, lo = Math.min(...A), hi = Math.max(...A), sm = n <= 10 && hi - lo <= 14, ks = [...new Set(K)];
    push(0, ["Cặp nào là cặp xấu?", "Which pairs are bad?"], ["Cặp <b>tốt</b> khi giá trị tăng đúng bằng số bước đi sang phải: đi 2 ô thì tăng 2. Còn lại là <b>xấu</b>.", "A pair is <b>good</b> when the value rises exactly as much as we move right: 2 steps, up 2. All others are <b>bad</b>."], {});
    push(0, [`Có ${num(answer)} cặp xấu`, `${numE(answer)} bad pair${es(answer)}`], [`Trong tổng số ${num(all)} cặp.`, `Out of ${numE(all)} pair${es(all)}.`], { dg: true });
    push(1, ["Xét hết mọi cặp?", "Check every pair?"], [`Ở đây chỉ ${num(all)} cặp, nhưng 100.000 số thì có tới <b>5 tỉ</b> cặp.`, `Here it is only ${numE(all)}, but 100,000 numbers have <b>5 billion</b> pairs.`], { web: true });
    push(2, ["Cặp tốt nằm trên cùng đường chéo", "Good pairs share a diagonal"], ["Cùng đường chéo nghĩa là <b>giá trị − vị trí</b> bằng nhau. Gọi đó là khoá.", "Sharing a diagonal means <b>number − position</b> is equal. Call it the key."], { dg: true, kk: 0, lines: [0] });
    if (n <= 10) T.forEach((t) => push(2, [`Vị trí ${t.j}: khoá ${neg(t.x)}`, `Position ${t.j}: key ${neg(t.x)}`], t.j === 0 ? ["Chưa có số nào phía trước.", "Nothing stands before it."] : [`${t.j} số phía trước, ${t.c} số cùng khoá: thêm <b>${t.j - t.c}</b> cặp xấu. Tổng ${t.b}.`, `${t.j} before it, ${t.c} with the same key: <b>${t.j - t.c}</b> more bad. Total ${t.b}.`], { dg: true, j: t.j, kk: t.j + 1, b: t.b, lines: [1, 2, 3, 4] })); else push(2, ["Đếm theo khoá", "Count by key"], ["Với mỗi số, trừ đi những số trước có cùng khoá.", "For each number subtract the earlier ones with the same key."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cặp xấu.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> bad pair${es(answer)}.`], ["Mỗi số tra bảng một lần: <b>O(n)</b>.", "One table lookup per number: <b>O(n)</b>."], ["Điều kiện trộn i với j? <b>Chuyển vế</b> để mỗi bên một chỉ số.", "A condition mixing i and j? <b>Move terms</b> so each side has one index."], { dg: true, kk: n, lines: [5] });
    return { answer, steps, A: sm ? A : [], K: K.slice(0, 10), ks, n, lo, hi, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, K, ks, n, lo, hi, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const kd = ["g0", "g1", "g2", "g3", "g4"], co = (x) => kd[ks.indexOf(x) % 5];
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const cw = Math.min(46, (W - 70) / n), x0 = W / 2 + 20 - (cw * n) / 2, X = (i) => x0 + (i + 0.5) * cw, u = Math.min(20, 190 / Math.max(1, hi - lo)), top = y + 14, Y = (v) => top + (hi - v) * u, r = Math.min(12.5, Math.max(10, u * 0.6)), ybot = Y(lo) + r + 6; if (st.dg) ks.forEach((x, z) => { const m = K.map((q, i) => (q === x ? i : -1)).filter((i) => i >= 0), a = Math.max(-0.45, lo - 0.4 - x), b = Math.min(n - 0.55, hi + 0.4 - x); if (st.j != null && x !== K[st.j]) return; g.line("dg" + z, X(a), Y(x + a), X(b), Y(x + b), { c: co(x), w: st.j != null ? 3 : 1.8, dash: m.length < 2 }); }); if (st.web) A.forEach((v, i) => A.forEach((q, j) => { if (j > i) g.line(`w${i}_${j}`, X(i), Y(v), X(j), Y(q), { c: q - v === j - i ? "g2" : "red", w: 1.4 }); })); if (st.j != null) for (let i = 0; i < st.j; i++) if (K[i] !== K[st.j]) g.line("r" + i, X(i), Y(A[i]), X(st.j), Y(A[st.j]), { c: "red", w: 1.5, dash: true }); A.forEach((v, i) => { const on = st.j === i, f = st.j != null && i > st.j; g.box("p" + i, X(i), Y(v), 2 * r, 2 * r, { t: String(v), size: 13, bold: true, r, c: st.dg && !f ? co(K[i]) : f ? "soft" : "g0", fill: f ? "pane" : "tint", on }); }); y = ybot; const lb = (k, t, cy) => g.text(k, x0 - 24, cy, t, { size: 12, c: "soft" }); lb("li", ["vị trí", "index"], y + 8); A.forEach((_, i) => g.text("i" + i, X(i), y + 8, String(i), { size: 13, c: "soft" })); y += 18; if (st.kk != null) { lb("lk", ["khoá", "key"], y + 14); A.forEach((_, i) => { const s = i < st.kk; g.box("k" + i, X(i), y + 14, cw - 5, 24, { t: s ? String(K[i]).replace("-", "−") : "", size: 13.5, bold: true, r: 5, c: s ? co(K[i]) : "line", fill: s ? "tint" : "none", dash: !s, on: st.j === i }); }); y += 32; } if (st.b != null) chips("b", [[`xấu: ${st.b}`, `bad: ${st.b}`]], () => "red", { size: 13 }); }
    if (st.done) ans([`${out} cặp xấu`, `${outE} bad pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
