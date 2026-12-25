const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1386, Cinema Seat Allocation. A group of four fits only in seats 2 to 5, 4 to 7 or 6 to 9. Rows nobody has booked always hold two groups, so only the booked rows are looked at. Viewers play, pause, step or scrub, switch language, change speed and try random small cinemas.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [[1, 2], [1, 3], [1, 8], [2, 6], [4, 5], [4, 7], [5, 1], [5, 10]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, [[1, 2], [1, 3], [1, 8], [2, 6], [3, 1], [3, 10]]] },
    ex1: { name: ["Một tỉ hàng ghế", "A billion rows"], input: [1000000000, [[7, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 5), S = {}, o = []; for (let q = r(1, Math.min(10 * n, 9)); q--;) { const a = r(1, n), b = r(1, 10); if (!S[a + "," + b]) { S[a + "," + b] = 1; o.push([a, b]); } } return [n, o];
  },
  code: [
    ["ghi các ghế đã đặt theo từng hàng          (mỗi hàng một dãy 10 bit)", "note the booked seats per row          (10 bits for each row)"],
    ["tổng = 2 · (n − số hàng có ghế đặt)", "total = 2 · (n − rows with a booking)"],
    ["mỗi hàng có ghế đặt:", "for each row with a booking:"],
    ["    2–5 và 6–9 đều trống:     tổng + 2", "    2–5 and 6–9 both free:     total + 2"],
    ["    không thì 2–5, 4–7 hay 6–9 trống:     tổng + 1", "    else 2–5, 4–7 or 6–9 free:     total + 1"],
    ["trả về tổng", "return total"],
  ],

  record([n, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(); for (const [a, b] of B) { if (!M.has(a)) M.set(a, new Set()); M.get(a).add(b); } const R = [...M].sort((x, y) => x[0] - y[0]).map(([a, s]) => { const f = (l) => ![0, 1, 2, 3].some((d) => s.has(l + d)), L = f(2), C = f(4), Q = f(6); return { a, s: [...s], F: L && Q ? [2, 6] : L ? [2] : C ? [4] : Q ? [6] : [], L, C, Q }; }); const fr = n - R.length; let answer = 2 * fr; const base = answer; R.forEach((x) => { answer += x.F.length; x.t = answer; }); const sm = R.length <= 5;
    push(0, ["Xếp nhiều nhóm bốn người nhất", "Seat as many groups of four as possible"], [`Rạp có <b>${num(n)}</b> hàng, mỗi hàng 10 ghế, lối đi sau ghế 3 và ghế 7. Bốn người ngồi liền trong một hàng; lối đi chỉ được chia nhóm <b>đúng ở giữa</b> (2 và 2).`, `There ${n === 1 ? "is" : "are"} <b>${numE(n)}</b> row${es(n)} of 10 seats, with aisles after seats 3 and 7. A group sits together in one row; an aisle may split it only <b>right in the middle</b> (2 and 2).`], { k: 0 });
    push(0, [`${num(answer)} nhóm`, `${numE(answer)} group${es(answer)}`], ["Ô xám là ghế đã có người đặt.", "Gray cells are booked seats."], { k: R.length });
    push(1, ["Duyệt từng hàng, từng ghế?", "Go through every row and seat?"], ["Rạp có thể có <b>1 tỉ hàng</b>, trong khi chỉ tối đa 10.000 ghế đã đặt. Hầu hết các hàng đều trống.", "There may be <b>1 billion rows</b> but at most 10,000 bookings. Nearly all rows are empty."], { k: 0 });
    push(2, ["Chỉ có ba chỗ ngồi được", "Only three places fit a group"], ["Vì lối đi, một nhóm chỉ ngồi được ở ghế <b>2–5</b>, <b>4–7</b> hoặc <b>6–9</b>. Ghế 1 và 10 không bao giờ dùng tới.", "Because of the aisles a group fits only in seats <b>2–5</b>, <b>4–7</b> or <b>6–9</b>. Seats 1 and 10 are never used."], { k: 0, pl: 1, lines: [0] });
    push(2, fr ? [`${num(fr)} hàng chưa ai đặt: ${num(base)} nhóm`, `${numE(fr)} row${es(fr)} without bookings: ${numE(base)} groups`] : ["Hàng nào cũng có người đặt", "Every row has a booking"], ["Hàng trống luôn xếp được <b>2 nhóm</b> (2–5 và 6–9). Chỉ cần một phép nhân.", "An empty row always holds <b>2 groups</b> (2–5 and 6–9). One multiplication does it."], { k: 0, b0: 1, t: base, lines: [1] });
    if (sm) R.forEach((x, i) => push(2, [`Hàng ${num(x.a)}: ${x.F.length} nhóm`, `Row ${numE(x.a)}: ${x.F.length} group${es(x.F.length)}`], x.F.length === 2 ? ["2–5 và 6–9 đều trống.", "2–5 and 6–9 are both free."] : x.F.length ? [`Chỉ xếp được một nhóm, ở ghế <b>${x.F[0]}–${x.F[0] + 3}</b>.`, `Only one group fits, in seats <b>${x.F[0]}–${x.F[0] + 3}</b>.`] : ["Cả ba chỗ đều có ghế bị đặt.", "All three places have a booked seat."], { k: i + 1, i, b0: 1, t: x.t, lines: [2, x.F.length === 2 ? 3 : 4] })); else push(2, ["Xét từng hàng có ghế đặt", "Check each booked row"], ["Mỗi hàng chỉ thử ba chỗ.", "Three places to try in each."], { k: 0, b0: 1, t: base, lines: [2, 3, 4] });
    end([`<b>${num(answer)}</b> nhóm.`, `<b>${numE(answer)}</b> group${es(answer)}.`], ["Chỉ đọc các ghế đã đặt: <b>O(số ghế đặt)</b>, không phụ thuộc n.", "Only bookings are read: <b>O(bookings)</b>, whatever n is."], ["Phần lớn dữ liệu <b>giống hệt nhau</b>? Tính gộp chúng, chỉ xét phần khác biệt.", "Most of the data is <b>all alike</b>? Count it in bulk and look only at the exceptions."], { k: R.length, b0: 1, lines: [5] });
    return { answer, steps, R: sm ? R : [], fr, sm, frv: num(fr), fre: numE(fr), rn: R.map((x) => num(x.a)), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { R, fr, sm, frv, fre, rn, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều hàng để vẽ)", "(too many rows to draw)"]); else { const sw = 30, ai = 10, u = Math.min(34, (W - sw - 2 * ai - 10) / 10), x0 = W / 2 - (10 * u + 2 * ai) / 2 + 12, X = (s) => x0 + (s - 0.5) * u + (s > 3 ? ai : 0) + (s > 7 ? ai : 0), h = 36; for (let s = 1; s <= 10; s++) g.text("n" + s, X(s), y + 8, String(s), { size: 12.5, c: "soft" }); y += 18; if (st.pl) { [[2, "g0"], [4, "g1"], [6, "g3"]].forEach(([a, c], i) => { const l = X(a) - u / 2 + 2, e = X(a + 3) + u / 2 - 2; g.box("pl" + i, (l + e) / 2, y + 12 + i * 27, e - l, 23, { t: `${a}–${a + 3}`, size: 14, bold: true, r: 6, c, fill: "tint" }); }); y += 88; } R.forEach((x, i) => { const yy = y + h / 2 + i * h, on = st.i === i, sh = i < st.k; g.text("r" + i, x0 - 8, yy, rn[i], { size: 14, bold: on, c: on ? "g1" : "soft", a: "end" }); for (let s = 1; s <= 10; s++) { const b = x.s.includes(s), f = sh ? x.F.findIndex((q) => s >= q && s < q + 4) : -1; g.box("s" + i + "_" + s, X(s), yy, u - 4, 26, { t: "", r: 5, c: b ? "soft" : f >= 0 ? "g2" : on ? "g1" : "line", fill: b ? "solid" : f >= 0 ? "tint" : "pane" }); } if (sh) x.F.forEach((q, z) => g.line("f" + i + "_" + z, X(q) - u / 2 + 6, yy, X(q + 3) + u / 2 - 6, yy, { c: "g2", w: 4, layer: 2 })); }); y += R.length * h + 4; if (fr) note("e", [`và ${frv} hàng trống`, `and ${fre} empty row${fr === 1 ? "" : "s"}`].map((v, i) => v + (st.b0 ? [": 2 nhóm mỗi hàng", ": 2 groups each"][i] : "")), { size: 14, c: st.b0 ? "g2" : "soft" }); if (st.t != null && !st.done) chips("t", [g.t(["đã có: ", "so far: "]) + st.t], () => "g2", { size: 15, h: 28 }); }
    if (st.done) ans([`${out} nhóm`, `${outE} group${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
