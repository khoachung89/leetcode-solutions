const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2249, Count Lattice Points Inside a Circle. Adding up the points of every circle counts shared points twice. Turn it around, visit each grid point once and ask whether any circle holds it, comparing squares so that no square root is needed. Viewers play, pause, step or scrub, switch language, change speed and try random a few small circles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 3, 2], [4, 2, 1], [4, 4, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 2, 2], [3, 4, 1]]] },
    ex1: { name: ["Hai vòng lồng nhau", "One circle inside another"], input: [[[3, 3, 2], [3, 3, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 4), () => { const q = r(1, 2); return [r(q, 5), r(q, 5), q]; })];
  },
  code: [
    ["hộp = hình chữ nhật nhỏ nhất bao mọi vòng tròn", "box = the smallest rectangle around all circles"],
    ["với mỗi điểm nguyên (p, q) trong hộp:", "for each whole-number point (p, q) in the box:"],
    ["    có vòng nào mà (p − x)² + (q − y)² ≤ r²   thì đếm thêm 1,   xét điểm kế tiếp", "    some circle has (p − x)² + (q − y)² ≤ r²:   count 1 more,   go to the next point"],
    ["trả về số đã đếm", "return the count"],
  ],

  record([C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const x1 = Math.min(...C.map((c) => c[0] - c[2])), x2 = Math.max(...C.map((c) => c[0] + c[2])), y1 = Math.min(...C.map((c) => c[1] - c[2])), y2 = Math.max(...C.map((c) => c[1] + c[2])), sm = x2 - x1 <= 8 && y2 - y1 <= 8, inn = (p, q, c) => (p - c[0]) ** 2 + (q - c[1]) ** 2 <= c[2] ** 2, P = [], T = []; let answer = 0, sum = 0; for (let p = x1; p <= x2; p++) { let k = 0; for (let q = y1; q <= y2; q++) { const h = C.reduce((a, c) => a + (inn(p, q, c) ? 1 : 0), 0); sum += h; if (h) { answer++; k++; } if (sm) P.push([p, q, h]); } if (sm) T.push({ p, k, t: answer }); } const tw = P.find((v) => v[2] > 1);
    push(0, ["Bao nhiêu điểm nguyên bị phủ?", "How many whole-number points are covered?"], ["Đếm điểm nằm <b>trong hoặc trên biên</b> của ít nhất một vòng tròn. Mỗi điểm tính <b>một lần</b>.", "Count points <b>inside or on the edge</b> of at least one circle. Each point counts <b>once</b>."], { up: -Infinity });
    push(0, [`Có ${num(answer)} điểm`, `${numE(answer)} points`], ["Các chấm xanh lá.", "The green dots."], { up: Infinity, fin: true });
    push(1, ["Cộng số điểm của từng vòng?", "Add up the points of every circle?"], sum > answer ? [`Được <b>${num(sum)}</b>, thừa ${num(sum - answer)}. Điểm nằm trong nhiều vòng (chấm đỏ) bị đếm lặp.`, `That gives <b>${numE(sum)}</b>, ${numE(sum - answer)} too many. Points in several circles (red) are counted again.`] : ["Lần này đúng vì các vòng không chung điểm. Nếu <b>chồng nhau</b> thì đếm lặp.", "Right here because no point is shared. If circles <b>overlap</b>, points repeat."], { up: Infinity, dup: true });
    push(2, ["Đứng ở từng điểm mà hỏi", "Stand on each point and ask"], ["Có vòng nào chứa tôi không? Mỗi điểm trong <b>hộp bao</b> chỉ xét một lần nên không đếm lặp.", "Does any circle hold me? Each point of the <b>surrounding box</b> is visited once, so nothing repeats."], { up: -Infinity, bx: true, lines: [0] });
    { const c = C[0], a = [c[0] + c[2], c[1]], b = [c[0] + c[2], c[1] + 1]; push(2, ["So bình phương, khỏi cần căn", "Compare squares, no root needed"], [`Điểm (${a}): ${c[2]}² + 0² = ${num(c[2] ** 2)}, <b>trên biên</b>. Điểm (${b}): ${c[2]}² + 1² = ${num(c[2] ** 2 + 1)} &gt; ${num(c[2] ** 2)}, <b>ngoài</b> vòng thứ nhất.`, `Point (${a}): ${c[2]}² + 0² = ${numE(c[2] ** 2)}, <b>on the edge</b>. Point (${b}): ${c[2]}² + 1² = ${numE(c[2] ** 2 + 1)} &gt; ${numE(c[2] ** 2)}, <b>outside</b> the first circle.`], { up: -Infinity, bx: true, tst: [a, b], lines: [2] }); }
    if (sm) T.forEach((t) => push(2, [`Cột x = ${t.p}: thêm ${t.k}`, `Column x = ${t.p}: ${t.k} more`], [`Tổng cộng <b>${t.t}</b> điểm.`, `<b>${t.t}</b> point${es(t.t)} in total.`], { up: t.p, cur: t.p, bx: true, lines: [1, 2] })); else push(2, ["Xét hết các điểm trong hộp", "Visit every point in the box"], ["Toạ độ nhỏ nên hộp chỉ có tối đa khoảng 40.000 điểm.", "Coordinates are small, so the box has at most about 40,000 points."], { lines: [1, 2] });
    end([`Có <b>${num(answer)}</b> điểm.`, `<b>${numE(answer)}</b> points.`], ["Số điểm trong hộp × số vòng: <b>O(R·C·k)</b>.", "Points in the box × circles: <b>O(R·C·k)</b>."], ["Sợ đếm lặp? Duyệt theo <b>thứ được đếm</b>, không theo thứ sinh ra nó.", "Worried about repeats? Loop over <b>the things counted</b>, not what makes them."], { up: Infinity, fin: true, lines: [3] });
    return { answer, steps, C, P, x1, x2, y1, y2, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { C, P, x1, x2, y1, y2, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(vùng quá rộng để vẽ)", "(area too large to draw)"]); else { const s = Math.min(38, (W - 70) / (x2 - x1), 250 / (y2 - y1)), xo = W / 2 - (s * (x2 - x1)) / 2 + 8, X = (p) => xo + (p - x1) * s, yb = y + 14 + (y2 - y1) * s, Y = (q) => yb - (q - y1) * s; if (st.bx) g.box("bx", (X(x1) + X(x2)) / 2, (Y(y1) + Y(y2)) / 2, (x2 - x1) * s + 18, (y2 - y1) * s + 18, { t: "", r: 6, c: "soft", fill: "none", dash: true, layer: 0 }); C.forEach((c, i) => g.box("c" + i, X(c[0]), Y(c[1]), 2 * c[2] * s, 2 * c[2] * s, { t: "", r: c[2] * s, c: "g" + [0, 3, 1, 4][i % 4], fill: "none", layer: 0 })); if (st.cur != null) g.line("cu", X(st.cur), Y(y1) + 9, X(st.cur), Y(y2) - 9, { c: "g1", w: 8, dim: true }); P.forEach(([p, q, h]) => { const on = p <= st.up && h, d = st.dup && h > 1, tt = st.tst && st.tst.findIndex((v) => v[0] === p && v[1] === q); const k = on || d || (tt != null && tt >= 0); g.box(`p${p}_${q}`, X(p), Y(q), k ? 13 : 7, k ? 13 : 7, { t: "", r: 7, c: tt === 0 ? "g2" : tt === 1 ? "red" : d ? "red" : on ? "g2" : "soft", fill: k || p > st.up ? "solid" : "pane" }); }); for (let p = x1; p <= x2; p++) g.text("tx" + p, X(p), yb + 22, String(p), { size: 12, c: st.cur === p ? "g1" : "soft", bold: st.cur === p }); for (let q = y1; q <= y2; q++) g.text("ty" + q, X(x1) - 22, Y(q), String(q), { size: 12, c: "soft" }); y = yb + 36; }
    if (st.done) ans([`${out} điểm`, `${outE} points`]);
    g.text("floor", 0, y, "");
  },
};
