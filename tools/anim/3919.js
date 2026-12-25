const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3919, Minimum Cost to Move Between Indices. A long jump costs exactly the gaps it flies over, so walking cell by cell is never worse; each gap gets one price per direction and two prefix arrays answer every query. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 6, 13, 15], [[0, 4], [4, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-5, -2, 3], [[0, 2], [2, 0], [1, 2]]] },
    ex1: { name: ["Các số cách đều nhau", "Evenly spaced"], input: [[1, 2, 3, 4, 5], [[0, 4], [2, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 6), A = [r(-9, 9)]; while (A.length < n) A.push(A.at(-1) + r(1, 9)); return [A, arr(r(1, 3), () => [r(0, n - 1), r(0, n - 1)])];
  },
  code: [
    ["gần[i] = chỉ số kề có giá trị gần hơn        (hòa thì bên trái)", "near[i] = the adjacent index with the closer value        (ties go left)"],
    ["với mỗi khoảng i ↔ i + 1,  hiệu g:", "for each gap i ↔ i + 1,  difference g:"],
    ["    phải += 1 nếu gần[i] = i + 1,  ngược lại += g", "    right += 1 if near[i] = i + 1,  otherwise += g"],
    ["    trái += 1 nếu gần[i + 1] = i,  ngược lại += g", "    left += 1 if near[i + 1] = i,  otherwise += g"],
    ["    ghi lại hai tổng cộng dồn", "    store both running sums"],
    ["truy vấn (l, r):   l ≤ r:  phải[r] − phải[l],   ngược lại:  trái[l] − trái[r]", "query (l, r):   l ≤ r:  right[r] − right[l],   otherwise:  left[l] − left[r]"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, cl = A.map((v, i) => (i === 0 ? 1 : i === n - 1 ? n - 2 : v - A[i - 1] <= A[i + 1] - v ? i - 1 : i + 1)), gr = [], gl = [], R = [0], L = [0]; for (let i = 0; i < n - 1; i++) { const g = A[i + 1] - A[i]; gr.push(cl[i] === i + 1 ? 1 : g); gl.push(cl[i + 1] === i ? 1 : g); R.push(R[i] + gr[i]); L.push(L[i] + gl[i]); }
    const answer = Q.map(([l, r]) => (l <= r ? R[r] - R[l] : L[l] - L[r])), show = answer.slice(0, 8).map(num).join("; "), showE = answer.slice(0, 8).map(numE).join("; "), q0 = Q.findIndex(([l, r]) => Math.abs(l - r) > 1), e = q0 < 0 ? 0 : q0, jump = Math.abs(A[Q[e][1]] - A[Q[e][0]]);
    push(0, ["Hai cách di chuyển", "Two ways to move"], ["Nhảy tới đâu cũng được, tốn bằng <b>hiệu hai giá trị</b>. Hoặc bước sang <b>hàng xóm gần nhất</b>, chỉ tốn 1.", "Jump anywhere for <b>the difference of the values</b>. Or step to <b>the nearest neighbour</b> for just 1."], {});
    push(0, ["Trả lời nhiều truy vấn", "Answer many queries"], [`Mỗi truy vấn: đi từ l tới r rẻ nhất bao nhiêu? Đáp án: <b>${show}</b>.`, `Each query: what is the cheapest way from l to r? Answers: <b>${showE}</b>.`], { q: Q.length });
    push(1, ["Nhảy thẳng một phát?", "One direct jump?"], answer[e] < jump ? [`Từ ${Q[e][0]} tới ${Q[e][1]} nhảy thẳng tốn <b>${num(jump)}</b>. Đi từng ô chỉ tốn ${num(answer[e])}.`, `From ${Q[e][0]} to ${Q[e][1]} a direct jump costs <b>${numE(jump)}</b>. Cell by cell it is only ${numE(answer[e])}.`] : ["Nhảy thẳng tốn đúng bằng tổng các khoảng nó bay qua, nên <b>không bao giờ rẻ hơn</b> đi từng ô.", "A direct jump costs exactly the gaps it flies over, so it is <b>never cheaper</b> than walking."], { arc: Q[e] });
    push(1, ["Tìm đường ngắn nhất cho từng truy vấn?", "A shortest path for every query?"], ["Mọi cặp ô đều có cạnh: 100.000 ô là <b>10 tỉ</b> cạnh, lại có 100.000 truy vấn.", "Every pair is joined: 100,000 cells make <b>10 billion</b> edges, and there are 100,000 queries."], {});
    push(2, ["Hàng xóm gần nhất của mỗi ô", "Each cell's nearest neighbour"], [`Mũi tên chỉ sang bên gần hơn. Hai bên bằng nhau thì chọn <b>bên trái</b>.`, "Arrows point to the closer side. On a tie, choose <b>the left</b>."], { near: true, lines: [0] });
    push(2, ["Giá đi sang phải qua từng khoảng", "Price of each gap going right"], [`Đúng chiều mũi tên thì tốn 1, không thì tốn cả khoảng: <b>${gr.slice(0, 8).map(num).join("; ")}</b>.`, `With the arrow it costs 1, otherwise the whole gap: <b>${gr.slice(0, 8).map(numE).join("; ")}</b>.`], { near: true, gr: true, lines: [1, 2] });
    push(2, ["Giá đi sang trái thì khác", "Going left costs differently"], [`Xét mũi tên của ô bên phải: <b>${gl.slice(0, 8).map(num).join("; ")}</b>.`, `Now the arrow of the right-hand cell decides: <b>${gl.slice(0, 8).map(numE).join("; ")}</b>.`], { near: true, gr: true, gl: true, lines: [1, 3] });
    push(2, ["Cộng dồn mỗi chiều một mảng", "One running sum per direction"], ["Tổng giá trên một đoạn = <b>hiệu hai số cộng dồn</b>.", "The price of a stretch = <b>the difference of two running sums</b>."], { gr: true, gl: true, pre: true, lines: [4] });
    Q.slice(0, 5).forEach(([l, r], i) => push(2, [`Từ ${l} tới ${r}: ${num(answer[i])}`, `From ${l} to ${r}: ${numE(answer[i])}`], l === r ? ["Đứng yên, <b>không tốn gì</b>.", "Stay put, <b>nothing to pay</b>."] : l < r ? [`Sang phải: ${num(R[r])} − ${num(R[l])} = <b>${num(answer[i])}</b>.`, `Going right: ${numE(R[r])} − ${numE(R[l])} = <b>${numE(answer[i])}</b>.`] : [`Sang trái: ${num(L[l])} − ${num(L[r])} = <b>${num(answer[i])}</b>.`, `Going left: ${numE(L[l])} − ${numE(L[r])} = <b>${numE(answer[i])}</b>.`], { gr: true, gl: true, pre: true, go: [l, r], q: i + 1, lines: [5] }));
    end([`Đáp án: <b>${show}</b>.`, `The answers: <b>${showE}</b>.`], ["Dựng hai mảng một lần, mỗi truy vấn chỉ <b>một phép trừ</b>.", "Build two arrays once; each query is <b>one subtraction</b>."], ["Một bước dài có thể thay bằng nhiều bước ngắn không đắt hơn? Vậy <b>chỉ cần xét bước ngắn</b>.", "Can a long step be split into short ones at no extra cost? Then <b>only the short ones matter</b>."], { gr: true, gl: true, pre: true, q: Q.length, lines: [5] });
    return { answer, steps, A, Q, n, cl, gr, gl, R, L };
  },

  draw(st, g, { A, Q, n, cl, gr, gl, R, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(74, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, bw = Math.min(38, c * .62), m = (v) => String(v).replace("-", "−"), up = st.gr || st.arc ? 44 : 4, y1 = y + up + 18, gR = st.go && st.go[0] < st.go[1], on = (i) => st.go && i >= Math.min(...st.go) && i < Math.max(...st.go);
    A.forEach((v, i) => { const e = (st.go && st.go.includes(i)) || (st.arc && st.arc.includes(i)); g.box("a" + i, X(i), y1, bw, 34, { t: m(v), size: Math.min(17, bw / String(v).length * 1.5), bold: true, r: 6, c: e ? "g0" : "line", ink: "ink", fill: e ? "tint" : "pane", on: e }); g.text("i" + i, X(i), y1 + 27, i, { size: 12.5 }); });
    if (st.arc && st.arc[0] !== st.arc[1]) { const [a, b] = st.arc; g.line("j", X(a), y1 - 19, X(b), y1 - 19, { bend: (b > a ? 1 : -1) * 34, c: "red", w: 3, arrow: true }); }
    const arc = (k, i, d, v, hot) => { const s = d > 0 ? -1 : 1, yy = y1 + (d > 0 ? -20 : 38), a = d > 0 ? X(i) + 5 : X(i + 1) - 5, b = d > 0 ? X(i + 1) - 5 : X(i) + 5, col = hot ? "g2" : d > 0 ? "g0" : "g1"; g.line(k + i, a, yy, b, yy, { bend: 9, c: col, w: hot ? 4 : 2, arrow: true }); g.text(k + "t" + i, (a + b) / 2, yy + s * 17, m(v), { size: 14.5, bold: true, c: col }); };
    if (st.gr) gr.forEach((v, i) => arc("r", i, 1, v, gR && on(i))); if (st.gl) gl.forEach((v, i) => arc("l", i, -1, v, st.go && !gR && on(i)));
    y = y1 + (st.gl ? 68 : 38); if (st.near) chips("n", cl.map((v, i) => `${i} ${v < i ? "←" : "→"}`), () => "g3", { size: 14 }); if (st.near) note("nn", ["mũi tên: bên gần hơn của mỗi ô", "arrows: the closer side of each cell"], { size: 13 });
    if (st.pre) table("p", [R.map(m), L.map(m)], (v, i, j) => (st.go && st.go[0] !== st.go[1] && st.go.includes(j) && (i === 0) === gR ? "g2!" : i ? "g1" : "g0"), { side: [["phải", "right"], ["trái", "left"]], sw: 40, max: 52, h: 32 });
    chips("q", Q.map(([l, r], i) => (st.q && i < st.q ? `${l} → ${r}: ${answer[i]}` : `${l} → ${r}`)), (v, i) => (st.q && i < st.q ? "g2" + (i === st.q - 1 && !st.done ? "!" : "") : ""), { size: 14 }); if (st.done) ans([`đã trả lời ${Q.length} truy vấn`, `${Q.length} quer${Q.length === 1 ? "y" : "ies"} answered`]);
    g.text("floor", 0, y, "");
  },
};
