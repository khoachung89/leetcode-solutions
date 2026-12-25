const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1026, Maximum Difference Between Node and Ancestor. Of all ancestors, only the smallest and the largest can matter. Carry these two numbers down the tree, and their difference at each node is all we need. Viewers play, pause, step or scrub, switch language, change speed and try random small binary trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 9, 2, 6, 8, 13, null, null, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13]] },
    ex1: { name: ["Một đường thẳng", "A single line"], input: [[1, null, 2, null, 0, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 9), out = [r(0, 20)]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(r(0, 20)); k++; open++; } } } return [out];
  },
  code: [
    ["tốt nhất = 0", "best = 0"],
    ["đi(nút, bé, lớn):", "walk(node, low, high):"],
    ["    bé = nhỏ hơn của (bé, giá trị nút),     lớn = lớn hơn của (lớn, giá trị nút)", "    low = min(low, node value),     high = max(high, node value)"],
    ["    tốt nhất = lớn hơn của (tốt nhất, lớn − bé)", "    best = max(best, high − low)"],
    ["    đi(con trái, bé, lớn),     đi(con phải, bé, lớn)", "    walk(left, low, high),     walk(right, low, high)"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, lo = [], hi = []; N.forEach((t, i) => { const p = t.p; lo[i] = p < 0 || t.v < N[lo[p]].v ? i : lo[p]; hi[i] = p < 0 || t.v > N[hi[p]].v ? i : hi[p]; }); const df = N.map((_, i) => N[hi[i]].v - N[lo[i]].v), answer = Math.max(...df), be = df.indexOf(answer), od = [], s2 = [0]; while (s2.length) { const u = s2.pop(); od.push(u); if (N[u].r >= 0) s2.push(N[u].r); if (N[u].l >= 0) s2.push(N[u].l); } const vs = N.map((t) => t.v), mx = Math.max(...vs), mn = Math.min(...vs), sm = n <= 12 && D <= 6;
    push(0, ["Chênh lệch lớn nhất giữa nút và tổ tiên", "Largest gap between a node and an ancestor"], ["Tổ tiên của một nút là các nút <b>trên đường từ gốc tới nó</b>. Tìm hiệu lớn nhất giữa hai giá trị như vậy.", "A node's ancestors are the nodes <b>on the way from the root to it</b>. Find the largest difference between two such values."], { k: 0 });
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], [`${num(N[hi[be]].v)} − ${num(N[lo[be]].v)}, cùng nằm trên một đường từ gốc xuống.`, `${numE(N[hi[be]].v)} − ${numE(N[lo[be]].v)}, both on one way down from the root.`], { k: 0, b: be });
    push(1, ["Lấy lớn nhất trừ nhỏ nhất của cả cây?", "Largest minus smallest of the whole tree?"], mx - mn > answer ? [`${num(mx)} − ${num(mn)} = ${num(mx - mn)}: <b>sai</b>, vì hai nút này không nằm trên cùng một đường từ gốc.`, `${numE(mx)} − ${numE(mn)} = ${numE(mx - mn)}: <b>wrong</b>, as these two are not on one way down from the root.`] : ["Lần này trùng đáp án, nhưng hai nút đó thường nằm ở hai nhánh khác nhau.", "It matches this time, but those two often lie in different branches."], { k: 0, x: [vs.indexOf(mx), vs.indexOf(mn)], bad: mx - mn > answer });
    push(2, ["Mang theo hai con số", "Carry two numbers"], ["Với mỗi nút, chỉ tổ tiên <b>bé nhất</b> hoặc <b>lớn nhất</b> mới cho hiệu lớn nhất. Mang hai số đó xuống theo đường đi.", "For any node only the <b>smallest</b> or the <b>largest</b> ancestor can give the largest gap. Carry both numbers down."], { k: 0, lines: [0, 1] });
    if (sm) { let b = -1; od.forEach((u, k) => { const im = df[u] > b; if (im) b = df[u]; push(2, [`Nút ${N[u].v}: ${N[hi[u]].v} − ${N[lo[u]].v} = ${df[u]}`, `Node ${N[u].v}: ${N[hi[u]].v} − ${N[lo[u]].v} = ${df[u]}`], [`${u && (lo[u] === u || hi[u] === u) ? `Nó là số <b>${lo[u] === u ? "bé" : "lớn"} nhất</b> mới trên đường này. ` : u ? "Bé và lớn không đổi. " : "Ở gốc, bé và lớn là chính nó. "}${im && k ? "<b>Tốt nhất tới giờ.</b>" : ""}`, `${u && (lo[u] === u || hi[u] === u) ? `It is the new <b>${lo[u] === u ? "low" : "high"}</b> on this way. ` : u ? "Low and high stay the same. " : "At the root, low and high are itself. "}${im && k ? "<b>The best so far.</b>" : ""}`], { k: k + 1, u, bs: b, lines: [2, 3, 4] }); }); } else push(2, ["Đi xuống khắp cây", "Walk down the whole tree"], [`${num(n)} nút.`, `${numE(n)} nodes.`], { k: 0, lines: [2, 3, 4] });
    end([`Chênh lệch lớn nhất: <b>${num(answer)}</b>.`, `The largest gap: <b>${numE(answer)}</b>.`], ["Mỗi nút thăm một lần: <b>O(n)</b>.", "Each node is visited once: <b>O(n)</b>."], ["Đừng nhớ cả đường đi. Hỏi <b>con số nào trên đường mới quan trọng</b> rồi mang theo.", "Do not remember the whole path. Ask <b>which numbers of it matter</b> and carry those."], { k: n, b: be });
    return { answer, steps, N: sm ? N : [], rk, lo, hi, od, n, D, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, lo, hi, od, n, D, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(56, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(11.5, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 62, dn = new Set(od.slice(0, st.k)), f = st.u != null ? st.u : st.b, pt = new Set(); for (let i = f != null ? f : -1; i >= 0; i = N[i].p) pt.add(i); N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: pt.has(i) ? "g1" : "soft", w: pt.has(i) ? 3.4 : 1.6 }); }); N.forEach((t, i) => { const L = f != null && lo[f] === i, H = f != null && hi[f] === i, x = st.x && st.x.includes(i); g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.max(11, Math.min(15.5, r)), bold: true, r, c: x ? (st.bad ? "red" : "g2") : H ? "g3" : L ? "g0" : pt.has(i) ? "g1" : "soft", fill: x || H || L ? "solid" : pt.has(i) ? "tint" : "pane", on: st.u === i }); if (dn.has(i) && !st.done) { const s = N[lo[i]].v + "–" + N[hi[i]].v; g.box("s" + i, X(rk[i]), Y(t.d) + r + 10, Math.min(cw - 1, 8 + s.length * 6.6), 15, { t: s, size: Math.max(11, Math.min(12.5, ((cw - 5) / s.length) * 1.7)), bold: true, r: 4, c: "line", ink: pt.has(i) ? "g1" : "soft", fill: "pane" }); } }); y = Y(D - 1) + r + (st.k && !st.done ? 26 : 12); if (st.u != null) chips("ch", [g.t(["bé: ", "low: "]) + N[lo[st.u]].v, g.t(["lớn: ", "high: "]) + N[hi[st.u]].v, g.t(["tốt nhất: ", "best: "]) + st.bs], (v, i) => ["g0", "g3", "g2"][i], { size: 14, h: 27 }); }
    if (st.done) ans([`hiệu ${out}`, `gap ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
