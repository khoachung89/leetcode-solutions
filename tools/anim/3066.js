const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3066, Minimum Operations to Exceed Threshold Value II. Each operation takes the two smallest numbers and puts back a new one that may still be too small. A min heap gives the two smallest again and again without sorting. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and a threshold.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 5, 2, 9, 3, 4], 12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 11, 10, 1, 3], 10] },
    ex1: { name: ["Đã đạt sẵn", "Already reached"], input: [[5, 6, 7], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(4, 25), A = arr(r(3, 7), () => r(1, 12)); if (!A.some((v) => v >= k)) A[0] = k + r(0, 5); return [A, k];
  },
  code: [
    ["heap = mọi số          (số nhỏ nhất luôn ở đỉnh),     thao tác = 0", "heap = all numbers          (the smallest is always on top),     ops = 0"],
    ["chừng nào đỉnh < k:", "while the top < k:"],
    ["    lấy ra x,     rồi lấy ra y          (x ≤ y)", "    take out x,     then take out y          (x ≤ y)"],
    ["    bỏ vào 2x + y,     thao tác += 1", "    put in 2x + y,     ops += 1"],
    ["trả về thao tác", "return ops"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 1000), H = [], T = []; const up = (i) => { while (i) { const p = (i - 1) >> 1; if (H[p] <= H[i]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } return i; }, add = (v) => { H.push(v); return up(H.length - 1); }, pop = () => { const t = H[0], z = H.pop(); if (H.length) { H[0] = z; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1] < H[c]) c++; if (H[i] <= H[c]) break; [H[i], H[c]] = [H[c], H[i]]; i = c; } } return t; }; A.forEach(add); const H0 = [...H]; let answer = 0; while (H[0] < k) { const b = [...H], x = pop(), y = pop(), v = 2 * x + y, at = add(v); answer++; if (sm) T.push({ x, y, v, H: [...H], at, b, c: answer }); }
    push(0, [`Đưa mọi số lên ít nhất ${num(k)}`, `Bring every number to at least ${numE(k)}`], ["Một thao tác: bỏ <b>hai số nhỏ nhất</b> x ≤ y, thêm số <b>2x + y</b>.", "One operation: remove the <b>two smallest</b> x ≤ y and add <b>2x + y</b>."], {});
    push(0, [`Cần ${num(answer)} thao tác`, `It takes ${numE(answer)} operation${es(answer)}`], answer ? [`Còn lại ${num(n - answer)} số, số nào cũng đạt.`, `${numE(n - answer)} number${es(n - answer)} ${n - answer === 1 ? "is" : "are"} left, all big enough.`] : ["Mọi số đã đạt sẵn.", "Every number is already big enough."], { F: true });
    push(1, ["Sắp xếp một lần rồi đi dọc?", "Sort once and walk along?"], T.length && T[0].v < k ? [`Số mới ${T[0].v} vẫn dưới ${k}: nó phải <b>quay lại hàng</b>, thứ tự cũ hỏng.`, `The new number ${T[0].v} is still below ${k}: it <b>rejoins the line</b> and the order breaks.`] : ["Số mới có thể vẫn quá nhỏ và <b>quay lại hàng</b>, thứ tự cũ hỏng.", "A new number may still be too small and <b>rejoin the line</b>, breaking the order."], {});
    push(2, ["Heap: số nhỏ nhất ở đỉnh", "A heap: the smallest on top"], ["Mỗi cha không lớn hơn con. Lấy ra hay bỏ vào chỉ tốn <b>O(log n)</b>.", "No parent exceeds its children. Taking out or putting in costs <b>O(log n)</b>."], { H: sm ? H0 : null, c: 0, lines: [0] });
    T.forEach((t) => { push(2, [`Lấy ra ${t.x} và ${t.y}`, `Take out ${t.x} and ${t.y}`], [`Đỉnh ${t.x} < ${k}. Số nhỏ thứ hai là <b>${t.y}</b>.`, `The top ${t.x} < ${k}. The second smallest is <b>${t.y}</b>.`], { H: t.b, two: [t.x, t.y], c: t.c - 1, lines: [1, 2] }); push(2, [`Bỏ vào 2 · ${t.x} + ${t.y} = ${t.v}`, `Put in 2 · ${t.x} + ${t.y} = ${t.v}`], t.v < k ? [`Vẫn dưới ${k}, sẽ được <b>lấy ra lại</b> sau.`, `Still below ${k}, so it <b>comes out again</b> later.`] : [`Đã đạt ${k}.`, `It reaches ${k}.`], { H: t.H, at: t.at, eq: [t.x, t.y, t.v], c: t.c, lines: [3] }); });
    if (!sm) push(2, ["Lặp tới khi đỉnh đạt k", "Repeat until the top reaches k"], ["Mỗi thao tác bớt đi một số.", "Each operation removes one number."], { lines: [1, 2, 3] }); else push(2, [`Đỉnh là ${H[0]} ≥ ${k}: dừng`, `The top is ${H[0]} ≥ ${k}: stop`], ["Số nhỏ nhất đã đạt thì <b>mọi số</b> đều đạt.", "If the smallest is big enough, <b>all</b> are."], { H: [...H], ok: true, c: answer, lines: [1] });
    end([`Cần <b>${num(answer)}</b> thao tác.`, `It takes <b>${numE(answer)}</b> operation${es(answer)}.`], ["Nhiều nhất n − 1 thao tác: <b>O(n log n)</b>.", "At most n − 1 operations: <b>O(n log n)</b>."], ["Liên tục cần <b>số nhỏ nhất</b> trong khi dãy thay đổi? Dùng heap.", "Need the <b>smallest</b> again and again while things change? Use a heap."], { H: sm ? [...H] : null, ok: true, c: answer, lines: [4] });
    return { answer, steps, A, k, sm, F: [...H].sort((a, b) => a - b), out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, k, sm, F, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(array too long to draw)"]); else { if (!st.H) { cells("a", st.F ? F : A, (v) => (v < k ? "red" : "g2"), { max: 46 }); } else { const H = st.H; let i2 = -1; if (st.two) H.forEach((v, i) => { if (i && v === st.two[1] && i2 < 0) i2 = i; }); tree("h", H.map((_, i) => (i ? (i - 1) >> 1 : -1)), (i) => (st.two && (i === 0 || i === i2) ? "g1!" : st.at === i ? "g3!" : H[i] >= k ? "g2" : ""), { t: (i) => H[i], r: 18, dy: 50, gap: 66 }); if (st.two) chips("w", [`x = ${st.two[0]}`, `y = ${st.two[1]}`], () => "g1", { size: 15 }); if (st.eq) chips("w", [`2 · ${st.eq[0]} + ${st.eq[1]} = ${st.eq[2]}`], () => "g3", { size: 15 }); } chips("z", [[`k = ${k}`, `k = ${k}`], ...(st.c != null ? [[`thao tác: ${st.c}`, `operations: ${st.c}`]] : [])], (_, i) => (i ? "g4" : "soft"), { size: 13 }); }
    if (st.done) ans([`${out} thao tác`, `${outE} ${one ? "operation" : "operations"}`]);
    g.text("floor", 0, y, "");
  },
};
