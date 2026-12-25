const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2134, Minimum Swaps to Group All 1's Together II. The final block is as long as the number of ones, so it is some window of that length on the ring. Every 0 inside needs one swap, so slide the window and look for the one with the most ones. Viewers play, pause, step or scrub, switch language, change speed and try random short rings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1, 0, 0, 1, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 0, 1, 1, 0, 0]] },
    ex1: { name: ["Đã liền nhau qua chỗ nối", "Already together across the seam"], input: [[1, 1, 0, 0, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => r(0, 1))];
  },
  code: [
    ["k = số số 1          (khối cuối cùng dài đúng k)", "k = number of ones          (the final block has length k)"],
    ["đếm số 1 trong cửa sổ bắt đầu ở 0,     nhiều = số đó", "count the ones in the window starting at 0,     best = that count"],
    ["với đầu = 1 … n − 1:", "for start = 1 … n − 1:"],
    ["    một ô đi ra, một ô đi vào          (chỉ số vòng: mod n)", "    one cell leaves, one enters          (ring index: mod n)"],
    ["    nhiều = max(nhiều,   số 1 trong cửa sổ)", "    best = max(best,   ones in the window)"],
    ["trả về k − nhiều", "return k − best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, k = A.reduce((a, b) => a + b, 0), sm = n <= 12, T = []; let on = 0; for (let i = 0; i < k; i++) on += A[i]; let best = on, bs = 0, ln = on; if (sm) T.push({ s: 0, on, best, up: true }); for (let s = 1; s < n; s++) { on += A[(s + k - 1) % n] - A[s - 1]; const up = on > best; if (up) { best = on; bs = s; } if (s + k <= n) ln = Math.max(ln, on); if (sm) T.push({ s, on, best, up, out: s - 1, inn: (s + k - 1) % n }); } const answer = k ? k - best : 0, lw = k - ln;
    push(0, ["Gom các số 1 nằm liền nhau", "Bring all the ones together"], ["Mảng <b>vòng tròn</b>: ô cuối kề ô đầu. Mỗi lần đổi chỗ hai ô bất kỳ. Ít nhất mấy lần?", "The array is a <b>ring</b>: the last cell touches the first. Each move swaps any two cells. How few moves?"], {});
    push(0, [`Cần ${num(answer)} lần`, `${numE(answer)} swap${es(answer)}`], k ? ["Khung đậm là chỗ khối sẽ nằm.", "The framed cells are where the block goes."] : ["Không có số 1 nào.", "There are no ones."], { w: k ? bs : null, fin: true });
    push(1, ["Quên chỗ nối vòng tròn?", "Forget that it is a ring?"], lw > answer ? [`Chỉ xét các đoạn thẳng thì ra <b>${num(lw)}</b> lần, trong khi vắt qua chỗ nối chỉ cần ${num(answer)}.`, `Straight stretches only give <b>${numE(lw)}</b>, while across the seam ${numE(answer)} will do.`] : ["Lần này không sao, nhưng khối có thể <b>vắt qua chỗ nối</b> cuối và đầu.", "No harm here, but the block may <b>cross the seam</b> between end and start."], { sm0: true });
    push(2, [`Khối cuối cùng dài đúng ${num(k)}`, `The final block has length ${numE(k)}`], ["Mỗi số 0 nằm trong khối phải đổi với một số 1 bên ngoài: <b>số lần đổi = số số 0 trong khối</b>.", "Each 0 inside the block swaps with a 1 outside: <b>swaps = zeros in the block</b>."], { lines: [0] });
    if (sm && k) T.forEach((t) => push(2, [`Cửa sổ bắt đầu ở ${t.s}`, `Window starting at ${t.s}`], [`${t.s ? `Ô ${t.out} ra, ô ${t.inn} vào. ` : ""}Có ${t.on} số 1, tức cần <b>${k - t.on}</b> lần.${t.up && t.s ? " Tốt hơn." : ""}`, `${t.s ? `Cell ${t.out} leaves, ${t.inn} enters. ` : ""}${t.on} one${es(t.on)}, so <b>${k - t.on}</b> swap${es(k - t.on)}.${t.up && t.s ? " Better." : ""}`], { w: t.s, z: k - t.on, best: k - t.best, up: t.up, lines: t.s ? [2, 3, 4] : [1] })); else if (k) push(2, ["Trượt cửa sổ quanh vòng", "Slide the window around"], ["Mỗi bước một ô ra, một ô vào.", "One cell leaves and one enters each step."], { lines: [1, 2, 3, 4] });
    end([`Cần <b>${num(answer)}</b> lần đổi chỗ.`, `<b>${numE(answer)}</b> swap${es(answer)}.`], ["Trượt một vòng: <b>O(n)</b>.", "One trip around: <b>O(n)</b>."], ["Gom thành khối? Độ dài khối đã biết, chỉ cần <b>trượt cửa sổ</b>.", "Forming a block? Its length is known, so <b>slide a window</b>."], { w: k ? bs : null, fin: true, lines: [5] });
    return { answer, steps, A: sm ? A : [], n, k0: k, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, k0, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(vòng quá lớn để vẽ)", "(ring too large to draw)"]); else { const inn = (i) => st.w != null && (i - st.w + n) % n < k0, R = Math.min(96, W / 2 - 40), rr = n > 1 ? Math.min(19, (Math.PI * R) / n - 3) : 19, cy = y + R + 30, P = (i, q) => { const a = -Math.PI / 2 + (2 * Math.PI * (i + 0.5)) / n; return [W / 2 + q * Math.cos(a), cy + q * Math.sin(a)]; }; g.line("sm", W / 2, cy - R - 24, W / 2, cy - R + 24, { c: st.sm0 ? "red" : "soft", w: st.sm0 ? 3 : 1.6, dash: true }); A.forEach((v, i) => { const [a, b] = P(i, R), I = inn(i), [c, d] = P(i, R - rr - 14); g.box("c" + i, a, b, rr * 2, rr * 2, { t: String(v), size: 17, bold: true, r: rr, c: I ? (v ? "g2" : "red") : v ? "g0" : "line", ink: v || I ? undefined : "soft", fill: I ? (v ? "solid" : "tint") : v ? "tint" : "pane", on: I }); g.text("i" + i, c, d, String(i), { size: 12, c: "soft" }); }); if (st.z != null) { g.text("z1", W / 2, cy - 8, ["số 0 bên trong", "zeros inside"], { size: 12, c: "soft" }); g.text("z2", W / 2, cy + 13, String(st.z), { size: 22, bold: true, c: "red" }); } y = cy + R + 26; if (st.best != null) chips("b", [[`ít nhất: ${st.best}`, `fewest: ${st.best}`]], () => "g2" + (st.up ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} lần`, `${outE} swap${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
