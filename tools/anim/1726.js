const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1726, Tuple with Same Product. The equation says two pairs have equal products. Group all pairs by product; every two pairs in a group give eight ordered tuples. Viewers play, pause, step or scrub, switch language, change speed and try random distinct numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 6, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 4, 6]] },
    ex1: { name: ["Không có tích nào trùng", "No product repeats"], input: [[1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const v = Array.from({ length: 12 }, (_, i) => i + 1), n = r(1, 7); for (let i = 11; i > 0; i--) { const j = r(0, i); [v[i], v[j]] = [v[j], v[i]]; } return [v.slice(0, n)];
  },
  code: [
    ["đếm = bảng rỗng: tích → số cặp,     tổng = 0", "count = empty map: product → pairs,     total = 0"],
    ["với mỗi cặp (x, y):", "for each pair (x, y):"],
    ["    p = x × y", "    p = x × y"],
    ["    tổng + 8 × đếm[p]          (ghép với mọi cặp trước cùng tích)", "    total + 8 × count[p]          (with every earlier pair of equal product)"],
    ["    đếm[p] + 1", "    count[p] + 1"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = new Map(), sm = n <= 7 && Math.max(...A) <= 999, T = []; let answer = 0, np = 0; for (let i = 0; i < n; i++) { const hit = []; let add = 0; for (let j = i + 1; j < n; j++) { const p = A[i] * A[j], c = C.get(p) || 0; if (c) { add += 8 * c; hit.push([j, c, p]); } C.set(p, c + 1); np++; } answer += add; if (sm && i < n - 1) T.push({ i, hit, add, tot: answer }); } const G = [...C].filter((e) => e[1] > 1), ex = G.length && sm ? (() => { const p = G[0][0], q = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i] * A[j] === p) q.push([A[i], A[j]]); return [p, q[0], q[1]]; })() : null;
    push(0, ["Đếm bộ bốn có a × b = c × d", "Count tuples with a × b = c × d"], ["Các số trong mảng đều khác nhau. Đếm bộ <b>có thứ tự</b> (a, b, c, d) gồm bốn số khác nhau mà <b>a × b = c × d</b>.", "All numbers differ. Count <b>ordered</b> tuples (a, b, c, d) of four different numbers with <b>a × b = c × d</b>."], { k: 0 });
    push(0, [`Có ${num(answer)} bộ`, `There are ${numE(answer)}`], ex ? [`Ví dụ ${ex[1].join(" × ")} = ${ex[2].join(" × ")} = ${ex[0]}.`, `For example ${ex[1].join(" × ")} = ${ex[2].join(" × ")} = ${ex[0]}.`] : [answer ? "Gom các cặp cùng tích." : "Không có hai cặp nào cùng tích.", answer ? "Group pairs of equal product." : "No two pairs share a product."], { k: n });
    push(1, ["Thử mọi bộ bốn?", "Try every four?"], ["Với 1.000 số là khoảng <b>1.000 tỉ</b> bộ. Phải nhìn đẳng thức theo cách khác.", "With 1,000 numbers that is about <b>1,000 billion</b> tuples. The equation needs another look."], { k: 0 });
    push(2, ["Hai cặp có cùng tích", "Two pairs with equal product"], [`Chỉ có ${num(np)} cặp ở đây. Hai cặp cùng tích cho <b>2 × 2 × 2 = 8</b> bộ: đổi chỗ trong mỗi cặp và đổi hai vế. Chúng không thể chung số, vì các số khác nhau.`, `There ${np === 1 ? "is" : "are"} just ${numE(np)} pair${es(np)} here. Two pairs of equal product give <b>2 × 2 × 2 = 8</b> tuples: swap within each pair and swap the sides. They cannot share a number, as all differ.`], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Các cặp bắt đầu bằng ${A[t.i]}: thêm ${t.add}`, `Pairs starting with ${A[t.i]}: ${t.add} more`], t.hit.length ? [`${t.hit.map(([, c, p]) => `Tích <b>${p}</b> đã có ${c} cặp, thêm 8 × ${c}`).join(". ")}. Tổng ${t.tot}.`, `${t.hit.map(([, c, p]) => `Product <b>${p}</b> already has ${c} pair${es(c)}, add 8 × ${c}`).join(". ")}. Total ${t.tot}.`] : ["Toàn tích mới, ghi vào bảng.", "All products are new, store them."], { k: t.i + 1, i: t.i, hj: t.hit.map((q) => q[0]), tot: t.tot, lines: t.hit.length ? [1, 2, 3, 4] : [1, 2, 4] })); else push(2, ["Đi qua mọi cặp một lần", "Go through all pairs once"], [`Có ${num(np)} cặp, mỗi cặp tra bảng một lần.`, `There are ${numE(np)} pairs, one lookup each.`], { k: n, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> bộ bốn.`, `There are <b>${numE(answer)}</b> tuples.`], ["Mỗi cặp một lần tra bảng: <b>O(n²)</b>.", "One lookup per pair: <b>O(n²)</b>."], ["Đẳng thức có hai vế giống nhau? <b>Tính trước một vế</b> cho mọi cặp rồi gom nhóm.", "Two sides of the same shape? <b>Compute one side</b> for all pairs and group."], { k: n, lines: [5] });
    return { answer, steps, A: sm ? A : [], G: G.map((e) => e[0]).slice(0, 20), n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, G, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều cặp để vẽ)", "(too many pairs to draw)"]); else { const CC = ["g1", "g0", "g3", "g4", "g2", "red"], u = Math.min(46, (W - 12) / (n + 1)), h = Math.min(32, 210 / (n + 1)), x0 = W / 2 - ((n + 1) * u) / 2, X = (c) => x0 + (c + 0.5) * u, Yr = (q) => y0 + (q + 0.5) * h, y0 = y + 4; g.text("x", X(0), Yr(0), "×", { size: 17, bold: true, c: "soft" }); A.forEach((v, i) => { g.box("h" + i, X(i + 1), Yr(0), u - 4, h - 4, { t: String(v), size: 15, bold: true, r: 5, c: "ink", fill: "tint" }); g.box("v" + i, X(0), Yr(i + 1), u - 4, h - 4, { t: String(v), size: 15, bold: true, r: 5, c: "ink", fill: "tint", on: st.i === i }); }); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (j <= i) { g.box(`c${i}_${j}`, X(j + 1), Yr(i + 1), u - 4, h - 4, { t: "", r: 5, c: "line", fill: "none", dim: true }); continue; } const p = A[i] * A[j], q = G.indexOf(p), seen = i < st.k, hot = st.i === i && st.hj.includes(j); g.box(`c${i}_${j}`, X(j + 1), Yr(i + 1), u - 4, h - 4, { t: seen ? String(p) : "", size: String(p).length > 3 ? 11.5 : 15, bold: q >= 0, r: 5, c: seen && q >= 0 ? CC[q % 6] : "line", fill: seen && q >= 0 ? (hot ? "solid" : "tint") : "pane", on: st.i === i && !hot }); } y = y0 + (n + 1) * h + 10; if (st.tot != null) chips("t", [[`tổng: ${st.tot}`, `total: ${st.tot}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([`${out} bộ`, outE]);
    g.text("floor", 0, y, "");
  },
};
