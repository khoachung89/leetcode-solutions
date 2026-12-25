const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1631, Path With Minimum Effort. The cost of a route is its largest single step, and adding more steps can never lower it. So the same idea as shortest path works: always settle the cell that is cheapest to reach. Viewers play, pause, step or scrub, switch language, change speed and try random height grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[6, 3, 4, 8], [4, 2, 6, 3], [9, 2, 8, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 2], [3, 8, 2], [5, 3, 5]]] },
    ex1: { name: ["Đi vòng để khỏi leo", "Going around to avoid climbing"], input: [[[1, 2, 1], [1, 9, 1], [1, 1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const R = r(1, 4), C = r(1, 4); return [arr(R, () => arr(C, () => r(1, 9)))];
  },
  code: [
    ["tốt nhất[ô] = ∞,     riêng ô đầu = 0,     hàng đợi = [ô đầu]", "best[cell] = ∞,     except the start = 0,     queue = [start]"],
    ["lặp:     lấy ô có công sức nhỏ nhất", "repeat:     take the cell with the least effort"],
    ["    là ô đích → trả về công sức của nó", "    it is the target → return its effort"],
    ["    với mỗi ô kề:     mới = max(công sức, chênh lệch)", "    for each neighbor:     new = max(effort, height difference)"],
    ["        mới &lt; tốt nhất[kề]:     ghi lại,     cho vào hàng đợi", "        new &lt; best[neighbor]:     save it,     add to the queue"],
  ],

  record([H]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const R = H.length, C = H[0].length, N = R * C, sm = N <= 20 && C <= 6 && Math.max(...H.flat()) <= 99, B = Array(N).fill(Infinity), hv = (c) => H[Math.floor(c / C)][c % C], nb = (c) => { const i = Math.floor(c / C), j = c % C, o = []; if (i + 1 < R) o.push(c + C); if (i) o.push(c - C); if (j + 1 < C) o.push(c + 1); if (j) o.push(c - 1); return o; }, par = {}, T = [], heap = [[0, 0]], dn = new Set(), hp = (x) => { heap.push(x); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pp = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let k = 2 * i + 1; if (k >= heap.length) break; if (k + 1 < heap.length && heap[k + 1][0] < heap[k][0]) k++; if (heap[i][0] <= heap[k][0]) break; [heap[k], heap[i]] = [heap[i], heap[k]]; i = k; } } return t; }; B[0] = 0; while (heap.length) { const [e, c] = pp(); if (dn.has(c)) continue; dn.add(c); const ch = []; if (c !== N - 1) for (const z of nb(c)) { const v = Math.max(e, Math.abs(hv(z) - hv(c))); if (v < B[z]) { B[z] = v; par[z] = c; hp([v, z]); ch.push(z); } } if (sm) T.push({ c, e, ch, B: B.map((v) => (v === Infinity ? null : v)), D: [...dn] }); if (c === N - 1) break; } const answer = B[N - 1], P = []; if (sm) { let c = N - 1; while (c !== undefined) { P.unshift(c); c = par[c]; } } let ge = 0, G = [0]; if (sm) { let c = 0; const S = new Set([0]); while (c !== N - 1) { let b = null; for (const z of nb(c)) if (!S.has(z)) { const v = Math.abs(hv(z) - hv(c)); if (!b || v < b[0]) b = [v, z]; } if (!b) { ge = -1; break; } ge = Math.max(ge, b[0]); c = b[1]; S.add(c); G.push(c); } } const bad = sm && N > 1 && ge !== answer, ph = P.map(hv).join(" → ");
    push(0, ["Tránh bước leo dốc nhất", "Avoid the steepest step"], ["Đi từ góc trên trái tới góc dưới phải. Công sức là <b>chênh lệch lớn nhất</b> giữa hai ô liền nhau trên đường. Tìm công sức nhỏ nhất.", "Go from the top left to the bottom right. The effort is the <b>largest height difference</b> between neighbors on the way. Find the smallest effort."], {});
    push(0, [`Công sức nhỏ nhất: ${num(answer)}`, `Least effort: ${numE(answer)}`], P.length && P.length <= 12 ? [`${ph}.`, `${ph}.`] : [`Lưới ${num(R)} × ${num(C)}.`, `A ${numE(R)} × ${numE(C)} grid.`], { P });
    push(1, ["Cứ bước sang ô chênh ít nhất?", "Always step where it differs least?"], bad ? [ge < 0 ? "Đi vào <b>ngõ cụt</b>, hết ô để bước." : `Đầu đường thì êm, cuối cùng gặp bước chênh <b>${ge}</b>.`, ge < 0 ? "It walks into a <b>dead end</b>." : `Smooth at first, then it hits a step of <b>${ge}</b>.`] : ["Đi êm lúc đầu có thể dẫn tới một <b>bước rất dốc</b> về sau.", "A smooth start may lead to a <b>very steep step</b> later."], { P: G, bad });
    push(2, ["Đi thêm không bao giờ làm nhẹ đi", "Going on never makes it lighter"], ["Công sức tới ô mới là <b>max(công sức cũ, chênh lệch)</b>, chỉ tăng hoặc giữ. Nên ô đang <b>nhẹ nhất</b> trong hàng đợi là chốt được ngay.", "The effort to a new cell is <b>max(old effort, difference)</b>, which never drops. So the <b>lightest</b> cell in the queue can be settled at once."], { B: sm ? B.map((_, i) => (i ? null : 0)) : [], D: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.c === N - 1 ? [`Lấy ô đích: ${t.e}`, `Take the target: ${t.e}`] : [`Lấy ô cao ${hv(t.c)}, công sức ${t.e}`, `Take height ${hv(t.c)}, effort ${t.e}`], t.c === N - 1 ? ["Lần đầu lấy ra ô đích là <b>xong</b>.", "The first time the target comes out, we are <b>done</b>."] : t.ch.length ? [t.ch.map((z) => `sang ${hv(z)}: <b>${t.B[z]}</b>`).join(", ").replace(/^s/, "S") + ".", t.ch.map((z) => `to ${hv(z)}: <b>${t.B[z]}</b>`).join(", ").replace(/^t/, "T") + "."] : ["Không làm ô kề nào nhẹ hơn.", "No neighbor gets lighter."], { B: t.B, D: t.D, c: t.c, ch: t.ch, lines: t.c === N - 1 ? [1, 2] : t.ch.length ? [1, 3, 4] : [1, 3] })); else push(2, ["Chốt dần từng ô", "Settle cell by cell"], [`Lưới có ${num(N)} ô.`, `The grid has ${numE(N)} cells.`], { lines: [1, 2, 3, 4] });
    end([`Công sức nhỏ nhất: <b>${num(answer)}</b>.`, `The least effort is <b>${numE(answer)}</b>.`], ["R × C ô, hàng đợi ưu tiên: <b>O(R·C·log(R·C))</b>.", "R × C cells with a priority queue: <b>O(R·C·log(R·C))</b>."], ["Đường đi tính theo <b>bước tệ nhất</b>? Vẫn dùng Dijkstra, chỉ thay phép cộng bằng max.", "A route judged by its <b>worst step</b>? Dijkstra still works, with max in place of plus."], { P, B: sm && T.length ? T[T.length - 1].B : [], D: sm ? [...dn] : [], lines: [2] });
    return { answer, steps, H: sm ? H : [], R, C, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { H, R, C, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(58, (W - 14) / C), v = Math.min(52, 220 / R), X = (c) => W / 2 + ((c % C) - (C - 1) / 2) * u, y0 = y + 6, Yc = (c) => y0 + (Math.floor(c / C) + 0.5) * v, bw = u - 12, bh = v - 11, PP = st.P || []; for (let q = 1; q < PP.length; q++) { const a = PP[q - 1], b = PP[q], x1 = X(a), x2 = X(b), q1 = Yc(a), q2 = Yc(b); g.line("p" + q, x1 + Math.sign(x2 - x1) * bw / 2, q1 + Math.sign(q2 - q1) * bh / 2, x2 - Math.sign(x2 - x1) * bw / 2, q2 - Math.sign(q2 - q1) * bh / 2, { c: st.bad ? "red" : "g2", w: 5 }); } for (let c = 0; c < R * C; c++) { const h = H[Math.floor(c / C)][c % C], e = st.B ? st.B[c] : null, has = e != null && !st.done, on = PP.includes(c), dn = st.D && st.D.includes(c) && !st.done, cu = st.c === c, ch = st.ch && st.ch.includes(c); g.box("c" + c, X(c), Yc(c), bw, bh, { t: "", r: 7, c: on ? (st.bad ? "red" : "g2") : cu ? "g1" : dn ? "g0" : ch ? "g3" : "line", fill: on || cu || dn || ch ? "tint" : "pane", on: cu || on }); g.text("h" + c, X(c) - (has ? bw * 0.2 : 0), Yc(c), String(h), { size: 18, bold: true, c: "ink" }); if (has) g.text("e" + c, X(c) + bw * 0.26, Yc(c), String(e), { size: 14, bold: true, c: dn || cu ? "g0" : "g3" }); } y = y0 + R * v + 4; if (st.B && !st.done && st.part === 2) note("lg", ["số nhỏ: công sức để tới ô", "small number: effort to get there"], { size: 14 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
