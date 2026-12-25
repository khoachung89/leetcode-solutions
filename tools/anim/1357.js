const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1357, Apply Discount Every n Orders. Two things have to survive between customers: a table from product to price, and how many customers have come. Add in whole numbers and apply the discount only at the end. Viewers play, pause, step or scrub, switch language, change speed and try random short shopping days.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["Cashier", "getBill", "getBill", "getBill", "getBill"], [[3, 25, [5, 2, 9], [40, 15, 30]], [[2], [2]], [[5, 9], [1, 1]], [[9, 2], [2, 1]], [[5], [2]]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["Cashier", "getBill", "getBill", "getBill", "getBill", "getBill", "getBill", "getBill"], [[3, 50, [1, 2, 3, 4, 5, 6, 7], [100, 200, 300, 400, 300, 200, 100]], [[1, 2], [1, 2]], [[3, 7], [10, 10]], [[1, 2, 3, 4, 5, 6, 7], [1, 1, 1, 1, 1, 1, 1]], [[4], [10]], [[7, 3], [10, 10]], [[7, 5, 3, 1, 6, 4, 2], [10, 10, 10, 9, 9, 9, 7]], [[2, 3, 5], [5, 3, 2]]]] },
    ex1: { name: ["Khách nào cũng được giảm", "Everyone gets the discount"], input: [["Cashier", "getBill", "getBill"], [[1, 10, [4, 8], [25, 60]], [[4], [1]], [[8, 4], [1, 2]]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const P = [1, 2, 3, 4, 5, 6, 7].filter(() => r(0, 1)); if (!P.length) P.push(3); const o = ["Cashier"], a = [[r(1, 4), r(0, 10) * 10, P, P.map(() => r(1, 20) * 5)]]; for (let q = r(1, 6); q--;) { const k = P.filter(() => r(0, 1)); if (!k.length) k.push(P[r(0, P.length - 1)]); o.push("getBill"); a.push([k, k.map(() => r(1, 5))]); } return [o, a];
  },
  code: [
    ["khởi tạo:     bảng giá: mã → đơn giá,     số khách = 0", "set up:     price table: product → price,     customers = 0"],
    ["getBill(các mã, số lượng):     số khách + 1", "getBill(products, amounts):     customers + 1"],
    ["    tổng = cộng (đơn giá · số lượng) của từng món", "    sum = add price · amount for each item"],
    ["    số khách chia hết cho n:     tổng · (100 − giảm) / 100", "    customers divisible by n:     sum · (100 − discount) / 100"],
    ["    trả về tổng", "    return the sum"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [n, dc, P, C] = args[0], M = new Map(P.map((p, i) => [p, C[i]])), answer = [null], T = []; const f2 = (x) => { const t = Math.round(x * 100) / 100, [a, b] = String(t).split("."); return [num(+a) + (b ? "," + b : ""), numE(+a) + (b ? "." + b : "")]; }; let c = 0; for (let q = 1; q < ops.length; q++) { c++; const [p, m] = args[q], s = p.reduce((a, x, i) => a + M.get(x) * m[i], 0), ds = c % n === 0, o = ds ? (s * (100 - dc)) / 100 : s; answer.push(o); if (T.length < 12) T.push({ c, p, m, s, ds, o, F: f2(o), S: f2(s) }); } const sm = T.length === ops.length - 1 && P.length <= 8 && n <= 12, all = answer.slice(1).map(f2);
    push(0, ["Máy tính tiền, thỉnh thoảng giảm giá", "A cash register with an occasional discount"], [`Biết đơn giá từng món. <b>${n === 1 ? "Mỗi khách" : `Cứ khách thứ ${num(n)}, ${num(2 * n)}, ${num(3 * n)}…`}</b> được giảm <b>${num(dc)}%</b>. Tính tiền cho từng khách.`, `Prices are known. <b>${n === 1 ? "Every customer" : `Customers ${numE(n)}, ${numE(2 * n)}, ${numE(3 * n)}…`}</b> get${n === 1 ? "s" : ""} <b>${numE(dc)}%</b> off. Work out each bill.`], { k: 0 });
    push(0, ["Tiền của từng khách", "Each customer's bill"], all.length <= 7 ? [all.map((x) => x[0]).join("; ") + ".", all.map((x) => x[1]).join("; ") + "."] : [`Có ${num(all.length)} khách.`, `${numE(all.length)} customers.`], { k: T.length });
    push(1, ["Mỗi món lại dò danh sách để tìm giá?", "Search the list for each item's price?"], ["Danh sách mã và danh sách giá nằm riêng, <b>dò từng dòng</b> cho mỗi món thì chậm. Và nếu làm tròn hay giảm giá <b>từng món</b> thì tiền có thể lệch.", "Codes and prices come in two separate lists; <b>scanning them</b> per item is slow. And rounding or discounting <b>item by item</b> may shift the result."], { k: 0 });
    push(2, ["Nhớ hai thứ giữa các khách", "Remember two things between customers"], ["Một <b>bảng mã → giá</b> để tra ngay, và <b>số khách</b> đã tới.", "A <b>table from code to price</b> for instant lookup, and <b>how many customers</b> have come."], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Khách ${t.c}: ${t.F[0]}`, `Customer ${t.c}: ${t.F[1]}`], t.ds ? [`${n === 1 ? "Khách nào cũng được giảm" : `${t.c} chia hết cho ${n}`}: ${t.S[0]} giảm ${dc}% còn <b>${t.F[0]}</b>.`, `${n === 1 ? "Everyone gets the discount" : `${t.c} is divisible by ${n}`}: ${t.S[1]} minus ${dc}% is <b>${t.F[1]}</b>.`] : ["Không được giảm, trả đúng tổng.", "No discount, pay the plain sum."], { k: t.c, i: t.c - 1, lines: t.ds ? [1, 2, 3, 4] : [1, 2, 4] })); else push(2, ["Lần lượt từng khách", "Customer by customer"], ["Cộng trước, giảm sau.", "Add first, discount after."], { k: 0, lines: [1, 2, 3, 4] });
    end([`${all.length <= 7 ? all.map((x) => `<b>${x[0]}</b>`).join("; ") : `${num(all.length)} hóa đơn`}.`, `${all.length <= 7 ? all.map((x) => `<b>${x[1]}</b>`).join("; ") : `${numE(all.length)} bills`}.`], ["Mỗi hóa đơn k món: <b>O(k)</b>.", "A bill of k items: <b>O(k)</b>."], ["Bài thiết kế: hỏi xem giữa các lần gọi <b>phải nhớ gì</b>.", "In design problems ask <b>what must be remembered</b> between calls."], { k: T.length, lines: [] });
    return { answer, steps, PC: sm ? P.map((p, i) => [p, C[i]]) : [], n, dc, T: sm ? T : [], sm, answer };
  },

  draw(st, g, { PC, n, dc, T, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều món để vẽ)", "(too many items to draw)"]); else { const t = st.i != null ? T[st.i] : null, m = PC.length, sw = 54, u = Math.min(50, (W - sw - 8) / m), x0 = Math.max(sw, W / 2 - (m * u) / 2 + 22); [["món", "item"], ["giá", "price"]].forEach((nm, r) => g.text("l" + r, x0 - 8, y + 16 + r * 32, nm, { size: 13, c: "soft", a: "end" })); PC.forEach(([p, c], i) => { const on = t && t.p.includes(p); g.box("p" + i, x0 + (i + 0.5) * u, y + 16, u - 5, 27, { t: String(p), size: 15, bold: true, r: 13, c: on ? "g1" : "g3", fill: "tint", on: !!on }); g.box("c" + i, x0 + (i + 0.5) * u, y + 48, u - 5, 27, { t: String(c), size: 14, r: 6, c: on ? "g1" : "g0", fill: "tint" }); }); y += 72; const N = T.length, v = Math.min(38, (W - 20) / N); T.forEach((q, i) => { const dn = i < st.k; g.box("k" + i, W / 2 + (i - (N - 1) / 2) * v, y + 14, 27, 27, { t: String(q.c), size: 14, bold: true, r: 13.5, c: q.ds ? "g2" : dn ? "g0" : "line", fill: dn ? "tint" : "pane", on: st.i === i }); }); y += 32; note("lg", [`viền xanh lá: được giảm ${dc}%`, `green outline: ${dc}% off`], { size: 13 }); if (t) { chips("m", t.p.map((p, j) => `${PC.find((x) => x[0] === p)[1]} × ${t.m[j]}`), () => "g1", { size: 14.5, h: 28 }); chips("r", [g.t(["tổng ", "sum "]) + g.t(t.S)].concat(t.ds ? [g.t(["còn ", "pay "]) + g.t(t.F)] : []), (x, i) => (i || !t.ds ? "g2" : "soft"), { size: 15, h: 28 }); } }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
