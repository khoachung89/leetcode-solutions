const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2929, Distribute Candies Among Children II. Every way to split the candies is a dot in a triangle. A child who gets too many cuts off a corner; count the whole triangle, subtract the three corners, add back where corners overlap. Viewers play, pause, step or scrub, switch language, change speed and try random small n and limit.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 2] },
    ex1: { name: ["Giới hạn không cản gì", "The limit never matters"], input: [3, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 11), r(1, 5)];
  },
  code: [
    ["cách(m) = (m + 2)(m + 1) / 2          (chia m viên cho 3 đứa, không giới hạn;   m < 0 thì 0)", "ways(m) = (m + 2)(m + 1) / 2          (m candies for 3 children, no limit;   0 if m < 0)"],
    ["quá = limit + 1          (đưa trước ngần này cho đứa vượt giới hạn)", "over = limit + 1          (hand this many first to a child who breaks the limit)"],
    ["trả về cách(n)   − 3 · cách(n − quá)   + 3 · cách(n − 2 · quá)   − cách(n − 3 · quá)", "return ways(n)   − 3 · ways(n − over)   + 3 · ways(n − 2 · over)   − ways(n − 3 · over)"],
  ],

  record([n, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const wy = (m) => (m >= 0 ? (m + 2) * (m + 1) / 2 : 0), o = K + 1, w0 = wy(n), w1 = wy(n - o), w2 = wy(n - 2 * o), w3 = wy(n - 3 * o), a1 = w0 - 3 * w1, a2 = a1 + 3 * w2, answer = a2 - w3, sm = n <= 10;
    push(0, [`Chia ${num(n)} viên kẹo cho 3 đứa trẻ`, `Split ${numE(n)} cand${n === 1 ? "y" : "ies"} among 3 children`], [`Mỗi đứa nhận nhiều nhất <b>${num(K)}</b> viên. Có mấy cách?`, `Each gets at most <b>${numE(K)}</b>. In how many ways?`], { p: 0 });
    push(0, [`Có ${num(answer)} cách`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ["Mỗi chấm là một cách chia. Chấm xanh lá là cách hợp lệ.", "Each dot is one way to split. Green dots are allowed."], { p: 9 });
    push(1, ["Thử mọi cặp cho hai đứa đầu?", "Try all pairs for the first two?"], ["n tới một triệu: <b>O(n²)</b> là một nghìn tỉ lần thử.", "With n up to a million, <b>O(n²)</b> is a trillion tries."], { p: 0 });
    push(2, ["Mọi cách chia xếp thành tam giác", "All splits form a triangle"], [`Càng gần một góc, đứa trẻ ở góc ấy càng được nhiều. Có (${num(n)} + 2)(${num(n)} + 1) / 2 = <b>${num(w0)}</b> chấm.`, `The nearer a corner, the more that child gets. There are (${numE(n)} + 2)(${numE(n)} + 1) / 2 = <b>${numE(w0)}</b> dots.`], { p: 1, r: num(w0), lines: [0] });
    push(2, [`Đứa thứ nhất nhận từ ${num(o)} viên`, `Child 1 gets ${numE(o)} or more`], w1 ? [`Đưa trước ${num(o)} viên, còn ${num(n - o)} viên chia tùy ý: <b>${num(w1)}</b> cách, một góc tam giác.`, `Hand over ${numE(o)} first, split the other ${numE(n - o)} freely: <b>${numE(w1)}</b> ways, a corner.`] : ["Không đủ kẹo để vượt giới hạn: <b>0</b> cách.", "Too few candies to break the limit: <b>0</b> ways."], { p: 2, r: num(w0), lines: [1] });
    push(2, ["Trừ cả ba góc", "Subtract all three corners"], [`${num(w0)} − 3 × ${num(w1)} = <b>${num(a1)}</b>.${w2 ? " Chỗ hai góc chồng nhau bị trừ hai lần." : ""}`, `${numE(w0)} − 3 × ${numE(w1)} = <b>${numE(a1)}</b>.${w2 ? " Where two corners overlap, it was taken twice." : ""}`], { p: 3, r: num(a1), lines: [2] });
    push(2, w2 ? ["Cộng lại chỗ chồng nhau", "Add back the overlaps"] : ["Hai góc không chồng nhau", "No two corners overlap"], w2 ? [`${num(a1)} + 3 × ${num(w2)}${w3 ? ` − ${num(w3)}` : ""} = <b>${num(answer)}</b>.${w3 ? " (Chỗ cả ba cùng vượt lại trừ đi.)" : ""}`, `${numE(a1)} + 3 × ${numE(w2)}${w3 ? ` − ${numE(w3)}` : ""} = <b>${numE(answer)}</b>.${w3 ? " (Where all three break it, subtract again.)" : ""}`] : ["Hai đứa cùng vượt thì cần nhiều kẹo hơn số đang có.", "Two children over the limit would need more candies than there are."], { p: 4, r: num(answer), lines: [2] });
    end([`Có <b>${num(answer)}</b> cách.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> way${es(answer)}.`], ["Bốn phép tính: <b>O(1)</b>.", "Four little formulas: <b>O(1)</b>."], ["Có <b>giới hạn trên</b>? Bỏ giới hạn, rồi trừ phần vượt bằng bao hàm và loại trừ.", "An <b>upper limit</b>? Drop it, then remove the excess by inclusion and exclusion."], { p: 9, lines: [2] });
    return { answer, steps, n, K, o, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { n, K, o, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(tam giác quá lớn để vẽ)", "(triangle too large to draw)"]); else { const u = Math.min(30, (W - 30) / (n + 1)), v = u * 0.87, y0 = y + 34, d = Math.min(25, u - 2); g.text("c1", W / 2, y0 - 24, ["đứa 1", "child 1"], { size: 13, bold: true, c: "g0" }); for (let i = 0; i <= n; i++) for (let j = 0; j <= i; j++) { const a = n - i, b = i - j, c = j, ov = [a, b, c].filter((q) => q >= o).length, p = st.p; let t = "", lk = ""; if (p === 9) lk = ov ? "-" : "g2#"; else if (p === 1) { t = "1"; lk = "g2"; } else if (p === 2) { t = "1"; lk = a >= o ? "g1!" : "g2"; } else if (p === 3) { const q = 1 - ov; t = String(q).replace("-", "−"); lk = q === 1 ? "g2" : q === 0 ? "" : "red#"; } else if (p === 4) { t = ov ? "0" : "1"; lk = ov ? "" : "g2#"; } g.box("d" + i + "_" + j, W / 2 + (j - i / 2) * u, y0 + i * v, d, d, { t, size: Math.min(13, d - 9), bold: true, r: d / 2, ...look(lk) }); } y = y0 + n * v + d / 2 + 16; const ex = Math.max(34, n * u / 2); g.text("c2", Math.max(30, W / 2 - ex), y, ["đứa 2", "child 2"], { size: 13, bold: true, c: "g0" }); g.text("c3", Math.min(W - 30, W / 2 + ex), y, ["đứa 3", "child 3"], { size: 13, bold: true, c: "g0" }); y += 16; }
    chips("z", [`n = ${n}`, `limit = ${K}`, ...(st.r ? [[`đang có: ${st.r}`, `so far: ${st.r}`]] : [])], (_, i) => (i > 1 ? "g4" : "soft"), { size: 13 });
    if (st.done) ans([`${out} cách`, `${outE} ${one ? "way" : "ways"}`]);
    g.text("floor", 0, y, "");
  },
};
