const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2320, Count Number of Ways to Place Houses. The two sides of the street do not affect each other, so count one side and square it. On one side split by the last plot, an empty one follows anything, a house follows only an empty plot. Viewers play, pause, step or scrub, switch language, change speed and try random short streets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2] },
    ex1: { name: ["Phố chỉ có một lô", "A single plot"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 12)];
  },
  code: [
    ["trống = 1,     nhà = 1          (một bên, mới có 1 lô: kết thúc bằng lô trống hoặc nhà)", "empty = 1,     house = 1          (one side, 1 plot: ends with an empty plot or a house)"],
    ["lặp n − 1 lần          (thêm một lô):", "repeat n − 1 times          (one more plot):"],
    ["    trống, nhà = trống + nhà,   trống          (nhà chỉ đứng sau lô trống)", "    empty, house = empty + house,   empty          (a house only after an empty plot)"],
    ["một_bên = trống + nhà", "one_side = empty + house"],
    ["trả về một_bên × một_bên", "return one_side × one_side"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007n; let e = 1n, h = 1n; const T = [[1n, 1n]]; for (let i = 1; i < n; i++) { [e, h] = [(e + h) % M, e]; if (i < 13) T.push([e, h]); } const one = Number((e + h) % M), answer = Number((((e + h) % M) * ((e + h) % M)) % M), sm = n <= 12, N = T.map((q) => q.map(Number)), pat = (i) => { let q = ["0", "1"]; for (let z = 1; z < i; z++) q = [...q.map((s) => s + "0"), ...q.filter((s) => s.at(-1) === "0").map((s) => s + "1")]; return q; }, K = Math.min(n, 4), PT = Array.from({ length: K }, (_, z) => { const q = pat(z + 1); return [q.filter((s) => s.at(-1) === "0"), q.filter((s) => s.at(-1) === "1")]; });
    push(0, ["Xây nhà không kề nhau", "No two houses side by side"], [`Mỗi bên phố có ${num(n)} lô. Cùng một bên thì hai nhà <b>không được kề nhau</b>, đối diện qua đường thì được. Có mấy cách?`, `Each side has ${numE(n)} plot${es(n)}. On one side houses <b>may not be neighbours</b>; facing across the street is fine. How many ways?`], { i: 0 });
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} ways`], ["Để trống hết cũng là một cách.", "Leaving everything empty is one way too."], { i: 0 });
    push(1, ["Thử mọi cách trên cả hai bên?", "Try everything on both sides?"], n <= 12 ? [`Có 2 × ${num(n)} lô nên phải thử <b>${num(4 ** n)}</b> kiểu.`, `With 2 × ${numE(n)} plots that is <b>${numE(4 ** n)}</b> layouts.`] : ["Số kiểu là 4 mũ n, <b>không thể</b> thử hết.", "There are 4 to the power n layouts, <b>impossible</b> to try."], { i: 0 });
    push(2, ["Hai bên không ảnh hưởng nhau", "The sides are independent"], ["Đếm số cách cho <b>một bên</b>, rồi nhân với chính nó.", "Count the ways for <b>one side</b>, then multiply by itself."], { i: 0, lines: [3, 4] });
    if (sm) N.forEach(([a, b], z) => push(2, [`${z + 1} lô: ${num(a)} + ${num(b)} = ${num(a + b)} cách`, `${z + 1} plot${es(z + 1)}: ${numE(a)} + ${numE(b)} = ${numE(a + b)} ways`], z ? [`Lô cuối trống thì theo sau được cả ${num(a)} cách. Lô cuối có nhà thì lô trước <b>phải trống</b>: ${num(b)} cách.`, `An empty last plot can follow all ${numE(a)} ways. A house needs <b>an empty plot before it</b>: ${numE(b)} way${es(b)}.`] : ["Để trống hoặc xây nhà.", "Leave it empty or build a house."], { i: z + 1, lines: z ? [1, 2] : [0] })); else push(2, ["Thêm từng lô một", "Add plots one by one"], ["Chỉ cần nhớ hai con số.", "Two numbers are enough."], { lines: [0, 1, 2] });
    push(2, [`Hai bên: ${num(one)} × ${num(one)}`, `Both sides: ${numE(one)} × ${numE(one)}`], n > 12 ? ["Nhân xong lại lấy phần dư cho 1.000.000.007.", "Multiply and take it modulo 1,000,000,007."] : [`Mỗi cách bên này đi với <b>mọi cách</b> bên kia: ${num(answer)}.`, `Every way here goes with <b>every way</b> there: ${numE(answer)}.`], { i: n, sq: true, lines: [3, 4] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> ways.`], ["Mỗi lô một phép cộng: <b>O(n)</b>.", "One addition per plot: <b>O(n)</b>."], ["Hai phần <b>độc lập</b>? Đếm riêng rồi nhân.", "Two <b>independent</b> parts? Count each and multiply."], { i: n, sq: true, lines: [4] });
    return { answer, steps, n, K, PT, N: sm ? N.map((q) => [...q, q[0] + q[1]].map((v) => [num(v), numE(v)])) : [], sm, out: num(answer), outE: numE(answer), on: num(one), onE: numE(one) };
  },

  draw(st, g, { n, K, PT, N, sm, out, outE, on, onE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(phố quá dài để vẽ)", "(street too long to draw)"]); else { const i = st.i; if (!i) { const m = Math.min(n, 9), cw = Math.min(34, (W - 30) / m); [0, 1].forEach((q) => { for (let j = 0; j < m; j++) { const hs = q === 0 ? j % 3 === 0 : j % 2 === 1; g.box(`s${q}_${j}`, W / 2 + (j - (m - 1) / 2) * cw, y + 18 + q * 62, cw - 5, 28, { t: hs ? "▲" : "", size: 15, r: 4, c: hs ? "g1" : "line", fill: hs ? "tint" : "none", dash: !hs }); } }); g.line("rd", W / 2 - (m * cw) / 2 - 6, y + 49, W / 2 + (m * cw) / 2 + 6, y + 49, { c: "soft", w: 3, dash: true }); y += 108; note("rl", ["▲ là nhà, ô trống là lô bỏ không", "▲ is a house, a blank box is an empty plot"], { size: 13, c: "soft" }); } else { if (i <= K && !st.sq) { const [a, b] = PT[i - 1], s = 22, hh = 23, cx = [W * 0.29, W * 0.71], t0 = y + 8; g.text("h0", cx[0], t0, [`lô cuối trống: ${a.length}`, `last is empty: ${a.length}`], { size: 13, bold: true, c: "g0" }); g.text("h1", cx[1], t0, [`lô cuối có nhà: ${b.length}`, `last is a house: ${b.length}`], { size: 13, bold: true, c: "g1" }); [a, b].forEach((L, q) => L.forEach((p, r) => [...p].forEach((c, j) => g.box(`p${q}_${r}_${j}`, cx[q] + (j - (i - 1) / 2) * s, t0 + 24 + r * hh, s - 3, 19, { t: c === "1" ? "▲" : "", size: 11.5, r: 3, c: j === i - 1 ? (q ? "g1" : "g0") : c === "1" ? "g4" : "line", fill: c === "1" ? "tint" : "none", dash: c !== "1", on: j === i - 1 })))); y = t0 + 24 + PT[K - 1][0].length * hh - 6; } const rows = [N.slice(0, n).map((_, z) => String(z + 1)), ...[0, 1, 2].map((q) => N.map((v, z) => (z < i ? g.t(v[q]) : "")))]; table("t", rows, (v, r, c) => (r === 0 ? "-" : c >= i ? "" : ["", "g0", "g1", "g2"][r] + (c === i - 1 ? "!" : "")), { side: [["số lô", "plots"], ["trống", "empty"], ["nhà", "house"], ["một bên", "one side"]], sw: 56, max: 44, h: 26, size: n > 9 ? 11.5 : 13.5 }); if (st.sq) chips("sq", [[`${on} × ${on} = ${out}`, `${onE} × ${onE} = ${outE}`]], () => "g3", { size: 14 }); } }
    if (st.done) ans([`${out} cách`, `${outE} ways`]);
    g.text("floor", 0, y, "");
  },
};
