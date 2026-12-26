const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3945, Digit Frequency Score. Digit times its frequency, added over the distinct digits, is just the sum of all digits, so no counting table is needed. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 3 to 7 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [72272] },
    ex1: { name: ["Có chữ số 0", "With zeros"], input: [9090] },
    ex2: { name: ["Một chữ số", "A single digit"], input: [8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const d = [r(1, 9), r(0, 9), r(1, 9)]; return [+(d[0] + arr(r(2, 6), () => d[r(0, 2)]).join(""))];
  },
  code: [
    "score = 0",
    "while n > 0:",
    "    score += n % 10",
    "    n //= 10",
    "return score",
  ],

  record([N]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = String(N).split("").map(Number), f = Array(10).fill(0); D.forEach((d) => f[d]++);
    const ds = [...new Set(D)], plain = f.reduce((s, c, d) => s + c * d, 0), prod = ds.map((d) => `${d} × ${f[d]}`).join(" + ");
    let answer = 0; for (let m = N; m > 0; m = Math.floor(m / 10)) answer += m % 10;
    if (answer !== plain) throw new Error("digit sum differs from the frequency table");
    push(0, ["Cộng chữ số × số lần xuất hiện", "Add digit × how often it appears"], ["Mỗi chữ số <b>khác nhau</b> chỉ được tính một lần, nhân với số lần nó có mặt.", "Each <b>distinct</b> digit counts once, multiplied by the number of times it appears."]);
    push(0, [`Điểm là ${answer}`, `The score is ${answer}`], [`${prod} = <b>${answer}</b>.`, `${prod} = <b>${answer}</b>.`], { gr: 1 });
    push(1, ["Lập bảng đếm 10 ô?", "Build a table of 10 counters?"], [`Đúng, nhưng phải đếm, rồi nhân, rồi cộng. Ở đây ${10 - ds.length} trong 10 ô để trống.`, `It works, but you count, then multiply, then add. Here ${10 - ds.length} of the 10 counters stay empty.`], { tb: 1 });
    push(1, ["Ý chính: phép nhân chỉ là cộng lặp lại", "Key idea: multiplying is repeated adding"], [`${ds[0]} × ${f[ds[0]]} là cộng số ${ds[0]} đúng ${f[ds[0]]} lần, bằng số lần nó có mặt. Vậy điểm chính là <b>tổng các chữ số</b>.`, `${ds[0]} × ${f[ds[0]]} adds ${ds[0]} exactly ${f[ds[0]]} time${es(f[ds[0]])}, once per appearance. So the score is just the <b>sum of the digits</b>.`], { gr: 2 });
    push(2, ["Bắt đầu với điểm 0", "Start with a score of 0"], ["Tách dần từng chữ số từ bên phải.", "Take the digits off one by one from the right."], { i: D.length, s: 0, lines: [0] });
    let s = 0; for (let i = D.length - 1; i >= 0; i--) { const o = s, rest = D.slice(0, i).join(""); s += D[i]; push(2, [`Lấy chữ số ${D[i]}: ${o} + ${D[i]} = ${s}`, `Take the digit ${D[i]}: ${o} + ${D[i]} = ${s}`], [rest ? `n % 10 cho ${D[i]}. Chia 10, n còn ${rest}.` : `n % 10 cho ${D[i]}. Chia 10, n còn 0 nên dừng.`, rest ? `n % 10 gives ${D[i]}. Divide by 10 and n is ${rest}.` : `n % 10 gives ${D[i]}. Divide by 10 and n is 0, so stop.`], { i, now: i, s, lines: [1, 2, 3] }); }
    end([`Tổng các chữ số: <b>${answer}</b>.`, `The sum of the digits: <b>${answer}</b>.`], ["Mỗi chữ số một phép cộng: <b>O(số chữ số)</b>. Không cần bảng đếm.", "One addition per digit: <b>O(number of digits)</b>. No table is needed."], ["Trước khi viết mã, thử <b>viết lại công thức</b>. Nhiều khi nó là một đại lượng quen thuộc đội lốt.", "Before coding, try to <b>rewrite the formula</b>. Often it is a familiar quantity in disguise."], { i: 0, s: answer, lines: [4] });
    return { answer, steps, D, f, ds };
  },

  draw(st, g, { D, f, ds, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const col = (d) => "g" + ds.indexOf(d) % 5;
    cells("d", D, (v, i) => (st.i === undefined ? (st.gr || st.tb ? col(v) : "g0") : st.done ? "g2" : i === st.now ? "g1#" : i < st.i ? "g0" : "g2"), { idx: false });
    y += 8;
    if (st.tb) { table("f", [f], (v) => (v ? "g1" : "line-"), { top: f.map((_, d) => d), max: 44 }); note("tn", ["trên: chữ số; trong ô: số lần xuất hiện", "above: the digit; in the box: its count"], { size: 13 }); }
    if (st.gr) ds.forEach((d, q) => { chips("g" + q + "_", st.gr === 1 ? [`${d} × ${f[d]} = ${d * f[d]}`] : [`${d} × ${f[d]}`, "=", Array(f[d]).fill(d).join(" + ")], (v) => (v === "=" ? "line" : col(d))); });
    if (st.s !== undefined && !st.done) { note("sl", ["điểm", "score"], { size: 13.5 }); cells("s", [st.s], () => (st.done ? "g2" : "g1"), { idx: false, max: 74 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
