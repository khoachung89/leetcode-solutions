const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3669, Balanced K-Factor Decomposition. List every way to write n as k factors in non-decreasing order, so each way appears once and its smallest and largest sit at the ends. Stop as soon as the next factor is too big to repeat. Viewers play, pause, step or scrub, switch language, change speed and try random numbers and counts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [36, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [44, 3] },
    ex1: { name: ["Chỉ hai thừa số", "Just two factors"], input: [100, 2] },
  },
  expected: (c) => (c.accept.length === 1 ? c.accept[0] : undefined),
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [[12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 60][r(0, 14)], r(2, 3)];
  },
  code: [
    ["đi(còn lại, số phần, nhỏ nhất):", "go(rem, parts, low):"],
    ["    nếu số phần = 1:   còn lại là thừa số cuối,   so hiệu với tốt nhất", "    if parts = 1:   rem is the last factor,   compare the difference with the best"],
    ["    với f = nhỏ nhất, nhỏ nhất + 1, …   khi f^(số phần) ≤ còn lại:", "    for f = low, low + 1, …   while f^parts ≤ rem:"],
    ["        nếu f là ước của còn lại:   chọn f,   đi(còn lại / f,  số phần − 1,  f)", "        if f divides rem:   pick f,   go(rem / f,  parts − 1,  f)"],
    ["gọi đi(n, k, 1),   return bộ tốt nhất", "call go(n, k, 1),   return the best"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ p: -1, v: n, d: 0 }], F = []; let best = null, bd = Infinity; const cur = []; const go = (rem, parts, low, u) => { if (parts === 1) { const fs = [...cur, rem], df = rem - fs[0], up = df < bd; if (up) { bd = df; best = fs; } if (N.length < 60) { N.push({ p: u, v: rem, d: k, df }); F.push({ i: N.length - 1, fs, df, up, bd, best }); } return; } for (let f = low; f ** parts <= rem; f++) if (rem % f === 0) { let w = u; if (N.length < 60) { N.push({ p: u, v: f, d: k - parts + 1 }); w = N.length - 1; } cur.push(f); go(rem / f, parts - 1, f, w); cur.pop(); } }; go(n, k, 1, 0); const answer = best, W0 = (i) => { const o = []; for (; i >= 0; i = N[i].p) o.push(i); return o; }, bl = F.find((q) => q.fs + "" === best + ""), rt = Math.round(n ** (1 / k) * 100) / 100, j = (a) => a.join(" · ");
    push(0, [`${num(n)} thành tích của ${k} số`, `${numE(n)} as a product of ${k}`], ["Muốn số lớn nhất và số nhỏ nhất <b>gần nhau nhất</b>. Được dùng số 1.", "Make the largest and smallest factor <b>as close as possible</b>. The factor 1 is allowed."], { fs: F[0].fs });
    push(0, [`Tốt nhất: ${j(best)}`, `The best: ${j(best)}`], [`Hiệu là ${best.at(-1)} − ${best[0]} = <b>${bd}</b>.`, `The difference is ${best.at(-1)} − ${best[0]} = <b>${bd}</b>.`], { fs: best });
    push(1, ["Chia đều theo căn?", "Split evenly by the root?"], [`Căn bậc ${k} là ${String(rt).replace(".", ",")}. Nhưng thừa số phải là <b>ước</b>, lấy ước gần căn nhất dễ sai.`, `The root of order ${k} is ${rt}. But factors must be <b>divisors</b>, and grabbing the nearest one can fail.`], { fs: best });
    push(1, ["Liệt kê hết có trùng không?", "Would listing everything repeat?"], ["Thứ tự không quan trọng, nên chỉ sinh theo thứ tự <b>không giảm</b>. Mỗi bộ đúng một lần.", "Order does not matter, so generate only in <b>non-decreasing</b> order. Each set appears once."], { fs: best });
    push(2, ["Chọn từng thừa số từ nhỏ đến lớn", "Pick factors from small to large"], ["Số đầu là nhỏ nhất, số cuối là lớn nhất: <b>hiệu thấy ngay</b>.", "The first is the smallest, the last the largest: <b>the difference is immediate</b>."], { seen: 0, lines: [0] });
    F.slice(0, 12).forEach((q) => push(2, [`${j(q.fs)}: hiệu ${num(q.df)}`, `${j(q.fs)}: difference ${numE(q.df)}`], q.up ? ["<b>Tốt nhất tới giờ</b>.", "<b>The best so far</b>."] : [`Không hơn ${num(q.bd)}.`, `No better than ${numE(q.bd)}.`], { seen: q.i, way: W0(q.i), bd: num(q.bd), lines: [2, 3, 1] }));
    if (F.length > 12) push(2, ["Thử nốt các bộ còn lại", "Try the rest"], [`Có ${F.length === 60 ? "rất nhiều" : num(F.length)} bộ.`, "Every remaining set is checked."], { seen: N.length - 1, bd: num(bd), lines: [2, 3, 1] });
    const f1 = N.filter((q) => q.d === 1).at(-1).v + 1; push(2, [`Vì sao dừng ở thừa số đầu ${f1 - 1}?`, `Why stop at first factor ${f1 - 1}?`], (f1) ** k > n ? [`${f1}^${k} = ${num(f1 ** k)} > ${num(n)}: các số sau không được nhỏ hơn, nên tích <b>đã vượt</b>.`, `${f1}^${k} = ${numE(f1 ** k)} > ${numE(n)}: later factors cannot be smaller, so the product <b>overshoots</b>.`] : ["Các số lớn hơn không phải ước, hoặc lũy thừa <b>đã vượt n</b>.", "Larger ones do not divide, or their power <b>exceeds n</b>."], { seen: N.length - 1, bd: num(bd), lines: [2] });
    end([`<b>[${best.join(", ")}]</b>, hiệu ${num(bd)}.`, `<b>[${best.join(", ")}]</b>, difference ${numE(bd)}.`], ["k nhỏ và cắt sớm nên chỉ còn <b>rất ít bộ</b>.", "With small k and early stopping <b>few sets</b> remain."], ["Liệt kê tổ hợp? Sinh theo <b>thứ tự không giảm</b> để khỏi trùng.", "Enumerating combinations? Generate in <b>non-decreasing order</b> to avoid repeats."], { seen: N.length - 1, way: bl && bl.i < N.length ? W0(bl.i) : [], lines: [4] });
    return { answer, steps, n, k, N };
  },

  draw(st, g, { n, k, N, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.fs) { note("pn", [`${n} = ${st.fs.join(" · ")}`, `${n} = ${st.fs.join(" · ")}`], { size: 17, bold: true, c: "ink" }); const mx = Math.max(...st.fs), H = 96, c = Math.min(60, (W - 20) / k), bs = y + H + 4; st.fs.forEach((v, i) => { const h = 6 + (H - 6) * v / mx, x = W / 2 + (i - (k - 1) / 2) * c; g.box("f" + i, x, bs - h / 2, c - 14, h, { r: 4, ...look(i === k - 1 ? "g1!" : i ? "g0" : "g2!") }); g.text("ft" + i, x, bs + 14, v, { size: 16, bold: true, c: "ink" }); }); y = bs + 26; note("fd", [`hiệu: ${st.fs[k - 1]} − ${st.fs[0]} = ${st.fs[k - 1] - st.fs[0]}`, `difference: ${st.fs[k - 1]} − ${st.fs[0]} = ${st.fs[k - 1] - st.fs[0]}`], { size: 14, bold: true }); }
    else { const lf = N.filter((q) => q.d === k).length, rr = Math.max(11, Math.min(17, (W - 10) / lf / 2 - 1.5)), way = new Set(st.way || []); tree("t", N.map((q) => q.p), (i) => (i > st.seen ? "-" : way.has(i) ? "g2!" : N[i].d === k ? "g1" : i ? "g0" : "g3"), { t: (i) => (i > st.seen ? "" : N[i].v), r: rr, gap: 54, dy: 54, size: Math.min(15, rr * 0.95), e: (i) => (i > st.seen ? "-" : way.has(i) ? "g2!" : ""), sub: (i) => (N[i].d === k && i <= st.seen ? String(N[i].df) : "") }); note("tn", ["số dưới lá: hiệu của bộ đó", "below each leaf: its difference"], { size: 13 }); if (st.bd) chips("z", [[`hiệu nhỏ nhất = ${st.bd}`, `smallest = ${st.bd}`]], () => "g2"); }
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
