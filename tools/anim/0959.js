const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 959, Regions Cut By Slashes. Cut every cell into four triangles that no wall can split. Then a slash only decides which triangles touch, and counting regions becomes counting connected groups. Viewers play, pause, step or scrub, switch language, change speed and try random small squares of slashes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["/\\ ", "\\/ ", " / "]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[" /", "/ "]] },
    ex1: { name: ["Hình thoi kín", "A closed diamond"], input: [["/\\", "\\/"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 3); return [arr(n, () => arr(n, () => [" ", "/", "\\", "/", "\\"][r(0, 4)]).join(""))];
  },
  code: [
    ["mỗi ô chia thành 4 tam giác: trên,     phải,     dưới,     trái", "cut each cell into 4 triangles: top,     right,     bottom,     left"],
    ["số vùng = 4 · n · n", "regions = 4 · n · n"],
    ["ô trống:     nối cả 4 tam giác", "empty cell:     join all 4"],
    ["ô có /:     nối trên với trái,     phải với dưới", "cell with /:     join top and left,     right and bottom"],
    ["ô có \\:     nối trên với phải,     dưới với trái", "cell with \\:     join top and right,     bottom and left"],
    ["hai ô kề nhau:     nối hai tam giác chạm nhau", "neighbouring cells:     join the two triangles that touch"],
    ["mỗi lần nối được hai nhóm khác nhau:     số vùng −= 1", "each join of two different groups:     regions −= 1"],
  ],

  record([grid]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = grid.length, N = 4 * n * n, p = Array.from({ length: N }, (_, i) => i), f = (a) => { while (p[a] !== a) { p[a] = p[p[a]]; a = p[a]; } return a; }, S = []; let c = N, sl = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const b = 4 * (i * n + j), h = grid[i][j], c0 = c, ed = []; const u = (x, z, o) => { const s = f(x), t = f(z); if (s !== t) { p[s] = t; c--; } ed.push([x, z, o]); }; if (h !== " ") sl++; if (h === " ") { u(b, b + 1); u(b + 1, b + 2); u(b + 2, b + 3); } else if (h === "/") { u(b, b + 3); u(b + 1, b + 2); } else { u(b, b + 1); u(b + 2, b + 3); } if (j) u(b - 4 + 1, b + 3, 1); if (i) u(b - 4 * n + 2, b, 1); S.push({ i, j, h, ed, d: c0 - c, c }); } const answer = c, sm = n <= 4, id = new Map(), cl = []; for (let i = 0; i < N; i++) { const q = f(i); if (!id.has(q)) id.set(q, id.size); cl.push(id.get(q)); }
    push(0, ["Các dấu gạch chia hình thành mấy vùng?", "How many regions do the slashes make?"], ["Mỗi dấu / hoặc \\ là một bức tường chéo trong ô. Khoảng trắng thì không có tường.", "Each / or \\ is a wall across its cell. A blank means no wall."], { k: 0 });
    push(0, [`Có ${num(answer)} vùng`, `There ${answer === 1 ? "is 1 region" : `are ${numE(answer)} regions`}`], ["Cùng màu và cùng số là cùng một vùng.", "Same colour and same number: the same region."], { k: n * n, fin: 1 });
    push(1, ["Mỗi dấu gạch thêm một vùng?", "Does each slash add a region?"], [`Có ${num(sl)} dấu gạch, đoán là ${num(sl + 1)} vùng. ${sl + 1 === answer ? "Lần này đúng, nhưng tường cụt không chia được gì." : `<b>Sai</b>, đáp án là ${num(answer)}: tường cụt không chia được gì, còn tường khép kín thì chia thêm.`} Ô bị cắt đôi nên cũng không đếm theo ô được.`, `${numE(sl)} slash${sl === 1 ? "" : "es"} suggest${sl === 1 ? "s" : ""} ${numE(sl + 1)} region${es(sl + 1)}. ${sl + 1 === answer ? "Right this time, but a wall with a loose end divides nothing." : `<b>Wrong</b>, it is ${numE(answer)}: loose walls divide nothing, closed ones do.`} Cells are cut in two, so counting cells fails as well.`], { k: 0 });
    push(2, ["Cắt mỗi ô thành bốn tam giác", "Cut each cell into four triangles"], [`Tường chỉ chạy dọc theo cạnh tam giác, <b>không bao giờ cắt đôi</b> tam giác nào. Lúc đầu coi như ${num(N)} vùng rời nhau.`, `Walls run along triangle edges and <b>never split one</b>. Start with ${numE(N)} separate regions.`], { k: 0, t: 1, c: N, lines: [0, 1] });
    if (sm) S.forEach((s, q) => { const nb = s.ed.filter((e) => e[2]).length; push(2, [`Ô hàng ${s.i + 1} cột ${s.j + 1}: ${s.h === " " ? "trống" : s.h}, còn ${s.c}`, `Row ${s.i + 1}, column ${s.j + 1}: ${s.h === " " ? "empty" : s.h}, ${s.c} left`], [`${s.h === " " ? "Bốn tam giác thông nhau." : s.h === "/" ? "Trên với trái, phải với dưới." : "Trên với phải, dưới với trái."}${nb ? ` Nối với ${nb} ô kề đã xét.` : ""} Gộp được <b>${s.d}</b> lần${s.d < s.ed.length ? `, ${s.ed.length - s.d} mối nối thừa vì đã thông nhau` : ""}.`, `${s.h === " " ? "All four triangles are open." : s.h === "/" ? "Top with left, right with bottom." : "Top with right, bottom with left."}${nb ? ` Joined to ${nb} earlier neighbour${es(nb)}.` : ""} <b>${s.d}</b> merge${es(s.d)}${s.d < s.ed.length ? `, ${s.ed.length - s.d} link${es(s.ed.length - s.d)} inside one group` : ""}.`], { k: q + 1, t: 1, u: [s.i, s.j], c: s.c, lines: [{ " ": 2, "/": 3, "\\": 4 }[s.h], ...(nb ? [5] : []), 6] }); }); else push(2, ["Nối các tam giác chạm nhau", "Join triangles that touch"], [`Từ ${num(N)} còn ${num(answer)} vùng.`, `From ${numE(N)} down to ${numE(answer)}.`], { k: 0, lines: [2, 3, 4, 5, 6] });
    end([`Có <b>${num(answer)}</b> vùng.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> region${es(answer)}.`], ["Mỗi ô nối vài lần, dùng Union-Find: gần như <b>O(n²)</b>.", "A few joins per cell with Union-Find: nearly <b>O(n²)</b>."], ["Vật cản cắt ngang ô? <b>Chia nhỏ hơn</b> tới khi không mảnh nào bị cắt, rồi đếm nhóm liền nhau.", "Walls cut through cells? <b>Cut finer</b> until no piece is split, then count connected groups."], { k: n * n, fin: 1 });
    return { answer, steps, grid: sm ? grid : [], n, E: sm ? S.map((s) => s.ed) : [], cl: sm ? cl : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { grid, n, E, cl, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(hình quá lớn để vẽ)", "(grid too large to draw)"]); else { const s = Math.min(n === 1 ? 110 : 82, (W - 20) / n, 236 / n), x0 = W / 2 - (n * s) / 2, y0 = y + 4, o = [[0, -0.3], [0.3, 0], [0, 0.3], [-0.3, 0]], P = (q) => { const b = q >> 2, i = (b / n) | 0, j = b % n, [a, z] = o[q % 4]; return [x0 + (j + 0.5 + a) * s, y0 + (i + 0.5 + z) * s]; }, r = Math.min(10, s * 0.14), K = ["g0", "g1", "g2", "g3", "g4", "red", "soft"]; for (let i = 1; i < n; i++) { g.line("gx" + i, x0 + i * s, y0, x0 + i * s, y0 + n * s, { c: "line", w: 1.2, layer: 0 }); g.line("gy" + i, x0, y0 + i * s, x0 + n * s, y0 + i * s, { c: "line", w: 1.2, layer: 0 }); } g.box("fr", x0 + (n * s) / 2, y0 + (n * s) / 2, n * s, n * s, { r: 2, c: "ink", fill: "none", layer: 0 }); if (st.u) g.box("cu", x0 + (st.u[1] + 0.5) * s, y0 + (st.u[0] + 0.5) * s, s - 3, s - 3, { r: 4, c: "g1", fill: "pane", layer: 0, on: true }); grid.forEach((w, i) => [...w].forEach((h, j) => { if (h === " ") return; const a = y0 + i * s, l = x0 + j * s; g.line("w" + i + "_" + j, l, h === "/" ? a + s : a, l + s, h === "/" ? a : a + s, { c: "ink", w: 4, layer: 0 }); })); for (let q = 0; q < st.k; q++) E[q].forEach(([a, b]) => { const [p1, p2] = [P(a), P(b)]; g.line("e" + a + "_" + b, p1[0], p1[1], p2[0], p2[1], { c: st.fin ? K[cl[a] % 7] : q === st.k - 1 ? "g1" : "g0", w: 3, layer: 0 }); }); if (st.t || st.fin) cl.forEach((v, q) => { const [a, b] = P(q), on = (q >> 2) < st.k; g.box("t" + q, a, b, 2 * r, 2 * r, { t: st.fin && r > 8.5 ? String(v + 1) : "", size: 12, bold: true, r, c: st.fin ? K[v % 7] : on ? "g0" : "soft", fill: st.fin || on ? "tint" : "pane" }); }); y = y0 + n * s + 12; if (st.c) note("c", [`còn ${st.c} vùng`, `${st.c} region${st.c === 1 ? "" : "s"} left`], { size: 14.5, bold: true, c: "g2" }); }
    if (st.done) ans([`${out} vùng`, `${outE} region${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
