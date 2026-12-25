const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2615, Sum of Distances. Group the positions of each value. Inside a group everything on the left has a smaller position and everything on the right a larger one, so the distances come from two sums and two counts, not from every pair. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with repeats.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 2, 2, 3, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 1, 1, 2]] },
    ex1: { name: ["Tất cả giống nhau", "All the same"], input: [[4, 4, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => r(1, 3))];
  },
  code: [
    ["gom các vị trí theo giá trị          (mỗi nhóm đã tăng dần)", "group positions by value          (each group is already sorted)"],
    ["với mỗi nhóm:   T = tổng nhóm,     L = 0", "for each group:   T = its sum,     L = 0"],
    ["    với i là vị trí thứ t (từ 0) trong m vị trí:", "    for i, number t (from 0) of its m positions:"],
    ["        trái = i × t − L", "        left = i × t − L"],
    ["        phải = (T − L − i) − i × (m − t − 1)", "        right = (T − L − i) − i × (m − t − 1)"],
    ["        đáp án[i] = trái + phải,     L += i", "        answer[i] = left + right,     L += i"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11 && A.every((v) => v < 1000), Gp = new Map(), answer = Array(n).fill(0); A.forEach((v, i) => { if (!Gp.has(v)) Gp.set(v, []); Gp.get(v).push(i); }); const T = []; for (const [v, ix] of Gp) { const t0 = ix.reduce((a, b) => a + b, 0), m = ix.length; let L = 0; ix.forEach((i, t) => { const a = i * t - L, b = t0 - L - i - i * (m - t - 1); answer[i] = a + b; if (sm) T.push({ v, i, t, m, L, R: t0 - L - i, a, b, ix, one: m === 1 }); L += i; }); } let pairs = 0; for (const ix of Gp.values()) pairs += ix.length * (ix.length - 1);
    push(0, ["Cách các số giống mình bao xa?", "How far are the equal numbers?"], ["Với mỗi vị trí, cộng <b>khoảng cách</b> tới mọi vị trí khác có cùng giá trị.", "For each position, add up the <b>distances</b> to all others holding the same value."], {});
    push(0, ["Mỗi vị trí một tổng", "One sum per position"], sm ? [`Đáp án: <b>${answer.join(", ")}</b>.`, `The answer: <b>${answer.join(", ")}</b>.`] : ["Số chỉ có một mình thì nhận 0.", "A number that is alone gets 0."], { k: 999, all: true });
    push(1, ["Xét từng cặp giống nhau?", "Go over each equal pair?"], [`Ở đây là <b>${num(pairs)}</b> lần tính. Nếu cả mảng giống nhau thì tới <b>n²</b>.`, `Here that is <b>${numE(pairs)}</b> computation${es(pairs)}. If all are equal it reaches <b>n²</b>.`], {});
    push(2, ["Gom vị trí theo giá trị", "Group positions by value"], ["Trong một nhóm, ai đứng bên trái, ai đứng bên phải <b>đã rõ</b>. Khoảng cách chỉ còn là phép trừ.", "In a group it is <b>clear</b> who is on the left or right. A distance is then plain subtraction."], { grp: true, k: 0, lines: [0, 1] });
    if (sm) { let q = 0; T.forEach((t) => { q++; if (t.one) return push(2, [`Vị trí ${t.i}: số ${t.v} có một mình`, `Position ${t.i}: ${t.v} is alone`], ["Không có ai giống nó: <b>0</b>.", "Nothing equals it: <b>0</b>."], { ...t, k: q, lines: [2, 5] }); push(2, [`Vị trí ${t.i}: ${t.a} + ${t.b} = ${t.a + t.b}`, `Position ${t.i}: ${t.a} + ${t.b} = ${t.a + t.b}`], [`Trái: ${t.i} × ${t.t} − ${t.L} = <b>${t.a}</b>. Phải: ${t.R} − ${t.i} × ${t.m - t.t - 1} = <b>${t.b}</b>.`, `Left: ${t.i} × ${t.t} − ${t.L} = <b>${t.a}</b>. Right: ${t.R} − ${t.i} × ${t.m - t.t - 1} = <b>${t.b}</b>.`], { ...t, k: q, lines: [2, 3, 4, 5] }); }); } else push(2, ["Đi qua từng nhóm", "Go through each group"], ["Mỗi vị trí vài phép tính.", "A few operations per position."], { lines: [1, 2, 3, 4, 5] });
    end(sm ? [`Đáp án: <b>${answer.join(", ")}</b>.`, `The answer: <b>${answer.join(", ")}</b>.`] : ["Mọi vị trí đã có tổng.", "Every position has its sum."], ["Mỗi vị trí O(1): <b>O(n)</b>.", "O(1) per position: <b>O(n)</b>."], ["Tổng của |i − j|? <b>Sắp thứ tự</b> để bỏ dấu trị tuyệt đối, rồi dùng tổng dồn.", "A sum of |i − j|? <b>Order</b> them to drop the absolute value, then use running sums."], { k: 999, all: true });
    return { answer, steps, A, n, sm, answer, od: T.map((t) => t.i), vs: [...Gp.keys()] };
  },

  draw(st, g, { A, n, sm, answer, od, vs }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { y += 40; const top = y, kd = ["g0", "g3", "g4", "g1", "g2"], cv = (i) => kd[vs.indexOf(A[i]) % 5], dn = new Set(st.k == null ? [] : od.slice(0, st.k)), C = cells("a", A, (_, i) => (st.i != null ? (A[i] === st.v ? cv(i) + (i === st.i ? "!" : "") : "-") : st.grp || st.all ? cv(i) : ""), { max: 42 }); if (st.i != null) st.ix.forEach((j) => { if (j !== st.i) { const d = Math.abs(j - st.i); g.line("l" + j, C.X(st.i), top - 2, C.X(j), top - 2, { c: j < st.i ? "g0" : "g1", w: 2.6, bend: (j > st.i ? 1 : -1) * Math.min(34, 9 + 5 * d), arrow: true }); } }); table("r", [A.map((_, i) => (dn.has(i) ? answer[i] : ""))], (v, _, i) => (v === "" ? "~" : i === st.i ? "g2!" : "g2"), { max: 42, h: 30, size: 15 }); if (st.i != null && !st.one) chips("z", [[`trái: ${st.a}`, `left: ${st.a}`], [`phải: ${st.b}`, `right: ${st.b}`], [`nhóm: ${st.ix.join(", ")}`, `group: ${st.ix.join(", ")}`]], (_, i) => ["g0", "g1", ""][i], { size: 13 }); else note("n", ["hàng dưới: tổng khoảng cách", "bottom row: sums of distances"], { size: 12.5 }); }
    if (st.done) ans(sm ? answer.join(", ") : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
