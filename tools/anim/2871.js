const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2871, Split Array Into Maximum Number of Subarrays. AND can only lose bits. If the whole array ANDs to zero, every piece must reach zero, so cut the moment the running AND gets there. The bits are drawn as columns under each number. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of numbers up to 15.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 5, 3, 8, 4, 5, 2, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 2, 0, 1, 2]] },
    ex1: { name: ["Không về 0 được", "Never reaches zero"], input: [[5, 7, 1, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 15))];
  },
  code: [
    ["đoạn = 0,     gộp = tất cả bit 1", "pieces = 0,     cur = all bits 1"],
    ["với mỗi số x:", "for each number x:"],
    ["    gộp = gộp AND x", "    cur = cur AND x"],
    ["    gộp = 0:   đoạn += 1,     gộp = tất cả bit 1          (cắt ngay)", "    cur = 0:   pieces += 1,     cur = all bits 1          (cut at once)"],
    ["trả về max(đoạn, 1)", "return max(pieces, 1)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, mx = Math.max(...A), sm = n <= 10 && mx < 32, B = Math.max(1, mx.toString(2).length), T = [], G = []; let cur = -1, s = 0, c = 0; for (let i = 0; i < n; i++) { const o = cur; cur &= A[i]; const cut = cur === 0; if (cut) { c++; G.push([s, i]); } if (sm) T.push({ i, s, o, cur, cut, c, G: G.map((e) => [...e]) }); if (cut) { cur = -1; s = i + 1; } } const answer = Math.max(c, 1), F = c ? G.map((e, i) => (i === G.length - 1 ? [e[0], n - 1] : e)) : [[0, n - 1]], all = A.reduce((a, b) => a & b), bn = (v) => v.toString(2).padStart(B, "0");
    push(0, ["Chia được nhiều đoạn nhất", "Split into the most pieces"], ["Điểm mỗi đoạn là <b>AND</b> của các số trong đó. Tổng điểm phải <b>nhỏ nhất có thể</b>.", "A piece scores the <b>AND</b> of its numbers. The total must be <b>as small as possible</b>."], {});
    push(0, [`Nhiều nhất ${num(answer)} đoạn`, `At most ${numE(answer)} piece${es(answer)}`], [`Tổng điểm nhỏ nhất là <b>${num(all)}</b>.`, `The smallest total is <b>${numE(all)}</b>.`], { F });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], ["Có <b>2ⁿ⁻¹</b> cách chia.", "There are <b>2ⁿ⁻¹</b> ways."], {});
    push(2, [`AND của cả mảng là ${num(all)}`, `The whole array ANDs to ${numE(all)}`], all ? [`Mỗi đoạn được ít nhất ${num(all)}, nên hai đoạn trở lên đã <b>tệ hơn</b>: chỉ một đoạn.`, `Each piece scores at least ${numE(all)}, so two or more pieces are <b>worse</b>: just one.`] : ["Tổng nhỏ nhất là 0, nên <b>mọi đoạn</b> phải có AND bằng 0.", "The smallest total is 0, so <b>every piece</b> must AND to 0."], { lines: [0] });
    T.forEach((t) => push(2, t.cut ? [`Thêm ${A[t.i]}: về 0, cắt!`, `Add ${A[t.i]}: zero, cut!`] : [`Thêm ${A[t.i]}: AND = ${t.cur}`, `Add ${A[t.i]}: AND = ${t.cur}`], t.cut ? [`Không hàng bit nào còn toàn số 1. Đã có <b>${t.c}</b> đoạn; cắt sớm để dành chỗ cho đoạn sau.`, `No row is all ones any more. <b>${t.c}</b> piece${es(t.c)} so far; cutting early leaves room for later.`] : t.i === n - 1 ? [t.c ? "Hết mảng mà chưa về 0: phần đuôi <b>gộp vào đoạn trước</b>." : "Hết mảng mà chưa về 0: chỉ có <b>một đoạn</b>.", t.c ? "The array ends before zero: the tail <b>joins the piece before</b>." : "The array ends before zero: just <b>one piece</b>."] : ["Vẫn còn bit chung, đi tiếp.", "Some bit is still shared, go on."], { ...t, on: true, lines: t.cut ? [1, 2, 3] : [1, 2] })); if (!sm) push(2, ["Cắt ngay khi AND về 0", "Cut as soon as the AND is zero"], ["Phần đuôi còn lại gộp vào đoạn trước.", "A leftover tail joins the piece before."], { lines: [1, 2, 3] });
    end([`Nhiều nhất <b>${num(answer)}</b> đoạn.`, `At most <b>${numE(answer)}</b> piece${es(answer)}.`], ["Đi một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Muốn nhiều đoạn đạt điều kiện? <b>Cắt ngay khi vừa đạt</b>.", "Want many pieces that meet a condition? <b>Cut the moment it is met</b>."], { F, lines: [4] });
    return { answer, steps, A, B, sm, out: num(answer), outE: numE(answer), ans1: answer };
  },

  draw(st, g, { A, B, sm, out, outE, ans1 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const n = A.length, bit = (v, b) => (v >> (B - 1 - b)) & 1, gr = (L, i) => L.findIndex((e) => i >= e[0] && i <= e[1]); const lk = (i) => { if (st.F) return "g" + (gr(st.F, i) % 5); if (!st.on) return ""; if (i >= st.s && i <= st.i) return i === st.i ? (st.cut ? "g2!" : "g1!") : st.cut ? "g2" : "g1"; return i > st.i ? "" : "g3-"; }; const C = cells("a", A, (_, i) => lk(i), { max: 40, idx: false, h: 32 }); const M = Array.from({ length: B }, (_, b) => A.map((v) => bit(v, b))); const T = table("t", M, (v, b, i) => (st.on && i >= st.s && i <= st.i ? (v ? "ink" : "soft") : v ? "" : "-"), { max: 40, h: 22, size: 13 }); if (st.on) chips("z", [[`AND: ${st.cur}  (${st.cur.toString(2).padStart(B, "0")})`, `AND: ${st.cur}  (${st.cur.toString(2).padStart(B, "0")})`], [`số đoạn: ${st.c}`, `pieces: ${st.c}`]], (_, i) => (i ? "g3" : st.cut ? "g2!" : "g1"), { size: 14 }); else note("nn", ["dưới mỗi số là dạng nhị phân của nó", "below each number: its binary form"], { size: 12.5 }); }
    if (st.done) ans([`${out} đoạn`, `${outE} piece${ans1 === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
