const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2579, Count Total Number of Colored Cells. The painted area is always a diamond, and each minute adds one ring around it. The ring at distance d has 4d cells, so the total is a simple sum. Viewers play, pause, step or scrub, switch language, change speed and try random a number of minutes from 1 to 7.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["Phút đầu tiên", "The very first minute"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 7)];
  },
  code: [
    ["phút 1:   1 ô", "minute 1:   1 cell"],
    ["phút d + 1:   thêm một vành 4 × d ô", "minute d + 1:   one more ring of 4 × d cells"],
    ["tổng = 1 + 4 × (1 + 2 + … + (n − 1))", "total = 1 + 4 × (1 + 2 + … + (n − 1))"],
    ["trả về 1 + 2 × n × (n − 1)", "return 1 + 2 × n × (n − 1)"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = 1 + 2 * n * (n - 1), sm = n <= 7, tot = (t) => 1 + 2 * t * (t - 1);
    push(0, ["Mỗi phút tô thêm các ô kề cạnh", "Every minute, paint the side neighbours"], [`Bắt đầu từ một ô. Mỗi phút, mọi ô trắng <b>chung cạnh</b> với ô đã tô cũng được tô. Sau ${num(n)} phút có mấy ô?`, `Start with one cell. Each minute, every blank cell <b>sharing a side</b> with a painted one is painted too. How many after ${numE(n)} minute${es(n)}?`], { t: 1 });
    push(0, [`Sau ${num(n)} phút: ${num(answer)} ô`, `After ${numE(n)} minute${es(n)}: ${numE(answer)} cell${es(answer)}`], ["Vùng được tô luôn là <b>hình thoi</b>.", "The painted area is always <b>a diamond</b>."], { t: n });
    push(1, ["Tô thật trên lưới?", "Really paint a grid?"], ["Với n = 100.000 cần lưới tới <b>4 × 10¹⁰</b> ô. Không thể.", "For n = 100,000 the grid needs <b>4 × 10¹⁰</b> cells. Impossible."], { t: Math.min(n, 2) });
    push(2, ["Mỗi phút thêm đúng một vành", "Each minute adds exactly one ring"], ["Hỏi <b>vành mới có mấy ô</b> thay vì ô nào được tô.", "Ask <b>how many cells the new ring has</b>, not which cells are painted."], { t: 1, R: true, lines: [0] });
    if (sm) for (let t = 2; t <= n; t++) push(2, [`Phút ${t}: thêm ${4 * (t - 1)} ô`, `Minute ${t}: ${4 * (t - 1)} more cells`], [`Vành cách tâm ${t - 1} bước, bốn cạnh xiên, mỗi cạnh ${t - 1} ô. Tổng <b>${tot(t)}</b>.`, `The ring ${t - 1} step${es(t - 1)} away has four slanted sides of ${t - 1}. Total <b>${tot(t)}</b>.`], { t, R: true, hot: true, lines: [1] }); else push(2, ["Vành thứ d có 4d ô", "Ring d has 4d cells"], ["Đúng cho mọi phút.", "True for every minute."], { lines: [1] });
    push(2, ["Cộng các vành lại", "Add the rings up"], n > 1 ? [`1 + 4 × (1 + … + ${num(n - 1)}) = 1 + 2 × ${num(n)} × ${num(n - 1)} = <b>${num(answer)}</b>.`, `1 + 4 × (1 + … + ${numE(n - 1)}) = 1 + 2 × ${numE(n)} × ${numE(n - 1)} = <b>${numE(answer)}</b>.`] : ["Chỉ có ô ban đầu: <b>1</b>.", "Just the first cell: <b>1</b>."], { t: n, R: true, lines: [2, 3] });
    end([`Số ô đã tô: <b>${num(answer)}</b>.`, `Painted cells: <b>${numE(answer)}</b>.`], ["Vài phép nhân: <b>O(1)</b>.", "A few multiplications: <b>O(1)</b>."], ["n rất lớn mà chỉ hỏi một con số? <b>Tính tay vài bước đầu</b> rồi tìm công thức.", "Huge n, one number asked? <b>Work out a few cases</b> and look for a formula."], { t: n, R: true, lines: [3] });
    return { answer, steps, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hình quá lớn để vẽ)", "(picture too large to draw)"]); else { const N = Math.max(2, n), m = 2 * N - 1, c = Math.min(24, 190 / m), x0 = W / 2, y0 = y + c * m / 2 + 4, kd = ["g1", "g0", "g3", "g4", "g2", "g0", "g3"]; for (let i = -N + 1; i < N; i++) for (let j = -N + 1; j < N; j++) { const d = Math.abs(i) + Math.abs(j), on = d < st.t; g.box(`c${i}_${j}`, x0 + c * j, y0 + c * i, c - 2, c - 2, { r: 3, c: on ? (st.R ? kd[d] : "g0") : "line", fill: on ? "tint" : "pane", on: !!st.hot && d === st.t - 1 }); } y = y0 + c * m / 2 + 8; if (st.R) chips("r", Array.from({ length: n }, (_, d) => (d < st.t ? (d ? 4 * d : 1) : "?")), (_, d) => (d < st.t ? kd[d] + (st.hot && d === st.t - 1 ? "!" : "") : "~"), { size: 14, h: 28, min: 32 }); if (st.R) note("n", ["số ô của từng vành", "cells in each ring"], { size: 12.5 }); }
    if (st.done) ans([`${out} ô`, `${outE} cell${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
