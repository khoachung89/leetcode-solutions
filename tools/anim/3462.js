const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3462, Maximum Sum With at Most K Elements. In a row only its largest few can ever be worth taking, as many as its limit allows. Pour those into one pool, and the row limits can be forgotten. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 3, 7, 1], [8, 2, 6, 9], [4, 4, 1, 6]], [2, 1, 3], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[5, 3, 7], [8, 2, 6]], [2, 2], 3] },
    ex1: { name: ["Hàng lớn bị cấm", "The rich row is barred"], input: [[[0, 0], [0, 9]], [2, 0], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 4), g = arr(r(2, 4), () => arr(m, () => r(0, 20))), l = g.map(() => r(0, m)); return [g, l, r(0, l.reduce((a, b) => a + b, 0))];
  },
  code: [
    ["bể = rỗng", "pool = empty"],
    ["với mỗi hàng i:", "for each row i:"],
    ["    sắp xếp giảm dần,   lấy limits[i] số đầu cho vào bể", "    sort descending,   put the first limits[i] numbers in the pool"],
    ["sắp xếp bể giảm dần", "sort the pool descending"],
    ["trả về tổng của k số đầu", "return the sum of the first k"],
  ],

  record([A, L, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cd = [], pk = new Set(), G = []; A.forEach((q, i) => { const o = q.map((v, j) => [v, i, j]).sort((a, b) => b[0] - a[0]).slice(0, L[i]); G.push(o); cd.push(...o); }); const P = [...cd].sort((a, b) => b[0] - a[0]), W = P.slice(0, k); const answer = W.reduce((a, q) => a + q[0], 0), sm = A.length <= 5 && A[0].length <= 6, all = A.flatMap((q, i) => q.map((v, j) => [v, i, j])).sort((a, b) => b[0] - a[0]).slice(0, k), gs = all.reduce((a, q) => a + q[0], 0), key = (o) => o.map((q) => q[1] + "," + q[2]), S = (x) => (sm ? key(x) : []);
    push(0, [`Chọn nhiều nhất ${num(k)} ô`, `Choose at most ${numE(k)} cell${es(k)}`], ["Hàng i chỉ được góp tối đa <b>limits[i]</b> ô. Tổng phải lớn nhất.", "Row i may give at most <b>limits[i]</b> cells. Make the total as large as possible."], {});
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `Largest total: ${numE(answer)}`], ["Các số không âm nên cứ lấy đủ số ô.", "Numbers are never negative, so take as many as allowed."], { w: S(W) });
    push(1, [`Lấy thẳng ${num(k)} số lớn nhất?`, `Just take the ${numE(k)} largest?`], gs !== answer ? [`Được ${num(gs)} nhưng có hàng <b>góp quá giới hạn</b>.`, `That gives ${numE(gs)}, but some row <b>exceeds its limit</b>.`] : ["Lần này tình cờ hợp lệ, nhưng thường có hàng <b>góp quá giới hạn</b>.", "It happens to be valid here, but often a row <b>exceeds its limit</b>."], { bad: S(all) });
    push(2, ["Trong một hàng, chỉ số lớn mới đáng lấy", "In a row, only the large ones matter"], ["Lấy số nhỏ mà bỏ số lớn hơn cùng hàng thì <b>đổi lại</b> sẽ có lợi hơn.", "Taking a small one while leaving a larger one? <b>Swap them</b> and gain."], { lines: [0] });
    if (sm) A.forEach((q, i) => push(2, [`Hàng ${i}: ${num(L[i])} số lớn nhất`, `Row ${i}: the largest ${numE(L[i])}`], L[i] ? [`Đưa <b>${G[i].map((v) => num(v[0])).join("; ")}</b> vào bể.`, `Put <b>${G[i].map((v) => numE(v[0])).join("; ")}</b> in the pool.`] : ["Hàng này <b>không được góp</b> ô nào.", "This row <b>may give nothing</b>."], { r: i, c: G.slice(0, i + 1).flatMap(key), nw: key(G[i]), pool: G.slice(0, i + 1).flat().map((v) => [v[0], v[1]]), pn: G[i].length, lines: [1, 2] }));
    push(2, ["Sắp xếp bể chung", "Sort the pool"], ["Giới hạn từng hàng <b>đã tự thỏa mãn</b>, không cần nhớ nữa.", "The row limits <b>already hold</b>, so forget about them."], { c: S(cd), pool: sm ? P.map((v) => [v[0], v[1]]) : null, lines: [3] });
    push(2, k ? [`Lấy ${num(k)} số đầu`, `Take the first ${numE(k)}`] : ["k = 0: không lấy ô nào", "k = 0: take nothing"], k ? [`${W.slice(0, 12).map((v) => num(v[0])).join(" + ")}${k > 12 ? " + …" : ""} = <b>${num(answer)}</b>.`, `${W.slice(0, 12).map((v) => numE(v[0])).join(" + ")}${k > 12 ? " + …" : ""} = <b>${numE(answer)}</b>.`] : ["Tổng bằng 0.", "The total is 0."], { c: S(cd), w: S(W), pool: sm ? P.map((v) => [v[0], v[1]]) : null, tk: k, lines: [4] });
    end([`Tổng: <b>${num(answer)}</b>.`, `Total: <b>${numE(answer)}</b>.`], ["Chỉ có sắp xếp: <b>O(n · m · log(n · m))</b>.", "Just sorting: <b>O(n · m · log(n · m))</b>."], ["Ràng buộc theo từng nhóm? <b>Lọc trong nhóm trước</b>, rồi gộp lại.", "A limit per group? <b>Filter inside each group first</b>, then merge."], { c: S(cd), w: S(W), pool: sm ? P.map((v) => [v[0], v[1]]) : null, tk: k, lines: [4] });
    return { answer, steps, A, L, k, sm };
  },

  draw(st, g, { A, L, k, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const w = new Set(st.w || []), c = new Set(st.c || []), nw = new Set(st.nw || []), bd = new Set(st.bad || []), co = ["g0", "g1", "g3", "g4", "ink"]; table("t", A, (v, i, j) => { const q = i + "," + j; return bd.has(q) ? "red!" : w.has(q) ? "g2!" : nw.has(q) ? co[i % 5] + "!" : c.has(q) ? co[i % 5] : st.c || st.w || st.bad ? "-" : ""; }, { side: L.map((v) => [`tối đa ${v}`, `at most ${v}`]), sw: 72, max: 48, h: 33, size: 16 }); note("n", st.pool ? ["bể chung (màu theo hàng):", "the pool (colored by row):"] : ["bên trái: giới hạn của hàng", "on the left: each row's limit"], { size: 13 });
    if (st.pool) { const n0 = st.pool.length - (st.pn || 0); chips("p", st.pool.length ? st.pool.map((v) => v[0]) : [["trống", "empty"]], (_, i) => (!st.pool.length ? "-" : st.tk != null ? (i < st.tk ? "g2!" : "-") : co[st.pool[i][1] % 5] + (st.pn && i >= n0 ? "!" : "")), { size: 15 }); } }
    if (st.done) ans([`tổng ${answer}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
