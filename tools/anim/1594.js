const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1594, Maximum Non Negative Product in a Matrix. Multiplying by a negative number turns the smallest product into the largest. So each cell must remember both: the largest and the smallest product that can reach it. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, -1, 3], [1, -3, 2], [-2, 4, -1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, -2, 1], [1, -2, 1], [3, -4, 1]]] },
    ex1: { name: ["Đường nào cũng âm", "Every path is negative"], input: [[[-1, -2, -3], [-2, -3, -3], [-3, -3, -2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const R = r(1, 4), C = r(1, 4); return [arr(R, () => arr(C, () => r(-4, r(0, 4))))];
  },
  code: [
    ["với từng ô, từ trên xuống,     trái sang phải     (v = số trong ô):", "for each cell, top to bottom,     left to right     (v = its number):"],
    ["    ứng viên = lớn × v, nhỏ × v     của ô trên và ô trái", "    candidates = max × v, min × v     of the cells above and left"],
    ["    lớn[ô] = ứng viên lớn nhất", "    max[cell] = largest candidate"],
    ["    nhỏ[ô] = ứng viên nhỏ nhất", "    min[cell] = smallest candidate"],
    ["trả về lớn[ô cuối] mod 1.000.000.007,     nếu nó âm thì −1", "return max[last] mod 1,000,000,007,     or −1 if it is negative"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const R = G.length, C = G[0].length, hi = G.map((q) => q.map(() => 0n)), lo = G.map((q) => q.map(() => 0n)), nv = G.map((q) => q.map(() => 0n)), T = [], sm = R <= 4 && C <= 4, S = (v) => String(v).replace("-", "−"), M = (v) => (v < 0 ? `(${S(v)})` : S(v)), from = {}; for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { const v = BigInt(G[i][j]); if (!i && !j) { hi[i][j] = lo[i][j] = nv[i][j] = v; if (sm) T.push({ i, j, v, first: true, hi: S(v), lo: S(v) }); continue; } const c = []; if (i) c.push([hi[i - 1][j] * v, i - 1, j, 0], [lo[i - 1][j] * v, i - 1, j, 1]); if (j) c.push([hi[i][j - 1] * v, i, j - 1, 0], [lo[i][j - 1] * v, i, j - 1, 1]); let a = c[0], b = c[0]; c.forEach((x) => { if (x[0] > a[0]) a = x; if (x[0] < b[0]) b = x; }); hi[i][j] = a[0]; lo[i][j] = b[0]; from[`${i},${j},0`] = a; from[`${i},${j},1`] = b; const nc = []; if (i) nc.push(nv[i - 1][j] * v); if (j) nc.push(nv[i][j - 1] * v); nv[i][j] = nc.reduce((x, z) => (z > x ? z : x)); if (sm) T.push({ i, j, v, hi: S(a[0]), lo: S(b[0]), ah: S((a[3] ? lo : hi)[a[1]][a[2]]), al: S((b[3] ? lo : hi)[b[1]][b[2]]), fl: a[3] === 1, ap: [a[1], a[2]], bp: [b[1], b[2]] }); } const be = hi[R - 1][C - 1], answer = be < 0n ? -1 : Number(be % 1000000007n), av = S(answer), P = []; { let i = R - 1, j = C - 1, k = 0; for (;;) { P.unshift([i, j]); const f = from[`${i},${j},${k}`]; if (!f) break; [, i, j, k] = f; } } const nb = nv[R - 1][C - 1], bad = nb !== be, H = hi.map((q) => q.map(S)), Lw = lo.map((q) => q.map(S)), pt = P.map(([i, j]) => M(G[i][j])).join(" × ");
    push(0, ["Đường có tích lớn nhất", "The path with the largest product"], ["Từ góc trên trái tới góc dưới phải, chỉ đi <b>sang phải hoặc xuống</b>, nhân các số trên đường. Tìm tích <b>không âm</b> lớn nhất, không có thì −1.", "From top left to bottom right, moving only <b>right or down</b>, multiply the numbers. Find the largest <b>non-negative</b> product, or −1."], { k: 0 });
    push(0, answer < 0 ? ["Mọi đường đều âm: −1", "All paths are negative: −1"] : [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], answer < 0 ? ["Đường nào cũng ra tích âm.", "Every path gives a negative product."] : P.length <= 7 ? [`${pt} = ${num(answer)}.`, `${pt} = ${numE(answer)}.`] : ["Đã lấy dư nếu quá lớn.", "Reduced modulo if too large."], { k: 0, P: answer < 0 ? [] : P });
    push(1, ["Mỗi ô chỉ nhớ tích lớn nhất?", "Remember only the largest product?"], bad ? [nb < 0n ? "Kết quả cuối ra <b>số âm</b>, sai." : `Chỉ ra <b>${S(nb)}</b>.`, nb < 0n ? "It ends with a <b>negative</b> number, which is wrong." : `That gives only <b>${S(nb)}</b>.`].map((z, q) => z + (q ? " A very negative product was thrown away, though the next negative number would make it <b>large</b>." : " Tích rất âm bị vứt đi, trong khi gặp số âm nữa nó thành <b>rất lớn</b>.")) : ["Dễ sai: tích rất âm bị vứt đi, trong khi gặp số âm nữa nó thành <b>rất lớn</b>.", "Risky: a very negative product is thrown away, though another negative number would make it <b>large</b>."], { k: 0 });
    push(2, ["Nhớ cả lớn nhất lẫn nhỏ nhất", "Remember both largest and smallest"], ["Nhân với số âm thì hai giá trị <b>đổi vai</b>. Mỗi ô lấy lớn nhất và nhỏ nhất trong các tích từ ô trên và ô trái.", "Multiplying by a negative <b>swaps their roles</b>. Each cell takes the largest and smallest of the products from above and from the left."], { k: 0, lines: [0] });
    if (sm) T.forEach((t, q) => push(2, t.first ? [`Ô đầu: ${M(t.v)}`, `First cell: ${M(t.v)}`] : [`Ô ${S(t.v)}: lớn ${t.hi}, nhỏ ${t.lo}`, `Cell ${S(t.v)}: max ${t.hi}, min ${t.lo}`], t.first ? ["Lớn nhất và nhỏ nhất đều là chính nó.", "Largest and smallest are both the number itself."] : [`Lớn: ${t.ah} × ${M(t.v)} = <b>${t.hi}</b>. Nhỏ: ${t.al} × ${M(t.v)} = <b>${t.lo}</b>.${t.fl && t.hi !== t.lo ? " Tích nhỏ hơn đã thành lớn nhất." : ""}`, `Max: ${t.ah} × ${M(t.v)} = <b>${t.hi}</b>. Min: ${t.al} × ${M(t.v)} = <b>${t.lo}</b>.${t.fl && t.hi !== t.lo ? " The smaller product became the largest." : ""}`], { k: q + 1, c: [t.i, t.j], fr: t.first ? [] : [t.ap, t.bp], lines: [0, 1, 2, 3] })); else push(2, ["Điền dần từng ô", "Fill in cell by cell"], [`${num(R * C)} ô, mỗi ô nhiều nhất 4 ứng viên.`, `${numE(R * C)} cells, up to 4 candidates each.`], { k: 0, lines: [0, 1, 2, 3] });
    end(answer < 0 ? ["Tích lớn nhất vẫn âm: <b>−1</b>.", "Even the largest is negative: <b>−1</b>."] : [`Tích lớn nhất: <b>${num(answer)}</b>.`, `The largest product: <b>${numE(answer)}</b>.`], ["Mỗi ô 4 ứng viên: <b>O(m × n)</b>.", "Four candidates per cell: <b>O(m × n)</b>."], ["Có <b>số âm trong phép nhân</b>? Luôn nhớ cả lớn nhất lẫn nhỏ nhất.", "<b>Negatives in a product</b>? Always keep both the largest and the smallest."], { k: T.length, P: answer < 0 ? [] : P, lines: [4] });
    return { answer, steps, G: sm ? G : [], H: sm ? H : [], Lw: sm ? Lw : [], R, C, sm, av, answer };
  },

  draw(st, g, { G, H, Lw, R, C, sm, av }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(92, (W - 14) / C), h = 60, X = (j) => W / 2 + (j - (C - 1) / 2) * u, y0 = y + 6, Yv = (i) => y0 + (i + 0.5) * h, P = st.P || [], is = (a, i, j) => a.some((q) => q[0] === i && q[1] === j); for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { const q = i * C + j, sh = q < st.k, now = st.c && st.c[0] === i && st.c[1] === j, on = is(P, i, j), f = st.fr && is(st.fr, i, j); g.box(`c${i}_${j}`, X(j), Yv(i), u - 6, h - 6, { t: "", r: 8, c: on ? "g2" : now ? "g1" : f ? "g3" : sh ? "g0" : "line", fill: on || now || f || sh ? "tint" : "pane", on: on || now }); g.text(`v${i}_${j}`, X(j), Yv(i) - (sh ? 13 : 0), String(G[i][j]).replace("-", "−"), { size: 18, bold: true, c: "ink" }); if (sh) { g.text(`h${i}_${j}`, X(j) - u * 0.22, Yv(i) + 12, H[i][j], { size: 13.5, bold: true, c: "g2" }); g.text(`l${i}_${j}`, X(j) + u * 0.22, Yv(i) + 12, Lw[i][j], { size: 13.5, bold: true, c: "red" }); } } y = y0 + R * h + 4; if (st.k) note("lg", ["xanh: tích lớn nhất, đỏ: tích nhỏ nhất", "green: largest, red: smallest"], { size: 14 }); }
    if (st.done) ans(av);
    g.text("floor", 0, y, "");
  },
};
