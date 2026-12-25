const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1247, Minimum Swaps to Make Strings Equal. There are just two kinds of wrong columns. Two of the same kind are fixed by one swap; a last pair of different kinds takes two. Viewers play, pause, step or scrub, switch language, change speed and try random short x/y strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["xxxyx", "yyyxx"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["xy", "yx"] },
    ex1: { name: ["Chỉ một loại cột lệch", "Just one kind of wrong column"], input: ["xxyxxx", "yyyyxy"] },
    ex2: { name: ["Không thể", "Impossible"], input: ["xx", "xy"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), w = () => Array.from({ length: n }, () => "xy"[r(0, 1)]).join(""); return [w(), w()];
  },
  code: [
    ["xy = số cột x trên y,     yx = số cột y trên x          (cột đã giống thì bỏ qua)", "xy = columns with x over y,     yx = columns with y over x          (skip equal columns)"],
    ["xy + yx lẻ:     trả về −1", "xy + yx is odd:     return −1"],
    ["hai cột cùng loại:     1 lượt          → xy / 2 + yx / 2", "two columns of the same kind:     1 swap          → xy / 2 + yx / 2"],
    ["còn sót một cột mỗi loại:     thêm 2 lượt", "one of each kind is left over:     2 more swaps"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = a.length, XY = [], YX = []; for (let i = 0; i < n; i++) if (a[i] !== b[i]) (a[i] === "x" ? XY : YX).push(i); const p = XY.length, q = YX.length, bad = (p + q) % 2 === 1, answer = bad ? -1 : (p >> 1) + (q >> 1) + 2 * (p % 2), sm = n <= 11, S = [], cur = Array.from({ length: 2 * n }, (_, i) => i); const ch = (id) => (id < n ? a[id] : b[id - n]), sw = (c, d, k) => { const u = c, v = n + d; [cur[u], cur[v]] = [cur[v], cur[u]]; S.push({ c, d, k, pos: [...cur] }); }; if (!bad) { for (const L of [XY, YX]) for (let i = 0; i + 1 < L.length; i += 2) sw(L[i], L[i + 1], 0); if (p % 2) { const c = XY[p - 1], d = YX[q - 1]; sw(c, c, 1); sw(c, d, 2); } if (S.length !== answer) throw new Error("count"); for (let i = 0; i < n; i++) if (ch(cur[i]) !== ch(cur[n + i])) throw new Error("not equal"); } const id0 = Array.from({ length: 2 * n }, (_, i) => i);
    push(0, ["Làm cho hai chuỗi giống nhau", "Make the two strings equal"], ["Mỗi lượt đổi chỗ một chữ của chuỗi trên với một chữ của chuỗi dưới, <b>vị trí tuỳ ý</b>. Cần ít nhất mấy lượt?", "Each move swaps one letter of the top string with one of the bottom string, at <b>any positions</b>. How few moves?"], { pos: id0 });
    push(0, bad ? ["Không thể", "Impossible"] : [`Cần ${num(answer)} lượt`, `${numE(answer)} move${es(answer)}`], bad ? ["Trả về −1.", "Return −1."] : ["Chỉ những cột đang lệch mới cần sửa.", "Only the columns that differ need fixing."], { pos: id0 });
    push(1, ["Thử mọi cách đổi?", "Try every swap?"], [`Mỗi lượt có ${num(n)} × ${num(n)} = ${num(n * n)} cách đổi, đi vài lượt là quá nhiều. Hãy nhìn <b>từng cột</b>.`, `Each move has ${numE(n)} × ${numE(n)} = ${numE(n * n)} options, far too many after a few moves. Look at <b>columns</b> instead.`], { pos: id0 });
    push(2, [`Chỉ có hai loại cột lệch: ${num(p)} và ${num(q)}`, `Only two kinds of wrong column: ${numE(p)} and ${numE(q)}`], [`<b>${num(p)}</b> cột x trên y, <b>${num(q)}</b> cột y trên x. Cột đã giống thì để yên.`, `<b>${numE(p)}</b> with x over y, <b>${numE(q)}</b> with y over x. Equal columns stay as they are.`], { pos: id0, mk: 1, lines: [0] });
    if (bad) push(2, [`Tổng ${num(p + q)} là số lẻ: không thể`, `The total ${numE(p + q)} is odd: impossible`], ["Khi hai chuỗi giống nhau, số chữ x phải chẵn. Đổi chỗ không làm thay đổi số chữ x.", "Equal strings hold an even number of x in total, and swapping never changes that number."], { pos: id0, mk: 1, lines: [1] });
    else if (sm) { S.forEach((t, z) => push(2, [["Hai cột cùng loại: 1 lượt", "Two of the same kind: 1 swap"], ["Một cột mỗi loại: lật một cột trước", "One of each: flip one column first"], ["Giờ hai cột cùng loại: thêm 1 lượt", "Now they are the same kind: 1 more swap"]][t.k], [[`Đổi chữ trên của cột ${t.c} với chữ dưới của cột ${t.d}. Cả hai cột cùng xong.`, `Swap the top of column ${t.c} with the bottom of column ${t.d}. Both are fixed at once.`], [`Đổi trên với dưới ngay trong cột ${t.c}. Chưa cột nào xong, nhưng hai cột đã <b>cùng loại</b>.`, `Swap top and bottom inside column ${t.c}. Nothing is fixed yet, but both are now the <b>same kind</b>.`], [`Đổi chữ trên của cột ${t.c} với chữ dưới của cột ${t.d}.`, `Swap the top of column ${t.c} with the bottom of column ${t.d}.`]][t.k], { pos: t.pos, mk: 1, c: t.c, d: t.d, ct: z + 1, lines: [t.k ? 3 : 2] })); if (!S.length) push(2, ["Không có cột nào lệch", "No column differs"], ["Hai chuỗi đã giống nhau.", "The strings are equal already."], { pos: id0, mk: 1, ct: 0, lines: [2] }); } else push(2, ["Ghép từng cặp cùng loại", "Pair up the same kinds"], [`${num(p >> 1)} + ${num(q >> 1)}${p % 2 ? " + 2" : ""} = ${num(answer)}.`, `${numE(p >> 1)} + ${numE(q >> 1)}${p % 2 ? " + 2" : ""} = ${numE(answer)}.`], { pos: id0, lines: [2, 3] });
    end(bad ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> lượt.`, `At least <b>${numE(answer)}</b> move${es(answer)}.`], ["Đếm một lượt: <b>O(n)</b>.", "One counting pass: <b>O(n)</b>."], ["Vị trí không quan trọng thì gom theo <b>loại</b>. Một lượt sửa được nhiều nhất 2 cột, nên ghép cùng loại trước.", "When positions do not matter, group by <b>kind</b>. A move fixes at most 2 columns, so pair equal kinds first."], { pos: bad ? id0 : cur, mk: 1 });
    return { answer, steps, a: sm ? a : "", b: sm ? b : "", sm, bad, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { a, b, sm, bad, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("s", ["(chuỗi quá dài để vẽ)", "(the strings are too long to draw)"]); else { const n = a.length, u = Math.min(46, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y1 = y + 24, y2 = y1 + 58, ch = (k) => (k < n ? a[k] : b[k - n]), P = st.pos; for (let i = 0; i < n; i++) { const t = ch(P[i]), v = ch(P[n + i]), eq = t === v, on = st.c === i || st.d === i; if (st.mk) g.box("k" + i, X(i), (y1 + y2) / 2, u - 3, 112, { t: "", r: 9, c: eq ? "g2" : t === "x" ? "g1" : "g3", fill: "tint", on, layer: 0 }); g.text("e" + i, X(i), (y1 + y2) / 2, eq ? "=" : "≠", { size: 15, bold: true, c: eq ? "g2" : "red" }); } for (let id = 0; id < 2 * n; id++) { const at = P.indexOf(id), lo = at >= n, col = lo ? at - n : at; g.box("l" + id, X(col), lo ? y2 : y1, u - 13, 32, { t: ch(id), size: 17, bold: true, r: 8, c: ch(id) === "x" ? "ink" : "soft", fill: ch(id) === "x" ? "solid" : "pane", layer: 2 }); } y = y2 + 36; if (st.mk) { let p = 0, q = 0; for (let i = 0; i < n; i++) { const t = ch(P[i]), v = ch(P[n + i]); if (t !== v) t === "x" ? p++ : q++; } const L = [g.t(["x trên y: ", "x over y: "]) + p, g.t(["y trên x: ", "y over x: "]) + q]; if (st.ct != null) L.push(g.t(["lượt: ", "moves: "]) + st.ct); chips("lg", L, (v, i) => ["g1", "g3", "g0"][i], { size: 13.5, h: 26 }); } }
    if (st.done) ans(bad ? "−1" : [`${out} lượt`, `${outE} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
