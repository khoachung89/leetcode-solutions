const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3457, Eat Pizzas!. An odd day needs one heavy pizza and three light fillers; an even day must spend two heavy ones and counts only the lighter. So the very heaviest go to the odd days first. Viewers play, pause, step or scrub, switch language, change speed and try random pizza weights.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 2, 7, 5, 8, 1, 6, 4, 2, 7, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6, 7, 8]] },
    ex1: { name: ["Chỉ một ngày", "A single day"], input: [[1, 1, 1, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(4 * r(2, 4), () => r(1, 20))];
  },
  code: [
    ["sắp xếp pizza giảm dần,   ngày = n / 4", "sort pizzas descending,   days = n / 4"],
    ["số ngày lẻ = ⌈ngày / 2⌉,   số ngày chẵn = ⌊ngày / 2⌋", "odd days = ⌈days / 2⌉,   even days = ⌊days / 2⌋"],
    ["mỗi ngày lẻ:   lấy chiếc nặng nhất còn lại,   cộng nó", "each odd day:   take the heaviest left,   add it"],
    ["mỗi ngày chẵn:   lấy hai chiếc nặng nhất còn lại,   cộng chiếc nhẹ hơn", "each even day:   take the two heaviest left,   add the lighter one"],
    ["các chiếc còn lại chỉ để lót cho đủ 4", "the rest are fillers to make up 4"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [...A].sort((a, b) => b - a), D = n / 4, od = Math.ceil(D / 2), ev = D - od, sm = n <= 16; let tot = 0, i = 0; const T = [], R = Array.from({ length: Math.min(D, 6) }, () => []); for (let q = 0; q < od; q++) { tot += S[i]; if (sm) { R[2 * q].push(i); T.push({ d: 2 * q, u: i + 1, tot, v: S[i], R: R.map((z) => [...z]) }); } i++; } for (let q = 0; q < ev; q++) { tot += S[i + 1]; if (sm) { R[2 * q + 1].push(i, i + 1); T.push({ d: 2 * q + 1, u: i + 2, tot, v: S[i + 1], w: S[i], R: R.map((z) => [...z]) }); } i += 2; } const answer = tot; if (sm) { let e = i; R.forEach((z) => { while (z.length < 4) z.push(e++); }); } let gd = 0; for (let q = 0; q < D; q++) gd += S[4 * q + (q % 2)];
    push(0, [`${num(n)} chiếc pizza, mỗi ngày ăn 4 chiếc`, `${numE(n)} pizzas, four a day`], ["Ngày lẻ được tính chiếc <b>nặng nhất</b>, ngày chẵn được tính chiếc <b>nặng thứ hai</b>.", "An odd day counts <b>the heaviest</b>, an even day <b>the second heaviest</b>."], { raw: true });
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `Largest total: ${numE(answer)}`], ["Xanh lá là chiếc <b>được tính</b> trong mỗi ngày.", "Green is the one that <b>counts</b> each day."], { R: sm ? R : null, u: i, tot, all: true });
    push(1, ["Mỗi ngày ăn 4 chiếc nặng nhất?", "Eat the four heaviest each day?"], gd < answer ? [`Chỉ được <b>${num(gd)}</b>: nhiều chiếc nặng bị ăn mà không được tính.`, `Only <b>${numE(gd)}</b>: many heavy ones are eaten without counting.`] : ["Nhiều chiếc nặng sẽ bị ăn mà <b>không được tính</b>.", "Many heavy ones get eaten <b>without counting</b>."], { raw: true });
    push(2, ["Sắp xếp từ nặng tới nhẹ", "Sort from heavy to light"], [`${num(D)} ngày: <b>${num(od)}</b> ngày lẻ và <b>${num(ev)}</b> ngày chẵn.`, `${numE(D)} day${es(D)}: <b>${numE(od)}</b> odd and <b>${numE(ev)}</b> even.`], { u: 0, tot: 0, lines: [0, 1] });
    push(2, ["Ngày nào tốn ít chiếc nặng hơn?", "Which day spends fewer heavy ones?"], ["Ngày lẻ chỉ cần <b>một</b> chiếc nặng. Ngày chẵn phải tốn <b>hai</b>, một chiếc chỉ để che.", "An odd day needs <b>one</b> heavy pizza. An even day spends <b>two</b>, one of them wasted."], { u: 0, tot: 0, lines: [2, 3] });
    T.forEach((t) => push(2, t.w == null ? [`Ngày ${t.d + 1} (lẻ): lấy ${num(t.v)}`, `Day ${t.d + 1} (odd): take ${numE(t.v)}`] : [`Ngày ${t.d + 1} (chẵn): lấy ${num(t.w)} và ${num(t.v)}`, `Day ${t.d + 1} (even): take ${numE(t.w)} and ${numE(t.v)}`], t.w == null ? [`Chiếc nặng nhất còn lại được tính trọn: +<b>${num(t.v)}</b>.`, `The heaviest left counts in full: +<b>${numE(t.v)}</b>.`] : [`Chiếc ${num(t.w)} đứng đầu, nên được tính chiếc thứ hai: +<b>${num(t.v)}</b>.`, `${numE(t.w)} sits on top, so the second one counts: +<b>${numE(t.v)}</b>.`], { R: t.R, d: t.d, u: t.u, tot: t.tot, lines: [t.w == null ? 2 : 3] }));
    push(2, ["Lót cho đủ 4 chiếc", "Fill each day up to four"], ["Các chiếc nhẹ còn lại <b>luôn vừa đủ</b> và không làm đổi điểm.", "The light ones left are <b>exactly enough</b> and change nothing."], { R: sm ? R : null, u: i, all: true, tot, lines: [4] });
    end([`Tổng: <b>${num(answer)}</b>.`, `Total: <b>${numE(answer)}</b>.`], ["Sắp xếp rồi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Hai loại việc tốn khác nhau? Cho <b>loại tốn ít hơn</b> chọn trước.", "Two kinds of jobs with different costs? Let <b>the cheaper kind</b> pick first."], { R: sm ? R : null, u: i, all: true, tot, lines: [2, 3] });
    return { answer, steps, A, S, D, od, sm };
  },

  draw(st, g, { A, S, D, od, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều pizza để vẽ)", "(too many pizzas to draw)"]); else { const isC = (i) => i < od || (i - od) % 2 === 1, u = st.u || 0; note("h", st.raw ? ["cân nặng các chiếc pizza:", "the pizza weights:"] : ["sắp xếp từ nặng tới nhẹ:", "sorted, heaviest first:"], { size: 13 }); const src = st.raw ? A : S, hf = S.length > 8 ? 8 : S.length; for (let q = 0; q < S.length; q += hf) cells("s" + q, src.slice(q, q + hf), (_, i) => (st.raw ? "" : q + i < u ? (isC(q + i) ? "g2" : "g1") : u && !st.all ? "" : st.all ? "-" : ""), { idx: false, max: 40, h: 30, size: 16 });
    y += 2; const R = st.R || Array.from({ length: D }, () => []); table("d", Array.from({ length: D }, (_, d) => Array.from({ length: 4 }, (_, j) => (R[d] && R[d][j] != null ? S[R[d][j]] : ""))), (v, d, j) => { if (v === "") return "~"; const c = d % 2 ? j === 1 : j === 0; return c ? "g2" + (st.d === d || st.all ? "!" : "") : d % 2 && !j ? "g1" + (st.d === d ? "!" : "") : "-"; }, { side: Array.from({ length: D }, (_, d) => [`ngày ${d + 1}: ${d % 2 ? "thứ hai" : "đầu"}`, `day ${d + 1}: ${d % 2 ? "second" : "first"}`]), sw: 98, max: 44, h: 31, size: 16 });
    note("n", ["xanh lá: được tính; cam: chỉ để che", "green: counts; orange: only a cover"], { size: 13 }); if (st.tot != null && !st.done) chips("z", [[`tổng: ${st.tot}`, `total: ${st.tot}`]], () => "g4"); }
    if (st.done) ans([`tổng ${answer}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
