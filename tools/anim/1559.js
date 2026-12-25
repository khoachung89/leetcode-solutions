const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1559, Detect Cycles in 2D Grid. Join neighboring cells with the same letter, one link at a time. If the two ends are already in the same group, a way between them exists, so the new link closes a loop. Viewers play, pause, step or scrub, switch language, change speed and try random letter grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["a", "a", "b", "b"], ["a", "c", "c", "c"], ["a", "c", "b", "c"], ["b", "c", "c", "c"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["a", "a", "a", "a"], ["a", "b", "b", "a"], ["a", "b", "b", "a"], ["a", "a", "a", "a"]]] },
    ex1: { name: ["Không có vòng nào", "No loop"], input: [[["a", "b", "b"], ["b", "z", "b"], ["b", "b", "a"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const R = r(1, 4), C = r(1, 5), k = r(1, 2); return [arr(R, () => arr(C, () => "abc"[r(0, k)]))];
  },
  code: [
    ["mỗi ô là một nhóm riêng", "every cell is its own group"],
    ["với mỗi ô,     nhìn ô bên phải và ô bên dưới:", "for each cell,     look at the right and lower neighbors:"],
    ["    khác chữ → bỏ qua", "    different letter → skip"],
    ["    đã cùng nhóm → trả về true          (đường nối này khép vòng)", "    already in one group → return true          (this link closes a loop)"],
    ["    chưa cùng nhóm → gộp hai nhóm", "    not yet → merge the two groups"],
    ["trả về false", "return false"],
  ],

  record([G]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const R = G.length, C = G[0].length, f = Array.from({ length: R * C }, (_, i) => i), rt = (x) => { while (f[x] !== x) { f[x] = f[f[x]]; x = f[x]; } return x; }, E = [], rowE = []; let cl = null; for (let i = 0; i < R && !cl; i++) { for (let j = 0; j < C && !cl; j++) for (const [a, b] of [[i, j + 1], [i + 1, j]]) { if (a >= R || b >= C || G[a][b] !== G[i][j]) continue; const u = i * C + j, v = a * C + b, p = rt(u), q = rt(v); if (p === q) { cl = [u, v]; break; } f[p] = q; E.push([u, v]); } rowE.push(E.length); } const answer = !!cl, sm = R <= 6 && C <= 7; let P = []; if (cl && sm) { const ad = Array.from({ length: R * C }, () => []); E.forEach(([a, b]) => { ad[a].push(b); ad[b].push(a); }); const pr = { [cl[0]]: -1 }, q = [cl[0]]; while (q.length) { const x = q.shift(); if (x === cl[1]) break; ad[x].forEach((z) => { if (!(z in pr)) { pr[z] = x; q.push(z); } }); } let x = cl[1]; while (x !== -1 && x !== undefined) { P.push(x); x = pr[x]; } } const L = P.length;
    push(0, ["Có đường vòng cùng một chữ không?", "Is there a loop of one letter?"], ["Đi qua các ô kề cạnh <b>cùng chữ</b>, không quay ngay lại ô vừa rời. Có đường nào <b>khép kín</b>, dài ít nhất 4 ô không?", "Walk between side-by-side cells with the <b>same letter</b>, never stepping straight back. Is there a <b>closed</b> route of at least 4 cells?"], { k: 0 });
    push(0, answer ? ["Có", "Yes"] : ["Không", "No"], answer ? [L ? `Một vòng dài ${L} ô.` : "Có một vòng.", L ? `A loop of ${L} cells.` : "There is a loop."] : ["Không có đường nào khép kín.", "No route closes."], { k: 0, P });
    push(1, ["Gặp lại ô đã đi là có vòng?", "Meeting a visited cell means a loop?"], ["Coi chừng: ô <b>vừa rời khỏi</b> cũng là ô đã đi. Quay lại nó không phải là vòng. Phải phân biệt cho đúng.", "Careful: the cell you <b>just left</b> is also visited. Going back to it is no loop. You must tell them apart."], { k: 0 });
    push(2, ["Nối từng đường, xem có khép vòng", "Add links and watch for a loop"], ["Mỗi đường nối chỉ xét <b>một lần</b> (nhìn sang phải và xuống dưới). Nếu hai đầu <b>đã cùng nhóm</b>, tức là đã có đường đi giữa chúng, nên đường mới khép thành vòng.", "Each link is looked at <b>once</b> (right and down only). If its ends are <b>already in one group</b>, a way between them exists, so the new link closes a loop."], { k: 0, uf: true, lines: [0] });
    if (sm) { rowE.forEach((k, i) => { const pk = i ? rowE[i - 1] : 0, last = cl && i === rowE.length - 1; if (last && k === pk) return; push(2, [`Hàng ${i}: nối thêm ${k - pk} đường`, `Row ${i}: ${k - pk} new link${es(k - pk)}`], k > pk ? ["Hai đầu đều chưa cùng nhóm, gộp lại.", "The ends were in different groups, so merge them."] : ["Không có ô kề nào cùng chữ.", "No neighbor with the same letter."], { k, pk, row: i, uf: true, lines: [1, 2, 4] }); }); if (cl) push(2, ["Đường này khép vòng!", "This link closes a loop!"], [`Hai đầu đều là ${G[Math.floor(cl[0] / C)][cl[0] % C]} và <b>đã cùng nhóm</b>. Vòng dài ${L} ô.`, `Both ends are ${G[Math.floor(cl[0] / C)][cl[0] % C]} and <b>already in one group</b>. A loop of ${L} cells.`], { k: E.length, uf: true, cl: true, P, lines: [1, 3] }); } else push(2, ["Nối dần cả lưới", "Link up the whole grid"], ["Mỗi đường nối vài phép tính.", "A few operations per link."], { k: 0, lines: [1, 2, 3, 4] });
    end(answer ? ["Có vòng: <b>true</b>.", "There is a loop: <b>true</b>."] : ["Không có vòng: <b>false</b>.", "There is no loop: <b>false</b>."], ["Mỗi ô hai đường nối, gộp nhóm gần như tức thì: <b>O(hàng × cột)</b>.", "Two links per cell, near-instant merging: <b>O(rows × columns)</b>."], ["Đồ thị vô hướng có vòng không? Thêm từng cạnh, cạnh nào nối <b>hai đầu đã cùng nhóm</b> là khép vòng.", "Does an undirected graph have a cycle? Add edges one by one; one joining <b>two ends of the same group</b> closes it."], { k: E.length, uf: true, cl: answer, P, lines: [answer ? 3 : 5] });
    return { answer, steps, G: sm ? G : [], E: sm ? E : [], cl, R, C, sm, answer };
  },

  draw(st, g, { G, E, cl, R, C, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(56, (W - 14) / C, 250 / R), bw = u - 14, X = (c) => W / 2 + ((c % C) - (C - 1) / 2) * u, y0 = y + 4, Yv = (c) => y0 + (Math.floor(c / C) + 0.5) * u, P = st.P || [], CL = ["g0", "g1", "g3", "g4", "g2"], ls = [...new Set(G.flat())].sort(), f = Array.from({ length: R * C }, (_, i) => i), rt = (x) => (f[x] === x ? x : rt(f[x])), ln = (k, a, b, o) => { const dx = Math.sign(X(b) - X(a)), dy = Math.sign(Yv(b) - Yv(a)); g.line(k, X(a) + (dx * bw) / 2, Yv(a) + (dy * bw) / 2, X(b) - (dx * bw) / 2, Yv(b) - (dy * bw) / 2, o); }; E.slice(0, st.k).forEach(([a, b], q) => { ln("e" + q, a, b, { c: P.includes(a) && P.includes(b) ? "g2" : CL[ls.indexOf(G[Math.floor(a / C)][a % C]) % 5], w: q >= (st.pk ?? 1e9) ? 7 : 5 }); }); if (st.cl) ln("cl", cl[0], cl[1], { c: "red", w: 7 }); const sz = {}; for (let c = 0; c < R * C; c++) { const ch = G[Math.floor(c / C)][c % C], on = P.includes(c), link = E.slice(0, st.k).some((e) => e[0] === c || e[1] === c); g.box("c" + c, X(c), Yv(c), bw, bw, { t: ch, size: 19, bold: true, r: 8, c: on ? "g2" : !st.uf || link ? CL[ls.indexOf(ch) % 5] : "line", fill: on || !st.uf || link ? "tint" : "pane", on: on || st.row === Math.floor(c / C), dim: P.length > 0 && !on }); } y = y0 + R * u + 6; }
    if (st.done) ans(answer ? ["Có vòng: true", "Loop: true"] : ["Không: false", "No loop: false"]);
    g.text("floor", 0, y, "");
  },
};
