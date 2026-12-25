const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3546, Equal Sum Grid Partition I. Equal halves mean one side is exactly half the total. A cut's upper or left side is a prefix of whole rows or columns, so one running sum in each direction checks every cut. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 1, 3, 4], [5, 1, 2, 2], [1, 6, 3, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 4], [2, 3]]] },
    ex1: { name: ["Không cắt được", "No cut works"], input: [[[1, 3], [2, 4]]] },
    ex2: { name: ["Tổng lẻ", "An odd total"], input: [[[1, 2], [3, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 5); return [arr(m, () => arr(n, () => r(1, 5)))];
  },
  code: [
    ["tổng lẻ:   return sai;   nửa = tổng / 2", "odd total:   return false;   half = total / 2"],
    ["cộng dồn tổng từng hàng, trừ hàng cuối:   bằng nửa thì return đúng", "running sum over the rows, except the last:   equals half → return true"],
    ["cộng dồn tổng từng cột, trừ cột cuối:   bằng nửa thì return đúng", "running sum over the columns, except the last:   equals half → return true"],
    ["return sai", "return false"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, R = G.map((q) => q.reduce((a, b) => a + b, 0)), C = Array(n).fill(0); G.forEach((q) => q.forEach((v, j) => { C[j] += v; })); const tot = R.reduce((a, b) => a + b, 0), h = tot / 2, T = []; let answer = false, w = null; if (tot % 2 === 0) for (const [k, L] of [["h", R], ["v", C]]) { let s = 0; for (let i = 0; i + 1 < L.length && !answer; i++) { s += L[i]; const ok = s === h; if (T.length < 14) T.push({ k, i, s, ok, x: L[i] }); if (ok) { answer = true; w = { k, i }; } } }
    push(0, ["Một nhát cắt thẳng, hai phần bằng nhau", "One straight cut, two equal parts"], ["Cắt ngang giữa hai hàng hoặc dọc giữa hai cột. Hai phần phải có <b>tổng bằng nhau</b>.", "Cut between two rows or two columns. Both parts must have <b>equal sums</b>."], {});
    push(0, answer ? ["Ở đây cắt được", "Here it works"] : ["Ở đây không cắt được", "Here no cut works"], answer ? [`Mỗi phần có tổng <b>${num(h)}</b>.`, `Each part sums to <b>${numE(h)}</b>.`] : tot % 2 ? [`Tổng ${num(tot)} là số <b>lẻ</b>.`, `The total ${numE(tot)} is <b>odd</b>.`] : ["Không nhát cắt nào chia đôi được tổng.", "No cut splits the total in half."], answer ? { cut: w } : {});
    push(1, ["Cộng lại cả hai phần cho mỗi nhát?", "Re-add both parts for every cut?"], ["Có m + n − 2 nhát cắt, mỗi nhát cộng cả lưới: <b>phí</b>.", "There are m + n − 2 cuts, each adding the whole grid: <b>wasteful</b>."], {});
    push(1, ["Chỉ thử cắt ngang?", "Only try horizontal cuts?"], ["Phải thử <b>cả hai chiều</b>, chúng cho kết quả khác nhau.", "Try <b>both directions</b>; they behave differently."], {});
    push(2, ["Một phần phải bằng nửa tổng", "One part must be half the total"], tot % 2 ? [`Tổng ${num(tot)} lẻ, không chia đôi được. <b>Xong luôn</b>.`, `The total ${numE(tot)} is odd and cannot be halved. <b>Done</b>.`] : [`Tổng ${num(tot)}, nửa là <b>${num(h)}</b>.`, `The total is ${numE(tot)}, half is <b>${numE(h)}</b>.`], { sum: true, lines: [0] });
    T.forEach((t) => push(2, t.k === "h" ? [`Cắt dưới hàng ${t.i}`, `Cut below row ${t.i}`] : [`Cắt sau cột ${t.i}`, `Cut after column ${t.i}`], t.ok ? [`Phần đầu có tổng <b>${num(t.s)}</b>, đúng một nửa.`, `The first part sums to <b>${numE(t.s)}</b>, exactly half.`] : [`Phần đầu có tổng ${num(t.s)}, <b>${t.s < h ? "chưa tới" : "đã quá"}</b> ${num(h)}.`, `The first part sums to ${numE(t.s)}, <b>${t.s < h ? "below" : "above"}</b> ${numE(h)}.`], { sum: true, cut: { k: t.k, i: t.i }, s: num(t.s), ok: t.ok, lines: [t.k === "h" ? 1 : 2] }));
    if (!answer && tot % 2 === 0) push(2, ["Đã thử mọi nhát cắt", "Every cut has been tried"], ["Không nhát nào bằng một nửa.", "None of them is exactly half."], { sum: true, lines: [3] });
    end([answer ? "<b>Cắt được</b>." : "<b>Không cắt được</b>.", answer ? "<b>Possible</b>." : "<b>Impossible</b>."], ["Cộng lưới một lần: <b>O(m · n)</b>.", "Add the grid once: <b>O(m · n)</b>."], ["Hai phần bằng nhau? Chỉ cần <b>một phần bằng nửa tổng</b>.", "Two equal parts? Just ask for <b>one part equal to half</b>."], { sum: true, ...(answer ? { cut: w } : {}), lines: [answer ? (w.k === "h" ? 1 : 2) : tot % 2 ? 0 : 3] });
    return { answer, steps, G, m, n, R, C, h };
  },

  draw(st, g, { G, m, n, R, C, h, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (m * n > 36 || n > 8 || m > 8) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const big = Math.max(...R, ...C) > 9999, sw = st.sum ? 58 : 0, c = Math.min(54, (W - sw - 12) / n), h2 = 40, x0 = (W - sw - n * c) / 2, X = (j) => x0 + (j + .5) * c, y0 = y + 6, Y = (i) => y0 + (i + .5) * (h2 + 5), k = st.cut, fst = (i, j) => (k ? (k.k === "h" ? i <= k.i : j <= k.i) : null); G.forEach((q, i) => q.forEach((v, j) => g.box(`g${i}_${j}`, X(j), Y(i), c - 6, h2, { t: v, size: big ? 9 : 17, bold: true, r: 6, ...look(k ? (fst(i, j) ? "g0" : "g1") : "") })));
    if (st.sum) { R.forEach((v, i) => g.text("r" + i, x0 + n * c + sw / 2 + 2, Y(i), v, { size: big ? 11 : 15, bold: true, c: k && k.k === "h" ? (i <= k.i ? "g0" : "g1") : undefined })); C.forEach((v, j) => g.text("c" + j, X(j), y0 + m * (h2 + 5) + 9, v, { size: big ? 11 : 15, bold: true, c: k && k.k === "v" ? (j <= k.i ? "g0" : "g1") : undefined })); }
    if (k) k.k === "h" ? g.line("cut", x0 - 5, Y(k.i) + (h2 + 5) / 2, x0 + n * c + 5, Y(k.i) + (h2 + 5) / 2, { c: "red", w: 4, layer: 2 }) : g.line("cut", X(k.i) + c / 2, y0 - 5, X(k.i) + c / 2, y0 + m * (h2 + 5) + 1, { c: "red", w: 4, layer: 2 }); y = y0 + m * (h2 + 5) + (st.sum ? 22 : 4); if (st.sum) note("n", ["bên phải: tổng hàng; bên dưới: tổng cột", "right: row sums; below: column sums"], { size: 13 }); if (st.s && !st.done) chips("z", [[`phần đầu: ${st.s}`, `first part: ${st.s}`], [`cần: ${h}`, `need: ${h}`]], (_, i) => (i ? "" : st.ok ? "g2" : "g0")); }
    if (st.done) ans(answer ? ["Cắt được", "true"] : ["Không cắt được", "false"]);
    g.text("floor", 0, y, "");
  },
};
