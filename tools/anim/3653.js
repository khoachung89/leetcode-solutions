const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3653, XOR After Range Multiplication Queries I. The limits are small, so doing each query as written is the right answer. Hop from l in steps of k, multiply, take the remainder, then XOR everything bit by bit. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 1, 5, 4, 6], [[1, 5, 2, 3], [0, 4, 2, 2], [2, 5, 3, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 1, 5, 4], [[1, 4, 2, 3], [0, 2, 1, 2]]] },
    ex1: { name: ["Số rất lớn", "Very large numbers"], input: [[1000000000, 999999999], [[0, 1, 1, 100000], [0, 1, 1, 100000]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 7); return [arr(n, () => r(1, 9)), arr(r(1, 4), () => { const a = r(0, n - 1); return [a, r(a, n - 1), r(1, 3), r(1, 5)]; })];
  },
  code: [
    ["với mỗi truy vấn (l, r, k, v):", "for each query (l, r, k, v):"],
    ["    với i = l,  l + k,  l + 2k, …   khi i ≤ r:", "    for i = l,  l + k,  l + 2k, …   while i ≤ r:"],
    ["        nums[i] = nums[i] · v   mod (10⁹ + 7)", "        nums[i] = nums[i] · v   mod (10⁹ + 7)"],
    ["return nums[0] ⊕ nums[1] ⊕ … ⊕ nums[n − 1]", "return nums[0] ⊕ nums[1] ⊕ … ⊕ nums[n − 1]"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, a = [...A], T = []; Q.forEach(([l, rr, k, v], q) => { const h = [], was = [...a]; for (let i = l; i <= rr; i += k) { a[i] = (a[i] * v) % 1000000007; h.push(i); } T.push({ q, h, was, now: [...a], l, rr, k, v }); }); const answer = a.reduce((x, y) => x ^ y, 0), work = T.reduce((s, q) => s + q.h.length, 0), f = T[0];
    push(0, ["Nhân các số cách đều nhau", "Multiply evenly spaced numbers"], [`Truy vấn (l, r, k, v): nhân các vị trí <b>l, l + k, l + 2k, …</b> không vượt quá r với v.`, "Query (l, r, k, v): multiply positions <b>l, l + k, l + 2k, …</b> up to r by v."], { v: A, h: f.h, q: 0 });
    push(0, ["Cuối cùng lấy XOR cả mảng", "Finally XOR the whole array"], [`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`], { v: a });
    push(1, ["Có cần cách gì thông minh?", "Is a clever trick needed?"], ["Đọc giới hạn trước: tối đa 1.000 số và 1.000 truy vấn, nhiều nhất <b>một triệu phép nhân</b>. Làm thẳng là đủ.", "Read the limits first: at most 1,000 numbers and 1,000 queries, so <b>a million products</b>. Direct work is fine."], { v: A });
    push(1, ["Dễ sai ở đâu?", "Where do mistakes hide?"], ["Bước nhảy tính <b>từ l</b>, không phải từ 0. Và phải lấy <b>dư 10⁹ + 7</b> sau mỗi lần nhân.", "Hops start <b>at l</b>, not at 0. And take the <b>remainder mod 10⁹ + 7</b> after every product."], { v: A, h: f.h, q: 0 });
    T.slice(0, 7).forEach((t) => { push(2, [`Truy vấn ${t.q + 1}: từ ${t.l}, bước ${num(t.k)}`, `Query ${t.q + 1}: from ${t.l}, step ${numE(t.k)}`], [`Chạm các vị trí <b>${t.h.join(", ")}</b> (không quá ${t.rr}).`, `It touches position${es(t.h.length)} <b>${t.h.join(", ")}</b> (up to ${t.rr}).`], { v: t.was, h: t.h, q: t.q, lines: [0, 1] }); push(2, [`Nhân với ${num(t.v)}`, `Multiply by ${numE(t.v)}`], [t.h.length < 4 ? t.h.map((i) => `${num(t.was[i])} → <b>${num(t.now[i])}</b>`).join(", ") + "." : "Các ô được đánh dấu đã nhân xong.", t.h.length < 4 ? t.h.map((i) => `${numE(t.was[i])} → <b>${numE(t.now[i])}</b>`).join(", ") + "." : "The marked cells are done."], { v: t.now, h: t.h, q: t.q, dn: true, lines: [2] }); });
    push(2, ["XOR theo từng bit", "XOR, bit by bit"], ["Mỗi cột: số lượng bit 1 <b>lẻ</b> thì kết quả là 1, chẵn thì 0.", "Per column: an <b>odd</b> number of ones gives 1, an even number gives 0."], { v: a, xor: true, lines: [3] });
    end([`XOR = <b>${num(answer)}</b>.`, `XOR = <b>${numE(answer)}</b>.`], [`Ở đây ${num(work)} phép nhân. Nhiều nhất: <b>O(q · n)</b>.`, `Here ${numE(work)} product${es(work)}. At most <b>O(q · n)</b>.`], ["Đọc <b>giới hạn</b> trước khi tìm thuật toán khó. Bài II mới cần tăng tốc.", "Read the <b>limits</b> before hunting for a hard algorithm. Only part II needs speed."], { v: a, xor: true, lines: [3] });
    return { answer, steps, A, Q, n, a };
  },

  draw(st, g, { Q, n, a, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const big = Math.max(...st.v, ...a) > 9999; if (st.h) y += 34;
    if (st.q != null) { }
    const q = cells("a", st.v, (v, i) => (st.h && st.h.includes(i) ? (st.dn ? "g2!" : "g1!") : ""), { max: big ? 120 : 50, h: 42, size: big ? 14 : 18 });
    if (st.h) { const tp = q.y != null ? q.y : 0; for (let i = 1; i < st.h.length; i++) g.line("h" + i, q.X(st.h[i - 1]) + 3, 42, q.X(st.h[i]) - 3, 42, { c: "g1", w: 3, arrow: true, bend: 18, layer: 2 }); const [l, r1, k, v] = Q[st.q]; y += 4; chips("z", [`l = ${l}`, `r = ${r1}`, `k = ${k}`, `v = ${v}`], (_, i) => (i === 3 && st.dn ? "g2" : i === 2 && !st.dn ? "g1" : ""), { size: 14 }); }
    if (st.xor) { const B = Math.max(1, ...a.map((v) => v.toString(2).length)), bt = (v) => [...v.toString(2).padStart(B, "0")]; y += 4; if (B <= 12 && n <= 8) table("t", [...a.map(bt), bt(answer)], (v, i) => (i === n ? (v === "1" ? "g2#" : "g2") : v === "1" ? "g0" : ""), { side: [...a, "XOR"], sw: 44, h: 24, size: 14, max: 30 }); else note("bg", ["(số dài, chỉ hiện kết quả)", "(long numbers, only the result is shown)"], { size: 13 }); }
    if (st.done) ans(`XOR = ${answer}`);
    g.text("floor", 0, y, "");
  },
};
