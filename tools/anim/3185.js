const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3185, Count Pairs That Form a Complete Day II. Only the remainder modulo 24 matters. Keep 24 counters; for each number look up how many earlier ones have exactly the remainder that fills it up to a whole day. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of hours.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 30, 24, 36, 18, 48, 42]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[72, 48, 24, 3]] },
    ex1: { name: ["Phần bù 1 và 23", "Partners 1 and 23"], input: [[1, 23, 25, 47, 11, 13]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = [0, 12, 6, 18, 1, 23, 10, 14], q = arr(3, () => p[r(0, 7)]); return [arr(r(4, 8), () => { const x = q[r(0, 2)]; return (r(0, 1) ? x : (24 - x) % 24) + 24 * r(x ? 0 : 1, 3) || 24; })];
  },
  code: [
    ["24 bộ đếm,   mọi ô bằng 0,     cặp = 0", "24 counters,   all 0,     pairs = 0"],
    ["với mỗi số giờ h:", "for each number of hours h:"],
    ["    r = h mod 24", "    r = h mod 24"],
    ["    cặp += đếm[(24 − r) mod 24]          (những số trước đó bù vừa đủ)", "    pairs += count[(24 − r) mod 24]          (earlier ones that fill it up)"],
    ["    đếm[r] += 1", "    count[r] += 1"],
    ["trả về cặp", "return pairs"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 1000), C = Array(24).fill(0), T = []; let answer = 0; for (let i = 0; i < n; i++) { const r = A[i] % 24, q = (24 - r) % 24, k = C[q]; answer += k; C[r]++; if (sm) T.push({ i, r, q, k, C: [...C], a: answer, L: A.map((v, j) => (j < i && v % 24 === q ? j : -1)).filter((j) => j >= 0) }); }
    push(0, ["Hai số cộng lại tròn ngày", "Two numbers that make whole days"], ["Đếm số cặp có tổng <b>chia hết cho 24</b>.", "Count the pairs whose sum is <b>divisible by 24</b>."], {});
    push(0, [`Có ${num(answer)} cặp`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} pair${es(answer)}`], ["Mỗi cặp chỉ được đếm một lần.", "Each pair is counted once."], {});
    push(1, ["Thử mọi cặp?", "Try every pair?"], ["Có thể tới <b>125 tỉ</b> cặp.", "There can be <b>125 billion</b> pairs."], {});
    push(2, ["Chỉ cần nhìn số dư khi chia 24", "Only the remainder modulo 24 matters"], ["Dư r cần một số dư <b>24 − r</b>. Riêng dư 0 đi với 0, dư 12 đi với 12.", "Remainder r needs <b>24 − r</b>. Only 0 goes with 0 and 12 with 12."], { C: Array(24).fill(0), a: 0, rm: true, lines: [0] });
    T.forEach((t) => push(2, [`${A[t.i]} dư ${t.r}: tìm dư ${t.q}`, `${A[t.i]} leaves ${t.r}: look for ${t.q}`], [t.k ? `Trước đó có ${num(t.k)} số như vậy: <b>thêm ${num(t.k)} cặp</b>.` : "Trước đó <b>chưa có</b> số nào như vậy.", t.k ? `There ${t.k === 1 ? "is" : "are"} ${numE(t.k)} before it: <b>${numE(t.k)} more pair${es(t.k)}</b>.` : "<b>None</b> of the earlier ones fit."], { ...t, rm: true, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Tra bộ đếm cho từng số", "One lookup per number"], ["Rồi mới đếm chính nó vào.", "Only then count the number itself."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cặp tròn ngày.`, `<b>${numE(answer)}</b> pair${es(answer)} make${answer === 1 ? "s" : ""} whole days.`], ["Mỗi số tra một lần, 24 bộ đếm: <b>O(n)</b>.", "One lookup each, 24 counters: <b>O(n)</b>."], ["Tổng <b>chia hết cho m</b>? Đếm số dư và tra phần bù.", "A sum <b>divisible by m</b>? Count remainders and look up the complement."], { C: [...C], a: answer, rm: true, lines: [5] });
    return { answer, steps, A, n, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, n, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { y += st.L ? 40 : 4; const X = cells("a", A, (_, i) => (i === st.i ? "g1!" : st.L && st.L.includes(i) ? "g2!" : st.i != null && i > st.i ? "-" : ""), { max: 46, h: 34, idx: false }); (st.L || []).forEach((j) => g.line("p" + j, X.X(st.i) - 3, X.y - 18, X.X(j), X.y - 18, { c: "g2", w: 2.4, bend: -(12 + 4 * (st.i - j)), layer: 2 })); if (st.rm) { note("rn", ["dư khi chia 24:", "remainder modulo 24:"], { size: 13 }); cells("r", A.map((v) => v % 24), (_, i) => (i === st.i ? "g1!" : st.L && st.L.includes(i) ? "g2!" : st.i != null && i > st.i ? "-" : ""), { max: 46, h: 26, idx: false }); } if (st.C) { note("cn", ["bộ đếm, hai số dư bù nhau đứng cùng cột:", "counters, partners share a column:"], { size: 13 }); const u = Math.min(30, (W - 4) / 13), X2 = (c) => W / 2 + (c - 6) * u, y1 = y + 12; y += 74; for (let q = 0; q < 24; q++) { const c = q <= 12 ? q : 24 - q, t = q <= 12, yy = t ? y1 + 12 : y1 + 38; g.box("c" + q, X2(c), yy, u - 3, 23, { t: st.C[q] || "", size: 13, bold: true, r: 4, ...look(q === st.r && q === st.q ? "g2!" : q === st.r ? "g1!" : q === st.q ? (st.k ? "g2!" : "red!") : st.C[q] ? "g0" : "") }); g.text("l" + q, X2(c), t ? y1 - 8 : y1 + 57, q, { size: 11, c: q === st.r || q === st.q ? "ink" : "soft", bold: q === st.r || q === st.q }); } chips("z", [[`số cặp: ${st.a}`, `pairs: ${st.a}`]], () => "g4"); } }
    if (st.done) ans([`${out} cặp`, `${outE} pair${one ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
