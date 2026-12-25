const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2044, Count Number of Maximum Bitwise-OR Subsets. OR can only gain bits, so the largest value is the OR of everything. Decide take or skip for each number, and as soon as a branch reaches the largest value, all choices for the rest count at once. Viewers play, pause, step or scrub, switch language, change speed and try random short lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 3, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 1, 5]] },
    ex1: { name: ["Ba số bằng nhau", "Three equal numbers"], input: [[2, 2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 4), () => r(1, 7))];
  },
  code: [
    ["đích = OR của mọi số          (không tập nào lớn hơn được)", "target = OR of all numbers          (no subset can beat it)"],
    ["đếm(i, x):          x là OR của các số đã lấy", "count(i, x):          x is the OR of the numbers taken"],
    ["    x = đích:     trả về 2^(n − i)          (còn lại chọn sao cũng được)", "    x = target:     return 2^(n − i)          (any choice of the rest works)"],
    ["    i = n:     trả về 0", "    i = n:     return 0"],
    ["    trả về  đếm(i + 1,   x OR nums[i])   +   đếm(i + 1,   x)", "    return  count(i + 1,   x OR nums[i])   +   count(i + 1,   x)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = A.reduce((a, b) => a | b, 0), N = [], leaf = []; const go = (i, x, p, tk) => { const id = N.length; N.push({ i, x, p, tk, v: 0, l: 0 }); if (n > 6) return 0; if (x === T) { N[id].v = 2 ** (n - i); N[id].hit = true; N[id].l = leaf.push(id) - 1; return N[id].v; } if (i === n) { N[id].l = leaf.push(id) - 1; return 0; } const a = N.length, va = go(i + 1, x | A[i], id, true), b = N.length, vb = go(i + 1, x, id, false); N[id].l = (N[a].l + N[b].l) / 2; N[id].v = va + vb; return N[id].v; }; go(0, 0, -1, null); const cnt = (() => { let m = new Map([[0, 1]]); for (const v of A) { const q = new Map(m); for (const [x, c] of m) q.set(x | v, (q.get(x | v) || 0) + c); m = q; } return m.get(T); })(), answer = cnt, sm = n <= 4 && T <= 99, bin = (v) => v.toString(2).padStart(T.toString(2).length, "0"), L = N.filter((e) => e.hit || e.i === n);
    push(0, ["Tập con có OR lớn nhất", "Subsets with the largest OR"], ["OR bật mọi bit có ở ít nhất một số. Trong các tập con khác rỗng, <b>bao nhiêu tập</b> đạt OR lớn nhất có thể?", "OR switches on every bit set in at least one number. <b>How many</b> non-empty subsets reach the largest OR?"], {});
    push(0, [`${num(answer)} tập đạt OR = ${num(T)}`, `${numE(answer)} subset${es(answer)} reach${answer === 1 ? "es" : ""} ${numE(T)}`], sm ? [`${A.map(bin).join(" OR ")} = ${bin(T)} (nhị phân).`, `${A.map(bin).join(" OR ")} = ${bin(T)} in binary.`] : ["Hai tập khác chỗ thì tính là khác nhau.", "Subsets at different places count separately."], {});
    push(1, ["Phải tìm OR lớn nhất trước?", "Search for the largest OR first?"], [`Khỏi tìm: OR chỉ <b>bật thêm bit</b>, không bao giờ tắt. Lấy hết mọi số là lớn nhất: <b>${num(T)}</b>.`, `No search needed: OR only <b>adds bits</b>, never removes them. Taking everything is the largest: <b>${numE(T)}</b>.`], { tg: true });
    push(2, ["Mỗi số: lấy hoặc bỏ", "Each number: take or skip"], [`Tối đa 16 số nên chỉ có ${num(65536)} tập. Sang trái là lấy, sang phải là bỏ. Số trong nút là OR hiện tại.`, `At most 16 numbers, so only ${numE(65536)} subsets. Left is take, right is skip. A node shows the OR so far.`], { tg: true, k: 1, s: 0, lines: [0, 1] });
    if (sm) { let s = 0, f0 = 0; L.forEach((e, z) => { const id = N.indexOf(e); s += e.v; if (!e.hit && f0++ && z < L.length - 1) return; push(2, e.hit ? [`Đạt ${T}, còn ${n - e.i} số: + ${e.v}`, `${T} reached, ${n - e.i} left: + ${e.v}`] : [`Hết số mà chỉ được ${e.x}`, `Out of numbers with only ${e.x}`], e.hit ? (n - e.i ? [`${n - e.i} số còn lại lấy hay bỏ đều vẫn là ${T}: 2${["⁰", "¹", "²", "³", "⁴"][n - e.i]} = ${e.v} tập.`, `Taking or skipping the other ${n - e.i} keeps ${T}: 2${["⁰", "¹", "²", "³", "⁴"][n - e.i]} = ${e.v} subset${es(e.v)}.`] : ["Đúng một tập.", "Exactly one subset."]) : f0 > 1 ? ["Các nhánh không chạm đích đều không góp gì.", "Branches that miss the target add nothing."] : ["Nhánh này không góp gì.", "This branch adds nothing."], { tg: true, k: id + 1, cur: id, s, add: e.v, lines: e.hit ? [2] : [3] }); }); } else push(2, ["Đạt đích thì dừng sớm", "Stop early at the target"], ["Nhánh đó góp ngay 2^(số còn lại).", "That branch adds 2^(numbers left) at once."], { tg: true, lines: [2, 3, 4] });
    end([`Có <b>${num(answer)}</b> tập con.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> subset${es(answer)}.`], ["Nhiều nhất <b>O(2ⁿ)</b>, n ≤ 16; cắt sớm nên thường nhanh hơn nhiều.", "At most <b>O(2ⁿ)</b>, n ≤ 16; stopping early is usually much faster."], ["Giá trị <b>chỉ tăng</b> và đã chạm trần? Phần còn lại chọn sao cũng được.", "A value that <b>only grows</b> has hit its ceiling? Then the rest is free."], { tg: true, k: N.length, lines: [4] });
    return { answer, steps, A: sm ? A : [], N: sm ? N : [], lf: leaf.length, n, T0: T, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, N, lf, n, T0, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); } else { const lw = 40, u = Math.min(46, (W - lw - 8) / lf), X = (l) => lw + (W - lw) / 2 + (l - (lf - 1) / 2) * u, dy = 52, y0 = y + 20, r = Math.min(14, u / 2 - 1), shown = st.k || 0; A.forEach((v, i) => { const Yr = y0 + (st.k != null ? i * dy + dy / 2 : 0); if (st.k != null) g.box("a" + i, 20, Yr, 30, 30, { t: String(v), size: 15, bold: true, r: 6, c: "g0", fill: "tint" }); else g.box("a" + i, W / 2 + (i - (n - 1) / 2) * 48, y0 + 4, 40, 38, { t: String(v), size: 18, bold: true, r: 7, c: "g0", fill: "tint" }); }); if (st.k != null) { const path = new Set(); for (let z = st.cur; z != null && z >= 0; z = N[z].p) path.add(z); N.forEach((e, z) => { if (z >= shown) return; const Yr = y0 + e.i * dy, on = path.has(z); if (e.p >= 0) g.line("e" + z, X(N[e.p].l), Yr - dy + r, X(e.l), Yr - r, { c: on ? "g1" : "soft", w: on ? 3 : 1.8, dash: !e.tk, layer: 0 }); g.box("n" + z, X(e.l), Yr, 2 * r, 2 * r, { t: String(e.x), size: Math.max(11, Math.min(14, r + 2)), bold: true, r, c: e.hit ? "g2" : e.i === n ? "red" : on ? "g1" : "line", fill: e.hit ? "solid" : e.i === n ? "tint" : on ? "tint" : "pane", on: st.cur === z }); if (e.hit || e.i === n) g.text("v" + z, X(e.l), Yr + r + 10, "+" + e.v, { size: 13, bold: true, c: e.hit ? "g2" : "red" }); }); y = y0 + n * dy + 34; } else y = y0 + 34; if (st.tg) chips("c", [[`đích: ${T0}`, `target: ${T0}`], ...(st.s != null ? [[`đếm: ${st.s}`, `count: ${st.s}`]] : [])], (v, i) => (i ? "g2" + (st.add ? "!" : "") : "g1"), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} tập`, `${outE} subset${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
