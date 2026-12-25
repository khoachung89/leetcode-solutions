const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2735, Collecting Chocolates. Fix the number of rotations k. Each type then passes k + 1 cells and is bought at the cheapest of them. In the table every row is one type, every column one more rotation, and the row minimum is kept. Viewers play, pause, step or scrub, switch language, change speed and try random three to six prices and a small rotation fee.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 2, 14, 11, 6], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[20, 1, 15], 5] },
    ex1: { name: ["Phí xoay quá đắt", "Rotating costs too much"], input: [[1, 2, 3], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(1, 20)), r(1, 8)];
  },
  code: [
    ["rẻ[i] = nums[i],     đáp án = tổng rẻ[]          (không xoay)", "cheap[i] = nums[i],     answer = sum of cheap[]          (no rotation)"],
    ["với k = 1, 2, …, n − 1 lần xoay:", "for k = 1, 2, …, n − 1 rotations:"],
    ["    loại i giờ nằm ở ô (i + k) mod n:   rẻ[i] = min(rẻ[i],   nums[(i + k) mod n])", "    type i now sits at cell (i + k) mod n:   cheap[i] = min(cheap[i],   nums[(i + k) mod n])"],
    ["    đáp án = min(đáp án,   k × x + tổng rẻ[])", "    answer = min(answer,   k × x + sum of cheap[])"],
    ["trả về đáp án", "return answer"],
  ],

  record([A, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 6 && A.every((v) => v < 1000) && x < 1000, B = [...A], C = [], T = []; let answer = Infinity, w = 0; const at = A.map(() => 0), all = []; for (let k = 0; k < n; k++) { let ch = 0; for (let i = 0; i < n; i++) { const p = A[(i + k) % n]; if (p < B[i]) { B[i] = p; at[i] = k; ch++; } } const s = B.reduce((a, b) => a + b, 0), c = s + k * x, up = c < answer; if (up) { answer = c; w = k; } if (sm) { C.push(c); all.push([...at]); T.push({ k, s, c, up, ch, at: [...at], C: [...C], b: answer }); } } const s0 = A.reduce((a, b) => a + b, 0);
    push(0, ["Mua đủ mỗi loại một viên, rẻ nhất", "Buy one of every type, cheaply"], [`Mua ở giá của ô đang đứng. Trả <b>${num(x)}</b> thì mọi loại <b>dịch sang ô kế tiếp</b> trên vòng.`, `Pay the price of the current cell. For <b>${numE(x)}</b> every type <b>moves to the next cell</b> of the circle.`], {});
    push(0, [`Rẻ nhất là ${num(answer)}`, `The cheapest is ${numE(answer)}`], [`Xoay <b>${num(w)}</b> lần.`, `With <b>${numE(w)}</b> rotation${es(w)}.`], sm ? { k: w, at: all[w], fin: true } : {});
    push(1, ["Mua ngay hết, khỏi xoay?", "Buy everything at once?"], s0 > answer ? [`Tốn <b>${num(s0)}</b>, đắt hơn ${num(answer)}.`, `That costs <b>${numE(s0)}</b>, more than ${numE(answer)}.`] : ["Ở đây thì đúng là rẻ nhất, vì phí xoay quá đắt.", "Here that is right, since rotating is too dear."], {});
    push(2, ["Chỉ số lần xoay là đáng kể", "Only the number of rotations matters"], ["Xoay k lần thì mỗi loại đi qua <b>k + 1 ô</b>, và mua lúc nó đứng ở <b>ô rẻ nhất</b>.", "With k rotations each type visits <b>k + 1 cells</b> and is bought at the <b>cheapest</b>."], sm ? { k: 0, at: A.map(() => 0), lines: [0, 1] } : { lines: [0, 1] });
    T.forEach((t) => push(2, [`k = ${t.k}: tổng ${t.c}`, `k = ${t.k}: total ${t.c}`], [`${t.k ? `${t.ch ? `${t.ch} loại rẻ hơn` : "Không loại nào rẻ hơn"}. ` : ""}${t.k} × ${x} + ${t.s} = <b>${t.c}</b>${t.up ? ", rẻ nhất đến giờ" : ""}.`, `${t.k ? `${t.ch ? `${t.ch} type${es(t.ch)} got cheaper` : "Nothing got cheaper"}. ` : ""}${t.k} × ${x} + ${t.s} = <b>${t.c}</b>${t.up ? ", the cheapest so far" : ""}.`], { ...t, on: true, lines: t.k ? [1, 2, 3] : [0] })); if (!sm) push(2, ["Tăng dần số lần xoay", "Raise the number of rotations"], ["Mỗi lần thêm đúng một ô mới cho mỗi loại.", "Each adds one new cell per type."], { lines: [1, 2, 3] });
    end([`Rẻ nhất: <b>${num(answer)}</b>.`, `The cheapest: <b>${numE(answer)}</b>.`], ["n giá trị k, mỗi lần n loại: <b>O(n²)</b>.", "n values of k, n types each: <b>O(n²)</b>."], ["Hai việc xen kẽ rối rắm? <b>Cố định số lần làm việc này</b>, việc kia tự tối ưu.", "Two actions interleave? <b>Fix how often one is done</b> and optimise the other."], sm ? { k: w, at: all[w], fin: true, lines: [4] } : { lines: [4] });
    return { answer, steps, A, x, sm, n, out: num(answer), outE: numE(answer), xv: num(x), xE: numE(x) };
  },

  draw(st, g, { A, x, sm, n, out, outE, xv, xE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { if (st.k == null) { cells("a", A, () => "g0", { max: 46 }); note("nn", [`giá từng ô trên vòng tròn, phí xoay ${xv}`, `cell prices on the circle, rotation fee ${xE}`], { size: 12.5 }); } else { table("t", A.map((_, i) => A.map((_, k) => (k <= st.k ? A[(i + k) % n] : ""))), (v, i, k) => (v === "" ? "~" : k === st.at[i] ? "g2!" : k === st.k && !st.fin ? "g1" : "-"), { side: A.map((_, i) => [`loại ${i}`, `type ${i}`]), top: A.map((_, k) => `k=${k}`), sw: 52, max: 46, h: 27, size: 14 }); if (st.C) { y -= 4; table("c", [A.map((_, k) => (k < st.C.length ? st.C[k] : ""))], (v, _, k) => (v === "" ? "~" : k === st.k ? (st.up ? "g3!" : "g3") : ""), { side: [["tổng", "total"]], sw: 52, max: 46, h: 27, size: 14 }); } note("nn", ["lục: giá rẻ nhất đã gặp của mỗi loại", "green: cheapest price seen for each type"], { size: 12.5 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
