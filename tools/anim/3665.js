const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3665, Twisted Mirror Path Count. A mirror decides by the direction of arrival, so one count per cell is not enough. Keep two, arriving rightward and arriving downward, and push both on in reading order. Viewers play, pause, step or scrub, switch language, change speed and try random mirror grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1, 0], [0, 0, 1], [1, 0, 0]]] },
    ex1: { name: ["Gương dày đặc", "Mirrors everywhere"], input: [[[0, 1, 1], [1, 1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 4), G = arr(m, () => arr(n, () => (r(0, 3) ? 0 : 1))); G[0][0] = G[m - 1][n - 1] = 0; return [G];
  },
  code: [
    ["phải[0][0] = 1,   mọi số đếm khác = 0", "right[0][0] = 1,   all other counts = 0"],
    ["với mỗi ô (i, j) theo thứ tự hàng, cột:", "for each cell (i, j) in row order:"],
    ["    r = phải[i][j],   d = xuống[i][j]", "    r = right[i][j],   d = down[i][j]"],
    ["    ô thường:   cộng r + d vào ô bên phải và vào ô bên dưới", "    plain cell:   add r + d to the right cell and to the cell below"],
    ["    ô gương:   cộng r vào ô bên dưới,   cộng d vào ô bên phải", "    mirror:   add r to the cell below,   add d to the right cell"],
    ["return phải + xuống ở ô cuối   (mod 10⁹ + 7)", "return right + down at the last cell   (mod 10⁹ + 7)"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, MD = 1000000007, R = G.map((q) => q.map(() => 0)), D = G.map((q) => q.map(() => 0)); R[0][0] = 1; const L = [], sm = m <= 6 && n <= 6; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = R[i][j], b = D[i][j], g1 = G[i][j] ? b : (a + b) % MD, g2 = G[i][j] ? a : (a + b) % MD; if (j + 1 < n) R[i][j + 1] = (R[i][j + 1] + g1) % MD; if (i + 1 < m) D[i + 1][j] = (D[i + 1][j] + g2) % MD; if (sm) L.push({ i, j, a, b, g1, g2, R: R.map((q) => [...q]), D: D.map((q) => [...q]) }); } const answer = (R[m - 1][n - 1] + D[m - 1][n - 1]) % MD; let P = null, bk = null; if (sm) { const go = (i, j, d, W0) => { if (i >= m || j >= n) { if (!bk) bk = W0; return; } const w = [...W0, [i, j]]; if (i === m - 1 && j === n - 1) { if (!P || w.some(([x, z]) => G[x][z]) && !P.some(([x, z]) => G[x][z])) P = w; return; } if (G[i][j]) d ? go(i, j + 1, 0, w) : go(i + 1, j, 1, w); else { go(i, j + 1, 0, w); go(i + 1, j, 1, w); } }; go(0, 0, 0, []); }
    push(0, ["Robot gặp gương thì đổi hướng", "A mirror turns the robot"], ["Chỉ đi <b>phải</b> hoặc <b>xuống</b>. Vào ô gương: đang đi phải thì bị đẩy xuống, đang đi xuống thì bị đẩy sang phải.", "It moves only <b>right</b> or <b>down</b>. On a mirror, moving right turns into down, and down into right."], { P });
    push(0, [`Có ${num(answer)} đường tới đích`, `${numE(answer)} path${es(answer)} reach the goal`], ["Đếm các đường từ góc trên trái tới góc dưới phải.", "Count the ways from the top-left to the bottom-right corner."], { P });
    push(1, ["Dùng công thức trên + trái?", "Use above + left as usual?"], ["Thiếu thông tin. Ở ô gương, đi tiếp đâu còn tùy <b>đi vào từ hướng nào</b>.", "It loses information. On a mirror, the exit depends on <b>the direction of entry</b>."], {});
    push(1, ["Đường nào cũng tới được đích?", "Does every path arrive?"], bk ? ["Không. Đường này bị gương hoặc bước đi <b>đẩy ra ngoài lưới</b>.", "No. This one is <b>pushed off the grid</b>."] : ["Không, gương ở mép có thể <b>đẩy ra ngoài lưới</b>.", "No, a mirror at the edge may <b>push it off the grid</b>."], { P: bk, bad: true });
    push(2, ["Mỗi ô giữ hai số", "Two counts per cell"], ["<b>→</b> số cách vào ô khi đang đi phải, <b>↓</b> số cách vào khi đang đi xuống.", "<b>→</b> ways to enter moving right, <b>↓</b> ways to enter moving down."], { R: G.map((q, i) => q.map((_, j) => (i + j ? 0 : 1))), D: G.map((q) => q.map(() => 0)), t: 0, lines: [0] });
    L.slice(0, 16).forEach((q, k) => { const la = q.i === m - 1 && q.j === n - 1, mi = G[q.i][q.j]; if (la) return; push(2, [`Ô (${q.i}, ${q.j})${mi ? ": gương" : ""}`, `Cell (${q.i}, ${q.j})${mi ? ": mirror" : ""}`], mi ? [`<b>${q.a}</b> cách đang đi phải bị đẩy xuống, <b>${q.b}</b> cách đang đi xuống bị đẩy sang phải.`, `<b>${q.a}</b> moving right turn${q.a === 1 ? "s" : ""} down, <b>${q.b}</b> moving down turn${q.b === 1 ? "s" : ""} right.`] : [`Cả <b>${q.a + q.b}</b> cách đều được chọn đi phải hoặc đi xuống.`, `All <b>${q.a + q.b}</b> may go right or down.`], { R: q.R, D: q.D, t: k + 1, at: [q.i, q.j], g1: q.g1, g2: q.g2, lines: mi ? [1, 2, 4] : [1, 2, 3] }); });
    push(2, ["Tới ô đích", "At the goal"], sm ? [`${R[m - 1][n - 1]} + ${D[m - 1][n - 1]} = <b>${num(answer)}</b>.`, `${R[m - 1][n - 1]} + ${D[m - 1][n - 1]} = <b>${numE(answer)}</b>.`] : ["Cộng hai số đếm.", "Add the two counts."], { R, D, t: m * n, at: [m - 1, n - 1], lines: [5] });
    end([`Có <b>${num(answer)}</b> đường.`, `<b>${numE(answer)}</b> path${es(answer)}.`], ["Mỗi ô xử lý một lần: <b>O(m · n)</b>.", "Each cell is handled once: <b>O(m · n)</b>."], ["Luật phụ thuộc <b>đến bằng cách nào</b>? Đưa điều đó vào trạng thái.", "A rule depends on <b>how you arrived</b>? Put that into the state."], { R, D, t: m * n, lines: [5] });
    return { answer, steps, G, m, n };
  },

  draw(st, g, { G, m, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(74, (W - 12) / n), h = 50, X = (j) => W / 2 + (j - (n - 1) / 2) * c, Y = (i) => y0 + i * (h + 14), y0 = y + 28, a = st.at, k = (i, j) => i * n + j; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const mi = G[i][j], cur = a && a[0] === i && a[1] === j, seen = st.t == null || k(i, j) < st.t; g.box(`g${i}_${j}`, X(j), Y(i), c - 14, h, { r: 7, ...look((mi ? "g3" : i === m - 1 && j === n - 1 ? "g2" : "") + (cur ? "!" : "")) }); if (mi) g.line(`m${i}_${j}`, X(j) - (c - 14) / 2 + 5, Y(i) - h / 2 + 5, X(j) + (c - 14) / 2 - 5, Y(i) + h / 2 - 5, { c: "g3", w: 2, layer: 2, dim: !!st.R }); if (st.R) { const r1 = st.R[i][j], d1 = st.D[i][j]; g.text(`r${i}_${j}`, X(j) + (mi ? (c - 14) / 5 : 0), Y(i) - 11, `→ ${r1}`, { size: 14, bold: !!r1, c: r1 ? "g0" : undefined, a: r1 ? 1 : 0.5 }); g.text(`d${i}_${j}`, X(j) - (mi ? (c - 14) / 5 : 0), Y(i) + 12, `↓ ${d1}`, { size: 14, bold: !!d1, c: d1 ? "g1" : undefined, a: d1 ? 1 : 0.5 }); } }
    if (a && st.g1 != null) { const [i, j] = a, rt = st.g1 > 0, dn = st.g2 > 0; if (rt) g.line("or", X(j) + (c - 14) / 2 - 3, Y(i), X(j) + (c + 14) / 2 + 3, Y(i), { c: j + 1 < n ? "g0" : "red", w: 3.5, arrow: true, layer: 2 }); if (dn) g.line("od", X(j), Y(i) + h / 2 - 3, X(j), Y(i) + h / 2 + 17, { c: i + 1 < m ? "g1" : "red", w: 3.5, arrow: true, layer: 2 }); }
    if (st.P) { const P = st.P; for (let q = 1; q < P.length; q++) g.line("p" + q, X(P[q - 1][1]), Y(P[q - 1][0]), X(P[q][1]), Y(P[q][0]), { c: st.bad ? "red" : "g2", w: 3.5, arrow: true, layer: 2 }); g.box("ps", X(P[0][1]), Y(P[0][0]), 12, 12, { r: 6, ...look(st.bad ? "red#" : "g2#") }); if (st.bad) { const [i, j] = P.at(-1), pr = P.at(-2), rgt = pr ? pr[0] === i : true, down = G[i][j] ? rgt : i === m - 1; const off = down && i === m - 1; g.line("po", X(j), Y(i), off ? X(j) : X(j) + c / 2 + 2, off ? Y(i) + h / 2 + 10 : Y(i), { c: "red", w: 3.5, arrow: true, dash: true, layer: 2 }); } }
    y = y0 + (m - 1) * (h + 14) + h / 2 + 16; note("n", ["ô tím có vạch chéo: gương; xanh lá: đích", "purple with a slash: mirror; green: goal"], { size: 13 }); if (st.done) ans([`${answer} đường`, `${answer} path${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
