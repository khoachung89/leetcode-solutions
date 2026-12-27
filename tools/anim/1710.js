const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1710, Maximum Units on a Truck. Every box takes exactly one place on the truck, so each place should hold the most valuable box left. Sort the types by units per box, largest first, and load until the truck is full. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 2 to 4 box types.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 10], [2, 5], [4, 7], [3, 9]], 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 3], [2, 2], [3, 1]], 4] },
    ex1: { name: ["Xe còn chỗ trống", "Room to spare"], input: [[[1, 3], [3, 5]], 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => [r(1, 5), r(1, 12)]), r(4, 10)];
  },
  code: [
    "total = 0",
    "for count, units in sorted(boxTypes, key=lambda b: -b[1]):",
    "    take = min(count, truckSize)",
    "    total += take * units",
    "    truckSize -= take",
    "    if truckSize == 0: break",
    "return total",
  ],

  record([B, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = B.length, order = B.map((_, i) => i).sort((a, b) => B[b][1] - B[a][1] || a - b), S = []; let left = T, answer = 0;
    for (const i of order) { const take = Math.min(B[i][0], left); answer += take * B[i][1]; left -= take; S.push({ i, take, left, sum: answer }); if (!left) break; }
    let plain = 0; { let rest = T; const cnt = Array(1001).fill(0); for (const [c, u] of B) cnt[u] += c; for (let u = 1000; u > 0; u--) for (let k = Math.min(cnt[u], rest); k > 0; k--) { plain += u; rest--; } }
    if (plain !== answer) throw new Error("greedy differs");
    let given = 0, room = T; const gs = []; B.forEach(([c, u], i) => { const t = Math.min(c, room); given += t * u; room -= t; for (let k = 0; k < t && gs.length < 40; k++) gs.push(i); });
    const sm = T <= 40 && n <= 8, load = []; if (sm) for (const q of S) for (let k = 0; k < q.take; k++) load.push(q.i);
    const id = B.map((_, i) => i), all = load.length, total = B.reduce((s, b) => s + b[0], 0);
    push(0, [`Xe chở được ${num(T)} hộp`, `The truck takes ${numE(T)} box${T === 1 ? "" : "es"}`], ["Mỗi loại có một số hộp, và mỗi hộp chứa một số <b>đơn vị</b> hàng. Chở sao cho được nhiều đơn vị nhất.", "Each type has some boxes, and every box holds a number of <b>units</b>. Load the most units possible."], { ord: id, L: [] });
    push(0, [`Đáp án: ${num(answer)} đơn vị`, `The answer: ${numE(answer)} unit${es(answer)}`], left ? [`Chở hết mọi hộp mà vẫn thừa ${num(left)} chỗ.`, `Every box fits, with ${numE(left)} place${es(left)} to spare.`] : ["Số trong mỗi ô của xe là số đơn vị của hộp nằm ở đó.", "The number in each place is the units of the box standing there."], { ord: id, L: load });
    push(1, ["Chất theo thứ tự đề cho?", "Load them in the given order?"], given < answer ? [`Chỉ được <b>${num(given)}</b>, kém ${num(answer - given)}: hộp ít hàng đã <b>chiếm chỗ</b> của hộp nhiều hàng.`, `That gives just <b>${numE(given)}</b>, ${numE(answer - given)} fewer: poor boxes <b>took the places</b> of better ones.`] : ["Ở đây vẫn đủ, nhưng khi xe chật thì hộp ít hàng có thể <b>chiếm chỗ</b> của hộp nhiều hàng.", "It is enough here, but on a tight truck poor boxes can <b>take the places</b> of better ones."], { ord: id, L: gs, trap: given < answer });
    push(1, ["Hộp nào cũng tốn đúng một chỗ", "Every box costs exactly one place"], ["Vậy mỗi chỗ nên dành cho hộp <b>nhiều đơn vị nhất còn lại</b>. Đổi một hộp kém lấy hộp tốt hơn không bao giờ thiệt.", "So give each place to the box with <b>the most units left</b>. Swapping a poor box for a better one never hurts."], { ord: id, L: [] });
    push(2, ["Xếp loại nhiều đơn vị lên trước", "Sort by units per box, most first"], ["Chỉ nhìn số đơn vị <b>mỗi hộp</b>, không nhìn số hộp.", "Look only at units <b>per box</b>, not at how many boxes there are."], { ord: order, L: [], sum: 0, lines: [0, 1] });
    let put = 0;
    if (sm) S.forEach((q, t) => { const [c, u] = B[q.i]; put += q.take; push(2, [`Lấy ${q.take} hộp loại ${num(u)}: +${num(q.take * u)}`, `Take ${q.take} box${q.take === 1 ? "" : "es"} of ${numE(u)}: +${numE(q.take * u)}`], q.take < c ? [`Có ${num(c)} hộp nhưng xe chỉ còn ${q.take} chỗ. Đầy xe, <b>dừng</b>.`, `There ${c === 1 ? "is" : "are"} ${numE(c)}, but only ${q.take} place${es(q.take)} ${q.take === 1 ? "is" : "are"} left. The truck is full: <b>stop</b>.`] : q.left ? [`Lấy hết loại này. Còn <b>${q.left}</b> chỗ.`, `All of this type. <b>${q.left}</b> place${es(q.left)} left.`] : ["Vừa đầy xe, <b>dừng</b>.", "The truck is exactly full: <b>stop</b>."], { ord: order, L: load.slice(0, put), i: q.i, tk: S.slice(0, t + 1).map((s) => [s.i, s.take]), sum: q.sum, lines: q.left ? [1, 2, 3, 4] : [1, 2, 3, 4, 5] }); }); else push(2, ["Chất lần lượt từng loại", "Load type after type"], [`${num(n)} loại.`, `${numE(n)} type${es(n)}.`], { ord: order, L: [], lines: [1, 2, 3, 4] });
    end([`Chở được <b>${num(answer)}</b> đơn vị.`, `The truck carries <b>${numE(answer)}</b> unit${es(answer)}.`], ["Tốn nhất là sắp xếp: <b>O(n log n)</b>. Chất hàng chỉ một lượt.", "Sorting costs the most: <b>O(n log n)</b>. Loading is one pass."], ["Món nào cũng <b>tốn như nhau</b> thì cứ lấy món giá trị nhất trước. Nếu cân nặng khác nhau thì là bài cái túi, tham lam có thể sai.", "If every item <b>costs the same</b>, take the most valuable first. With different weights it becomes a knapsack, and greedy can fail."], { ord: order, L: load, tk: S.map((s) => [s.i, s.take]), sum: answer, lines: [6] });
    return { answer, steps, B, T, sm, as: [num(answer), numE(answer)], nm: B.map(([c, u]) => [`${num(c)} hộp × ${num(u)} đơn vị`, `${numE(c)} box${c === 1 ? "" : "es"} × ${numE(u)} unit${es(u)}`]) };
  },

  draw(st, g, { B, T, sm, as, nm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều hộp để vẽ)", "(too many boxes to draw)"]);
    else {
      const PAL = ["g0", "g3", "g4", "g1", "g0", "g3", "g4", "g1"], tk = new Map(st.tk || []), bw = 184, x0 = W / 2 - 46;
      st.ord.forEach((i, p) => { const yy = y + 20 + p * 36; g.box("ty" + i, x0, yy, bw, 30, { t: nm[i], size: 14.5, bold: true, r: 7, ...look(PAL[i] + (st.i === i ? "!" : st.tk && !tk.has(i) ? "-" : "")) }); if (tk.has(i)) g.text("tk" + i, x0 + bw / 2 + 10, yy, g.t(["lấy ", "take "]) + tk.get(i) + ": +" + tk.get(i) * B[i][1], { size: 14, bold: true, a: "start", c: st.i === i ? "g2" : "ink" }); });
      y += B.length * 36 + 10;
      note("tr", [`trên xe: ${st.L.length} / ${T} chỗ`, `on the truck: ${st.L.length} of ${T} places`], { size: 14, bold: true, c: "ink" });
      cells("s", Array.from({ length: T }, (_, j) => (j < st.L.length ? String(B[st.L[j]][1]) : "")), (v, j) => (v === "" ? "line~" : PAL[st.L[j]] + (st.i === st.L[j] ? "#" : "")), { idx: false, max: 42, h: 36 });
      const now = st.L.reduce((s, i) => s + B[i][1], 0);
      note("sm", st.L.length || st.sum !== undefined ? [`tổng: ${now} đơn vị`, `total: ${now} unit${now === 1 ? "" : "s"}`] : [" ", " "], { size: 15.5, bold: true, c: st.trap ? "red" : "g2" });
    }
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
