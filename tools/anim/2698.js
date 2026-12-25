const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2698, Find the Punishment Number of an Integer. Square a number and try each way of cutting its digits. A red line marks a cut; the pieces are added and compared with the number itself. All numbers that work are listed at the end with their cut. Viewers play, pause, step or scrub, switch language, change speed and try random a limit n up to 60.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [50] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [37] },
    ex1: { name: ["Trường hợp nhỏ", "A small case"], input: [10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 60)];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với i từ 1 đến n:", "for i from 1 to n:"],
    ["    cắt được(i², i):   tổng += i²", "    can cut(i², i):   total += i²"],
    ["cắt được(số, đích):     số = đích thì được", "can cut(number, target):     yes if number = target"],
    ["    số < đích hoặc đích < 0:   không được", "    number < target or target < 0:   no"],
    ["    thử đoạn cuối dài 1, 2, …:   cắt được(phần còn lại,   đích − đoạn cuối)", "    try a last piece of 1, 2, … digits:   can cut(the rest,   target − last piece)"],
    ["trả về tổng", "return total"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const tr = (i) => { const q = String(i * i), d = q.length, L = []; for (let m = 0; m < 1 << (d - 1); m++) { const p = []; let c = q[0]; for (let k = 1; k < d; k++) { if (m >> (k - 1) & 1) { p.push(c); c = q[k]; } else c += q[k]; } p.push(c); L.push({ m, p: p.join(" + "), v: p.reduce((a, b) => a + Number(b), 0) }); } return L; };
    let answer = 0; const F = []; for (let i = 1; i <= n; i++) { const h = tr(i).find((x) => x.v === i); if (h) { answer += i * i; if (F.length < 9) F.push({ i, q: i * i, p: h.p, m: h.m }); } } let fo = F[0]; F.forEach((f) => { if (f.i < 100) fo = f; }); const bad = fo.i > 1 ? fo.i - 1 : null, LF = tr(fo.i), hit = LF.findIndex((x) => x.v === fo.i), all = LF[LF.length - 1], fo2 = F.length > 1;
    push(0, ["Cắt i² để cộng lại thành i", "Cut i² so that the pieces add to i"], ["Tìm các số i từ 1 đến n làm được vậy, rồi cộng <b>bình phương</b> của chúng.", "Find each i from 1 to n where this works, then add up their <b>squares</b>."], { i: fo.i, q: fo.q, m: 0 });
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], [`Ví dụ ${fo.i}² = ${fo.q}, cắt thành <b>${fo.p}</b> = ${fo.i}.`, `For example ${fo.i}² = ${fo.q}, cut as <b>${fo.p}</b> = ${fo.i}.`], { i: fo.i, q: fo.q, m: fo.m, v: fo.i, p: fo.p });
    push(1, ["Chỉ cộng từng chữ số?", "Just add the digits?"], all.v === fo.i ? [`Với ${fo.i} thì đúng, nhưng các số khác cần đoạn <b>dài hơn</b>, như 100 = 10 + 0.`, `It works for ${fo.i}, but others need <b>longer pieces</b>, like 100 = 10 + 0.`] : [`${all.p} = <b>${all.v}</b>, không phải ${fo.i}. Đoạn có thể dài hơn một chữ số.`, `${all.p} = <b>${all.v}</b>, not ${fo.i}. Pieces may be longer than one digit.`], { i: fo.i, q: fo.q, m: all.m, v: all.v, p: all.p });
    push(2, ["Mỗi khe: cắt hoặc không", "Each gap: cut or not"], [`${fo.q} có ${String(fo.q).length - 1} khe, nên chỉ có <b>${LF.length}</b> cách cắt. Thử hết được.`, `${fo.q} has ${String(fo.q).length - 1} gap${es(String(fo.q).length - 1)}, so just <b>${LF.length}</b> way${es(LF.length)}. Try them all.`], { i: fo.i, q: fo.q, m: 0, lines: [1, 3, 5] });
    LF.slice(0, hit + 1).forEach((x) => push(2, [`${x.p}${x.p.includes("+") ? ` = ${x.v}` : ""}`, `${x.p}${x.p.includes("+") ? ` = ${x.v}` : ""}`], x.v === fo.i ? [`Đúng bằng <b>${fo.i}</b>. Cộng ${fo.q} vào tổng.`, `Exactly <b>${fo.i}</b>. Add ${fo.q} to the total.`] : [`Không bằng ${fo.i}, thử cách khác.`, `Not ${fo.i}, try another.`], { i: fo.i, q: fo.q, m: x.m, v: x.v, p: x.p, lines: x.v === fo.i ? [2, 3] : [3, 5] }));
    if (bad && bad > 3) push(2, [`Còn ${bad} thì không được`, `But ${bad} does not work`], [`${bad}² = ${bad * bad}: không cách cắt nào ra <b>${bad}</b>. Bỏ qua.`, `${bad}² = ${bad * bad}: no cut gives <b>${bad}</b>. Skip it.`], { i: bad, q: bad * bad, m: 0, S: tr(bad).map((x) => x.v), lines: [3, 4, 5] });
    push(2, ["Làm với mọi số", "Do it for every number"], [n > 100 ? "Đây là vài số đầu tiên làm được." : `Từ 1 đến ${n} có <b>${F.length}</b> số làm được.`, n > 100 ? "Here are the first few that work." : `From 1 to ${n}, <b>${F.length}</b> work${F.length === 1 ? "s" : ""}.`], { all: true, lines: [1, 2] });
    end([`Tổng các bình phương: <b>${num(answer)}</b>.`, `The sum of squares: <b>${numE(answer)}</b>.`], ["Mỗi số d chữ số thử 2^(d−1) cách, d ≤ 7: <b>O(n · 2^d)</b>.", "2^(d−1) ways for d digits, d ≤ 7: <b>O(n · 2^d)</b>."], ["Ít chỗ để cắt? <b>Thử hết</b> bằng quay lui là đủ.", "Few places to cut? <b>Try them all</b> with backtracking."], { all: true, lines: [6] });
    return { answer, steps, n, F, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, F, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.all) { table("F", F.map((f) => [`${f.i}² = ${f.q}`, f.p]), (v, i, j) => (j ? "g2" : ""), { max: 130, h: 27, size: 13.5 }); } else { const q = String(st.q), top = y; note("h", `${st.i}² =`, { size: 16, bold: true }); y += 4; const t2 = y, C = cells("a", [...q], () => (st.v == null ? "" : st.v === st.i ? "g2" : "g1"), { idx: false, max: 46 }); for (let k = 1; k < q.length; k++) { const x = (C.X(k - 1) + C.X(k)) / 2, on = st.m >> (k - 1) & 1; g.line("c" + k, x, t2 - 5, x, t2 + C.h + 5, { c: on ? "red" : "soft", w: on ? 3.4 : 1.2, dash: !on, dim: !on }); } y += 8; if (st.S) { note("sn", ["tổng của mọi cách cắt:", "sums of all the cuts:"], { size: 12.5 }); chips("S", st.S, () => "red", { size: 13, h: 26, min: 34 }); } else if (st.v != null) chips("z", [`${st.p} = ${st.v}`.replace(/^(\d+) = \d+$/, "$1"), [`cần: ${st.i}`, `need: ${st.i}`]], (_, i) => (i ? "" : st.v === st.i ? "g2!" : "g1"), { size: 14 }); }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
