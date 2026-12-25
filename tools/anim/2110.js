const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2110, Number of Smooth Descent Periods of a Stock. Count the periods by the day they end on. If the smooth descent ending today has length run, exactly run periods end today, one for each possible start. Viewers play, pause, step or scrub, switch language, change speed and try random short price lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 4, 3, 3, 2, 6, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 1, 4]] },
    ex1: { name: ["Giảm đều suốt", "A smooth descent throughout"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = [r(3, 9)]; for (let z = r(0, 8); z--;) { const p = a[a.length - 1]; a.push(r(0, 2) && p > 1 ? p - 1 : r(1, 9)); } return [a];
  },
  code: [
    ["tổng = 0,     chuỗi = 0", "total = 0,     run = 0"],
    ["với mỗi ngày i:", "for each day i:"],
    ["    giá ngày trước − giá hôm nay = 1:   chuỗi += 1;       không thì chuỗi = 1", "    yesterday's price − today's price = 1:   run += 1;       otherwise run = 1"],
    ["    tổng += chuỗi          (mỗi ngày bắt đầu trong chuỗi cho một đoạn)", "    total += run          (each start inside the run gives one period)"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, R = [], sm = n <= 10 && Math.max(...A) <= 30, T = []; let run = 0, answer = 0, w = 0, wt = 0; A.forEach((p, i) => { run = i && A[i - 1] - p === 1 ? run + 1 : 1; w = i && A[i - 1] > p ? w + 1 : 1; wt += w; answer += run; R.push(run); if (sm) T.push({ i, p, run, t: answer, br: i > 0 && run === 1, d: i ? A[i - 1] - p : null }); }); const lg = Math.max(...R), le = R.indexOf(lg);
    push(0, ["Đếm các chuỗi ngày giảm đều", "Count the smooth descents"], ["Mỗi ngày giá thấp hơn hôm trước <b>đúng 1</b>. Một ngày đơn lẻ cũng tính.", "Each day the price is <b>exactly 1</b> below the day before. A single day counts too."], {});
    push(0, [`Có ${num(answer)} chuỗi`, `${numE(answer)} period${es(answer)}`], [`Chuỗi dài nhất kéo ${num(lg)} ngày.`, `The longest one lasts ${numE(lg)} day${es(lg)}.`], { k: n, hl: [le - lg + 1, le] });
    push(1, ["Cứ giảm là được?", "Is any fall enough?"], wt > answer ? [`Đếm vậy được <b>${num(wt)}</b>, dư ${num(wt - answer)}. Giảm 2 trở lên là <b>đứt chuỗi</b>.`, `That counts <b>${numE(wt)}</b>, ${numE(wt - answer)} too many. A fall of 2 or more <b>breaks</b> the descent.`] : ["Không: phải giảm <b>đúng 1</b>. Bằng nhau hay giảm 2 đều đứt chuỗi.", "No: it must fall by <b>exactly 1</b>. Equal prices or a fall of 2 break it."], { br: true });
    push(2, ["Đếm theo ngày kết thúc", "Count by the last day"], ["Nếu chuỗi giảm đều tới hôm nay dài r ngày, thì có <b>đúng r</b> chuỗi kết thúc hôm nay.", "If the descent up to today is r days long, <b>exactly r</b> periods end today."], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Ngày ${t.i}, giá ${t.p}: thêm ${t.run}`, `Day ${t.i}, price ${t.p}: ${t.run} more`], t.d === null ? ["Ngày đầu tiên, chuỗi dài 1.", "The first day, a run of 1."] : t.run > 1 ? [`Giảm đúng 1: chuỗi dài thêm thành ${t.run}. Tổng <b>${t.t}</b>.`, `Exactly 1 lower: the run grows to ${t.run}. Total <b>${t.t}</b>.`] : [`${t.d > 0 ? `Giảm ${t.d}` : t.d === 0 ? "Bằng hôm trước" : "Giá tăng"}: chuỗi bắt đầu lại từ 1. Tổng <b>${t.t}</b>.`, `${t.d > 0 ? `A fall of ${t.d}` : t.d === 0 ? "Same as yesterday" : "The price rises"}: the run restarts at 1. Total <b>${t.t}</b>.`], { k: t.i + 1, i: t.i, hl: [t.i - t.run + 1, t.i], t: t.t, lines: [1, 2, 3] })); else push(2, ["Đi qua từng ngày", "Day by day"], ["Chỉ nhớ độ dài chuỗi hiện tại.", "Only the current run length is remembered."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> chuỗi.`, `<b>${numE(answer)}</b> period${es(answer)}.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Đếm đoạn con? Đếm <b>theo điểm kết thúc</b>.", "Counting stretches? Count them <b>by where they end</b>."], { k: n, lines: [4] });
    return { answer, steps, A: sm ? A : [], R: sm ? R : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, R, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const n = A.length, cw = Math.min(48, (W - 40) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * cw, mx = Math.max(...A), mn = Math.min(...A), u = Math.min(30, 130 / Math.max(1, mx - mn)), y0 = y + 20, Y = (v) => y0 + (mx - v) * u, h = st.hl; if (h) { const a = X(h[0]) - 19, b = X(h[1]) + 19; g.box("hl", (a + b) / 2, (Y(mx) + Y(mn)) / 2, b - a, (mx - mn) * u + 38, { t: "", r: 8, c: "g2", fill: "tint", layer: 0 }); } A.forEach((v, i) => { if (i) { const ok = A[i - 1] - v === 1, bf = st.br && A[i - 1] - v > 1; g.line("l" + i, X(i - 1), Y(A[i - 1]), X(i), Y(v), { c: bf ? "red" : ok ? "g0" : "soft", w: ok || bf ? 3 : 1.6, dash: !ok && !bf }); } }); A.forEach((v, i) => g.box("p" + i, X(i), Y(v), 27, 27, { t: String(v), size: 14, bold: true, r: 14, c: st.i === i ? "g1" : "g0", fill: st.i === i ? "solid" : "pane", on: true })); const yb = Y(mn) + 46; if (st.k != null) { A.forEach((_, i) => { const on = i < st.k; g.box("r" + i, X(i), yb, Math.min(34, cw - 5), 28, { t: on ? String(R[i]) : "", size: 15, bold: true, r: 5, c: on ? "g2" : "line", fill: on ? "tint" : "none", dash: !on, on: st.i === i }); }); y = yb + 20; note("rl", ["số chuỗi kết thúc ở ngày đó", "periods ending on that day"], { size: 12.5, c: "soft" }); if (st.t != null) chips("t", [[`tổng: ${st.t}`, `total: ${st.t}`]], () => "g2", { size: 14, h: 27 }); } else y = yb - 16; }
    if (st.done) ans([`${out} chuỗi`, `${outE} period${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
