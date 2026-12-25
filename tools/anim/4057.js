const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4057, Number of Intersecting Interval Pairs II. Two intervals that meet can overlap in many ways, but two that do not meet have only one shape: one ends before the other starts. Count those with a binary search and subtract. Viewers play, pause, step or scrub, switch language, change speed and try random intervals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 4], [3, 6], [6, 8], [2, 3], [9, 11], [7, 10]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 3], [3, 4]]] },
    ex1: { name: ["Rời nhau hết", "All apart"], input: [[[1, 2], [3, 4], [5, 6]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => { const a = r(0, 10); return [a, a + r(0, 4)]; })];
  },
  code: [
    ["đầu = các điểm bắt đầu, đã sắp xếp", "starts = all start points, sorted"],
    ["rời = 0", "apart = 0"],
    ["với mỗi đoạn [s, e]:", "for each interval [s, e]:"],
    ["    rời += số điểm trong đầu lớn hơn e      # tìm nhị phân", "    apart += how many starts are greater than e      # binary search"],
    ["return n·(n − 1)/2 − rời", "return n·(n − 1)/2 − apart"],
  ],

  record([I]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = I.length, S = I.map((q) => q[0]).sort((a, b) => a - b), ub = (v) => { let a = 0, b = n; while (a < b) { const m = (a + b) >> 1; if (S[m] > v) b = m; else a = m + 1; } return a; }; let ap = 0; const log = I.map(([s, e], i) => { const p = ub(e); ap += n - p; return { i, p, add: n - p, tot: ap }; }), all = n * (n - 1) / 2, answer = all - ap, hit = n < 12 ? I.flatMap((a, i) => I.map((b, j) => [i, j]).filter(([, j]) => j > i && a[1] >= I[j][0] && I[j][1] >= a[0]))[0] : undefined;
    push(0, ["Hai đoạn có chạm nhau không?", "Do two intervals meet?"], ["Đếm các cặp đoạn có <b>ít nhất một điểm chung</b>. Chạm nhau ở đầu mút cũng tính.", "Count the pairs of intervals with <b>at least one common point</b>. Touching at an endpoint counts."], { pair: hit });
    push(0, ["Có bao nhiêu cặp?", "How many pairs?"], [`<b>${num(answer)}</b> trong số ${num(all)} cặp.`, `<b>${numE(answer)}</b> of the ${numE(all)} pair${es(all)}.`], {});
    push(1, ["Thử mọi cặp?", "Test every pair?"], ["100.000 đoạn có gần <b>5 tỉ</b> cặp.", "100,000 intervals make almost <b>5 billion</b> pairs."], {});
    push(1, ["Đếm thẳng các cặp chạm nhau?", "Count the meeting pairs directly?"], ["Chạm nhau có nhiều kiểu: lồng nhau, chồng một phần, chạm mép. Dễ <b>đếm sót hoặc đếm hai lần</b>.", "They can meet in many ways: nested, partly overlapping, touching. It is easy to <b>miss or double count</b>."], { pair: hit });
    push(2, ["Rời nhau chỉ có một kiểu", "Being apart has one shape"], ["Một đoạn <b>kết thúc trước khi</b> đoạn kia bắt đầu. Mỗi cặp rời nhau chỉ có đúng một đoạn kết thúc trước, nên đếm từ phía nó là vừa đủ một lần.", "One interval <b>ends before</b> the other starts. In each such pair exactly one ends first, so counting from its side counts the pair once."], { lines: [1] });
    push(2, ["Sắp xếp các điểm bắt đầu", "Sort the start points"], ["Để hỏi nhanh: có bao nhiêu đoạn bắt đầu <b>sau</b> điểm e?", "So we can quickly ask: how many intervals start <b>after</b> point e?"], { s: true, lines: [0] });
    log.slice(0, 14).forEach((l) => push(2, [`Đoạn [${I[l.i]}]: ${l.add} đoạn ở hẳn bên phải`, `Interval [${I[l.i]}]: ${l.add} entirely to its right`], [`Có <b>${l.add}</b> điểm bắt đầu lớn hơn ${I[l.i][1]}. Số cặp rời nhau tới giờ: ${l.tot}.`, `<b>${l.add}</b> start${l.add === 1 ? " is" : "s are"} greater than ${I[l.i][1]}. Pairs apart so far: ${l.tot}.`], { s: true, l, lines: [2, 3] }));
    end([`${num(all)} − ${num(ap)} = <b>${num(answer)}</b> cặp.`, `${numE(all)} − ${numE(ap)} = <b>${numE(answer)}</b> pair${es(answer)}.`], ["Sắp xếp rồi mỗi đoạn một lần tìm nhị phân: <b>O(n log n)</b>.", "Sort, then one binary search per interval: <b>O(n log n)</b>."], ["Khi điều cần đếm có nhiều hình dạng, hãy <b>đếm phần ngược lại</b> rồi lấy tổng trừ đi.", "When what you count has many shapes, <b>count the opposite</b> and subtract."], { s: true, lines: [4] });
    return { answer, steps, I, S };
  },

  draw(st, g, { I, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const spans = (k, list, f = () => "", o = {}) => { const lo = o.lo ?? Math.min(...list.map((s) => s[0])), hi = Math.max(lo + 1, o.hi ?? Math.max(...list.map((s) => s[1]))), pad = o.pad || 20, ww = Math.min(o.w || W - 2 * pad, o.most || 620), x0 = (W - ww) / 2, X = (v) => x0 + (v - lo) / (hi - lo) * ww, h = o.h || 28, top = y, Y = (i) => top + (i + .5) * h; list.forEach(([a, b, t], i) => { const w = Math.max(12, X(b) - X(a)); g.box(k + i, (X(a) + X(b)) / 2, Y(i), w, h - 6, { t: t ?? "", size: 13, bold: true, r: 5, ...look(f(i)) }); }); y = top + list.length * h + 4; const base = y; g.line(k + "ax", x0, base, x0 + ww, base, { c: "line" }); const step = Math.max(1, Math.ceil((hi - lo) / Math.floor(ww / 26))); if (o.ticks !== false) { for (let v = lo; v <= hi; v += step) g.text(k + "t" + v, X(v), base + 11, v, { size: 12.5 }); y = base + 26; } else y += 6; return { X, Y, top, base, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const l = st.l, e = l && I[l.i][1]; const c = spans("i", I, (i) => (l ? (i === l.i ? "g0!" : I[i][0] > e ? "red" : "") : st.pair ? (st.pair.includes(i) ? "g2!" : "") : "g0"));
    if (l) g.line("e", c.X(e), 0, c.X(e), c.base, { c: "g0", dash: true, layer: 2, w: 2.5 });
    if (st.s) { note("sn", ["điểm bắt đầu, đã sắp xếp", "start points, sorted"]); cells("s", S, (v) => (l ? (v > e ? "red" : "") : ""), { idx: false, h: 32 }); }
    if (l) chips("t", [[`cặp rời nhau ${l.tot}`, `pairs apart ${l.tot}`]], () => "red");
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
