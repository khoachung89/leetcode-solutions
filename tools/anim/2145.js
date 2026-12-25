const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2145, Count the Hidden Sequences. The differences fix the shape, the first number only slides it up or down. So measure the height of the shape and count in how many places it fits into the allowed band. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of differences.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -3, 1, 3, -1], 2, 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -3, 4], 1, 6] },
    ex1: { name: ["Hình cao hơn khung", "The shape is too tall"], input: [[4, -7, 2], 3, 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(-5, 4); return [arr(r(1, 7), () => r(-4, 4)), a, a + r(0, 10)];
  },
  code: [
    ["số = 0,     thấp = 0,     cao = 0          (tạm cho số đầu tiên bằng 0)", "value = 0,     low = 0,     high = 0          (pretend the first number is 0)"],
    ["với mỗi hiệu d:", "for each difference d:"],
    ["    số += d,     cập nhật thấp và cao", "    value += d,     update low and high"],
    ["chiều cao = cao − thấp", "height = high − low"],
    ["trả về max(0,   (upper − lower) − chiều cao + 1)", "return max(0,   (upper − lower) − height + 1)"],
  ],

  record([D, L, U]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [0]; let c = 0, lo = 0, hi = 0; const T = []; D.forEach((d, i) => { c += d; const a = c < lo, b = c > hi; lo = Math.min(lo, c); hi = Math.max(hi, c); if (D.length <= 10) { P.push(c); T.push({ i, d, c, a, b, lo, hi }); } }); const h = hi - lo, fr = U - L, answer = Math.max(0, fr - h + 1), y0 = Math.min(L, lo), y1 = Math.max(U, hi), sm = D.length <= 10 && y1 - y0 <= 26, s = (v) => num(v), e = (v) => numE(v), x0 = L - lo;
    push(0, ["Dãy số bị giấu", "The hidden sequence"], [`Chỉ biết <b>hiệu</b> giữa các số liền nhau, và mọi số nằm trong [${s(L)}, ${s(U)}]. Có bao nhiêu dãy như vậy?`, `Only the <b>differences</b> between neighbours are known, and all numbers lie in [${e(L)}, ${e(U)}]. How many sequences fit?`], { df: true, k: 0 });
    push(0, [`Có ${num(answer)} dãy`, `${numE(answer)} sequence${es(answer)}`], answer ? [`Số đầu tiên từ ${s(x0)} tới ${s(x0 + answer - 1)}.`, `The first number ranges from ${e(x0)} to ${e(x0 + answer - 1)}.`] : ["Không dãy nào nằm gọn trong khung.", "No sequence fits into the band."], { k: 99, x: answer ? x0 : null, bad: !answer });
    push(1, ["Thử từng số đầu tiên?", "Try every first number?"], ["Mỗi lần thử phải dựng lại cả dãy. 200 nghìn số đầu × 100 nghìn hiệu là <b>quá chậm</b>.", "Each try rebuilds the sequence. 200 thousand starts × 100 thousand differences is <b>too slow</b>."], { df: true, k: 0 });
    push(2, ["Hình dạng đã cố định", "The shape is fixed"], ["Đổi số đầu tiên chỉ <b>trượt cả dãy</b> lên hoặc xuống. Tạm cho số đầu bằng 0 để đo hình.", "Changing the first number only <b>slides everything</b> up or down. Start at 0 to measure the shape."], { df: true, k: 1, x: 0, me: [0, 0], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Hiệu ${s(t.d)}: tới ${s(t.c)}`, `Difference ${e(t.d)}: now ${e(t.c)}`], t.a ? [`Thấp nhất giờ là <b>${s(t.lo)}</b>.`, `The low is now <b>${e(t.lo)}</b>.`] : t.b ? [`Cao nhất giờ là <b>${s(t.hi)}</b>.`, `The high is now <b>${e(t.hi)}</b>.`] : [`Vẫn trong khoảng ${s(t.lo)} tới ${s(t.hi)}.`, `Still between ${e(t.lo)} and ${e(t.hi)}.`], { df: true, i: t.i, k: t.i + 2, x: 0, me: [t.lo, t.hi], lines: [1, 2] })); else push(2, ["Cộng dồn các hiệu", "Add up the differences"], ["Chỉ cần nhớ thấp nhất và cao nhất.", "Remember only the low and the high."], { lines: [1, 2] });
    push(2, [`Hình cao ${num(h)}, khung cao ${num(fr)}`, `Shape height ${numE(h)}, band height ${numE(fr)}`], h > fr ? ["Hình <b>cao hơn khung</b>: không đặt vừa.", "The shape is <b>taller than the band</b>: it cannot fit."] : [`Số chỗ đặt: ${num(fr)} − ${num(h)} + 1 = <b>${num(answer)}</b>.`, `Places: ${numE(fr)} − ${numE(h)} + 1 = <b>${numE(answer)}</b>.`], { k: 99, x: 0, me: [lo, hi], fr: true, bad: h > fr, lines: [3, 4] });
    if (sm && answer) for (let z = 0; z < Math.min(answer, 4); z++) push(2, [`Số đầu là ${s(x0 + z)}`, `Start at ${e(x0 + z)}`], [`Dãy: ${P.map((v) => s(v + x0 + z)).join(", ")}.`, `Sequence: ${P.map((v) => e(v + x0 + z)).join(", ")}.`], { k: 99, x: x0 + z, lines: [4] });
    end([`Có <b>${num(answer)}</b> dãy.`, `<b>${numE(answer)}</b> sequence${es(answer)}.`], ["Một lượt, ba con số: <b>O(n)</b>.", "One pass, three numbers: <b>O(n)</b>."], ["Biết các hiệu là biết <b>hình dạng</b>. Còn lại chỉ là trượt nó.", "Differences give the <b>shape</b>. All that is left is sliding it."], { k: 99, x: answer ? x0 : 0, bad: !answer, lines: [4] });
    return { answer, steps, D: sm ? D : [], P: sm ? P : [], L, U, y0, y1, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { D, P, L, U, y0, y1, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { if (st.df) chips("d", D.map((v) => (v > 0 ? "+" : "") + f(v)), (_, i) => (st.i === i ? "g3!" : i < st.i ? "g3" : ""), { size: 14.5, h: 28, min: 36 }); const n = P.length, m = y1 - y0, u = Math.min(22, 200 / Math.max(1, m)), top = y + 16, Y = (v) => top + (y1 - v) * u, cw = Math.min(46, (W - 70) / Math.max(1, n - 1)), X = (i) => W / 2 + 14 + (i - (n - 1) / 2) * cw, xl = X(0) - 18, xr = X(n - 1) + 18; g.box("fr", (xl + xr) / 2, (Y(U) + Y(L)) / 2, xr - xl, (U - L) * u + 6, { t: "", r: 4, c: "g2", fill: "tint", layer: 0 }); const se = m > 13 ? 2 : 1; for (let v = y0; v <= y1; v++) if ((v - y0) % se === 0 || v === L || v === U) { if (!(se > 1 && v !== L && v !== U && (Math.abs(v - L) < 2 || Math.abs(v - U) < 2))) g.text("y" + v, xl - 14, Y(v), f(v), { size: Math.min(12.5, Math.max(11, u)), bold: v === L || v === U, c: v === L || v === U ? "g2" : "soft" }); } if (st.x != null) { P.forEach((p, i) => { if (i >= st.k) return; const v = p + st.x, c = v < L || v > U ? "red" : "g0", col = st.me ? "g0" : c; if (i) g.line("l" + i, X(i - 1), Y(P[i - 1] + st.x), X(i), Y(v), { c: "g0", w: 2.8 }); g.box("p" + i, X(i), Y(v), 12, 12, { t: "", r: 6, c: col, fill: "solid" }); }); if (st.me) { g.line("lo", xl, Y(st.me[0]), xr, Y(st.me[0]), { c: "g1", w: 2.2, dash: true }); g.line("hi", xl, Y(st.me[1]), xr, Y(st.me[1]), { c: "g1", w: 2.2, dash: true }); } } y = Y(y0) + 14; note("lg", st.me ? ["nền xanh: khung cho phép, cam: thấp và cao", "green band: allowed, orange: low and high"] : ["nền xanh: khung cho phép", "green band: allowed range"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} dãy`, `${outE} way${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
