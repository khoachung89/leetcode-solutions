const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 576, Out of Boundary Paths. Do not follow single paths. Keep in every square the number of ways to stand there, let all of them flow one step on in each move, and whatever crosses the edge goes straight into the answer. Viewers play, pause, step or scrub, switch language, change speed and try random small grids with up to four moves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 3, 3, 0, 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 2, 2, 0, 0] },
    ex1: { name: ["Đứng sâu bên trong", "Deep inside"], input: [3, 3, 3, 1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const m = r(1, 4), n = r(1, 5); return [m, n, r(0, 4), r(0, m - 1), r(0, n - 1)];
  },
  code: [
    ["ô xuất phát:     1 cách,     các ô khác 0,     ra ngoài = 0", "start square:     1 way,     all others 0,     out = 0"],
    ["lặp maxMove lần:", "repeat maxMove times:"],
    ["    mỗi ô rót số cách của nó sang 4 ô kề", "    each square pours its ways into its 4 neighbours"],
    ["    phần ra khỏi lưới:     cộng vào “ra ngoài”", "    what crosses the edge:     add to “out”"],
    ["trả về ra ngoài mod (10⁹ + 7)", "return out mod (10⁹ + 7)"],
  ],

  record([m, n, K, r0, c0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007, DR = [[1, 0], [-1, 0], [0, 1], [0, -1]]; let P = Array.from({ length: m }, () => Array(n).fill(0)), answer = 0; P[r0][c0] = 1; const S = [{ g: P.map((r) => [...r]), e: [], o: 0, t: 0 }], sm = m <= 5 && n <= 6, sh = Math.min(K, 5); for (let k = 1; k <= K; k++) { const Q = Array.from({ length: m }, () => Array(n).fill(0)), E = []; let o = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const w = P[i][j]; if (!w) continue; for (const [a, b] of DR) { const x = i + a, z = j + b; if (x >= 0 && z >= 0 && x < m && z < n) Q[x][z] = (Q[x][z] + w) % M; else { o = (o + w) % M; E.push([x, z, w]); } } } P = Q; answer = (answer + o) % M; if (k <= 5) S.push({ g: P.map((r) => [...r]), e: E, o, t: answer }); } const near = K ? S[1].o : 0;
    push(0, ["Có mấy cách lăn bóng ra ngoài?", "How many ways to roll off the grid?"], [`Bóng ở ô (${r0}, ${c0}) của lưới ${m} × ${n}, mỗi bước lăn sang ô kề, nhiều nhất <b>${num(K)}</b> bước. Ra ngoài là dừng. Đếm các <b>dãy bước</b> đưa bóng ra ngoài.`, `The ball lies on (${r0}, ${c0}) of a ${m} × ${n} grid and rolls to a neighbour each move, at most <b>${numE(K)}</b> time${es(K)}. Off the grid it stops. Count the <b>move sequences</b> that take it out.`], { k: 0 });
    push(0, [`${num(answer)} cách`, `${numE(answer)} way${es(answer)}`], [K > sh ? "Lấy số dư cho 10⁹ + 7." : K ? S.slice(1).map((s, i) => `${s.o} cách ở bước ${i + 1}`).join(", ") + "." : "Không được bước nào.", K > sh ? "Taken modulo 10⁹ + 7." : K ? S.slice(1).map((s, i) => `${s.o} on move ${i + 1}`).join(", ") + "." : "No moves are allowed."], { k: 0 });
    push(1, ["Thử mọi dãy bước?", "Try every sequence?"], [`Mỗi bước 4 hướng, nên có tới <b>4<sup>${num(K)}</sup></b>${K <= 10 ? ` = ${num(4 ** K)}` : ""} dãy. Với 50 bước thì vô vọng, mà rất nhiều dãy <b>đi qua cùng một ô</b> ở cùng một bước.`, `With 4 directions per move there are up to <b>4<sup>${numE(K)}</sup></b>${K <= 10 ? ` = ${numE(4 ** K)}` : ""} sequences. Hopeless for 50 moves, while very many <b>stand on the same square</b> at the same moment.`], { k: 0 });
    push(2, ["Ghi số cách đứng ở mỗi ô", "Store the ways to stand on each square"], ["Đi tiếp thế nào chỉ phụ thuộc <b>đang ở ô nào</b>. Mỗi bước, mỗi ô rót số của nó sang <b>cả bốn phía</b>. Phần tràn qua mép là các cách vừa ra ngoài.", "What follows depends only on <b>the current square</b>. On every move each square pours its number to <b>all four sides</b>. What spills over the edge has just got out."], { k: 0, lines: [0] });
    if (sm) for (let k = 1; k <= sh; k++) push(2, [`Bước ${k}: ${num(S[k].o)} cách ra ngoài`, `Move ${k}: ${numE(S[k].o)} way${es(S[k].o)} out`], [`${S[k].e.length ? "Số đỏ quanh lưới là phần vừa tràn ra." : "Chưa ô nào ở mép có bóng."} Tổng đã ra ngoài: <b>${num(S[k].t)}</b>.`, `${S[k].e.length ? "Red numbers around the grid have just spilled out." : "No edge square was occupied yet."} Out so far: <b>${numE(S[k].t)}</b>.`], { k, f: 1, lines: [1, 2, 3] }); if (!sm || K > sh) push(2, [`Cứ thế tới bước ${num(K)}`, `Go on to move ${numE(K)}`], [`Tổng: <b>${num(answer)}</b>, luôn lấy số dư cho 10⁹ + 7.`, `Total: <b>${numE(answer)}</b>, always modulo 10⁹ + 7.`], { k: sm ? sh : 0, lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Mỗi bước xét mọi ô, 4 hướng: <b>O(số bước · m · n)</b>.", "Every move visits all squares, 4 directions: <b>O(moves · m · n)</b>."], ["Đếm đường đi: đừng theo từng đường, hãy đếm <b>số cách ở mỗi chỗ</b> theo từng bước.", "To count paths, do not follow each one; keep <b>the ways per place</b>, move by move."], { k: sm ? sh : 0 });
    return { answer, steps, S: sm ? S : [], m, n, r0, c0, sm, as: num(answer), answer };
  },

  draw(st, g, { S, m, n, r0, c0, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const t = S[st.k], u = Math.min(46, (W - 20) / (n + 2), 270 / (m + 2)), x0 = (W - n * u) / 2, t0 = y + u + 4, X = (j) => x0 + (j + 0.5) * u, Y = (i) => t0 + (i + 0.5) * u, mx = Math.max(1, ...t.g.flat()); g.box("fr", W / 2, t0 + (m * u) / 2, n * u + 6, m * u + 6, { t: "", r: 8, c: "soft", fill: "none", layer: 0 }); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const v = t.g[i][j], me = st.k === 0 && i === r0 && j === c0, s = me ? "●" : v ? String(v) : ""; g.box("c" + i + "_" + j, X(j), Y(i), u - 4, u - 4, { t: s, size: Math.max(11, Math.min(17, (u - 8) / (Math.max(1, s.length) * 0.58))), bold: true, r: 6, c: me ? "g1" : v ? "g0" : "line", fill: v ? "tint" : "pane", on: me }); } if (st.f) t.e.forEach(([i, j, w]) => { const s = "+" + w; g.text("e" + i + "_" + j, X(j) + (j < 0 ? 6 : j >= n ? -6 : 0), Y(i) + (i < 0 ? 6 : i >= m ? -6 : 0), s, { size: Math.max(11, Math.min(15, (u - 4) / (s.length * 0.58))), bold: true, c: "red" }); }); y = t0 + (m + 1) * u + 6; note("ou", st.k > 0 ? [`đã ra ngoài: ${t.t}`, `out so far: ${t.t}`] : [" ", " "], { size: 14, bold: true, c: "red" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
