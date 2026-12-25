const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 947, Most Stones Removed with Same Row or Column. Link stones that share a row or a column. A linked group of k stones can always lose k − 1 of them if you take the ends first, so only the number of groups counts. Viewers play, pause, step or scrub, switch language, change speed and try random stones on a small grid.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 2], [0, 0], [3, 2], [4, 1], [1, 1], [4, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]] },
    ex1: { name: ["Không viên nào chung hàng cột", "No shared lines"], input: [[[0, 0], [1, 1], [2, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), u = new Set(), P = []; while (P.length < n) { const a = r(0, 5), b = r(0, 5); if (!u.has(a * 9 + b)) { u.add(a * 9 + b); P.push([a, b]); } } return [P];
  },
  code: [
    ["mỗi hàng,     mỗi cột có đá là một đỉnh", "every row and column with a stone is a point"],
    ["với mỗi viên đá (r, c):     nối hàng r với cột c", "for each stone (r, c):     join row r and column c"],
    ["số nhóm = số cụm đỉnh rời nhau", "groups = number of separate clusters"],
    ["trả về số viên đá − số nhóm", "return stones − groups"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, p = new Map(), f = (a) => { while (p.get(a) !== a) a = p.get(a); return a; }; P.forEach(([r, c]) => { [r, ~c].forEach((k) => { if (!p.has(k)) p.set(k, k); }); const a = f(r), b = f(~c); if (a !== b) p.set(a, b); }); const id = new Map(), g0 = P.map(([r]) => { const q = f(r); if (!id.has(q)) id.set(q, id.size); return id.get(q); }), m = id.size, answer = n - m, sm = n <= 12 && P.every((q) => q[0] < 8 && q[1] < 8), sr = (a, b) => P[a][0] === P[b][0] || P[a][1] === P[b][1], par = Array(n).fill(-1), od = Array(n).fill(0), G = []; if (sm) { let o = 0; for (let k = 0; k < m; k++) { const s = g0.indexOf(k), q = [s], v = new Set(q); for (let h = 0; h < q.length; h++) for (let j = 0; j < n; j++) if (!v.has(j) && sr(q[h], j)) { v.add(j); par[j] = q[h]; q.push(j); } for (let h = q.length - 1; h > 0; h--) od[q[h]] = ++o; G.push(q); } } const al = new Set(P.map((_, i) => i)); let gr = 0; if (n <= 60) P.forEach((_, i) => { if ([...al].some((j) => j !== i && sr(i, j))) { al.delete(i); gr++; } });
    push(0, ["Bỏ được nhiều đá nhất", "Remove as many stones as possible"], ["Chỉ được bỏ một viên khi vẫn <b>còn viên khác cùng hàng hoặc cùng cột</b> với nó.", "A stone may go only while <b>another stone shares its row or column</b>."], {});
    push(0, [`Bỏ được ${num(answer)} trong ${num(n)} viên`, `${numE(answer)} of ${numE(n)} can go`], [`Còn lại ít nhất ${num(m)} viên.`, `At least ${numE(m)} must stay.`], { k: m });
    push(1, ["Gặp viên nào bỏ được thì bỏ?", "Remove whatever you may, right away?"], n <= 60 && gr < answer ? [`Bỏ theo thứ tự đã cho chỉ được <b>${num(gr)}</b> viên: bỏ trúng viên nối ở giữa thì hai bên mất nhau. Còn thử mọi thứ tự thì quá nhiều.`, `In the given order only <b>${numE(gr)}</b> go: take out a stone in the middle and its two sides lose each other. Trying all orders is far too much.`] : ["Bỏ trúng viên nối ở giữa thì hai bên mất nhau và bị kẹt. Còn thử mọi thứ tự thì quá nhiều.", "Take out a stone in the middle and its two sides lose each other and get stuck. Trying all orders is far too much."], n <= 60 && gr < answer && sm ? { rm: P.map((_, i) => i).filter((i) => !al.has(i)) } : {});
    push(2, ["Nối các viên thành nhóm", "Link the stones into groups"], ["Hai viên cùng hàng hoặc cùng cột thì nối nhau. Trong một nhóm, cứ bỏ <b>viên ở đầu mút trước</b>: nó luôn còn bạn. Cuối cùng còn đúng một viên.", "Stones sharing a row or column are linked. Inside a group take <b>the ends first</b>: they always still have a partner. Exactly one stone remains."], { k: 0, lines: [0, 1] });
    if (sm) G.forEach((q, k) => push(2, [`Nhóm ${k + 1}: ${q.length} viên, bỏ ${q.length - 1}`, `Group ${k + 1}: ${q.length} stone${es(q.length)}, ${q.length - 1} go`], q.length < 2 ? ["Đứng một mình nên không bỏ được.", "All alone, so it cannot go."] : ["Số trên đá là thứ tự bỏ, viên có ★ ở lại.", "The numbers give the order of removal; ★ stays."], { k: k + 1, u: k, lines: [1, 2] })); else push(2, [`Có ${num(m)} nhóm`, `There ${m === 1 ? "is 1 group" : `are ${numE(m)} groups`}`], ["Đếm bằng Union-Find trên các hàng và cột.", "Counted with Union-Find over rows and columns."], { k: 0, lines: [1, 2] });
    end([`${num(n)} viên − ${num(m)} nhóm = <b>${num(answer)}</b>.`, `${numE(n)} stone${es(n)} − ${numE(m)} group${es(m)} = <b>${numE(answer)}</b>.`], ["Union-Find trên hàng và cột: gần như <b>O(n)</b>.", "Union-Find over rows and columns: nearly <b>O(n)</b>."], ["Câu hỏi về <b>thứ tự bỏ</b> hóa ra là câu hỏi về <b>số nhóm</b>.", "A question about the <b>order of removal</b> is really about the <b>number of groups</b>."], { k: m });
    return { answer, steps, P: sm ? P : [], g0, par, od, n, m, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, g0, par, od, n, m, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const R = Math.max(...P.map((q) => q[0])) + 1, C = Math.max(...P.map((q) => q[1])) + 1, s = Math.min(46, (W - 20) / C, 236 / R), x0 = W / 2 - (C * s) / 2, X = (c) => x0 + (c + 0.5) * s, y0 = y + 4, Y = (r) => y0 + (r + 0.5) * s, K = ["g0", "g1", "g2", "g3", "g4", "red", "soft"], rr = Math.min(15, s * 0.36), at = (i) => [X(P[i][1]), Y(P[i][0])]; for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) g.box("c" + r + "_" + c, X(c), Y(r), s - 2, s - 2, { r: 3, c: "line", fill: "pane", layer: 0 }); P.forEach((_, i) => { if (par[i] >= 0 && g0[i] < (st.k || 0)) { const a = at(i), b = at(par[i]); g.line("e" + i, a[0], a[1], b[0], b[1], { c: K[g0[i] % 7], w: st.u === g0[i] ? 4 : 3, layer: 0 }); } }); P.forEach((_, i) => { const [a, b] = at(i), on = g0[i] < (st.k || 0), rm = st.rm && st.rm.includes(i); g.box("s" + i, a, b, 2 * rr, 2 * rr, { t: rm ? "✗" : on ? (par[i] < 0 ? "★" : String(od[i])) : "", size: Math.max(11, rr), bold: true, r: rr, c: rm ? "red" : on ? K[g0[i] % 7] : "soft", fill: on && par[i] < 0 ? "solid" : "tint", dash: !!rm, on: st.u === g0[i] && on }); }); y = y0 + R * s + 10; if (st.k) note("lg", ["số: thứ tự bỏ, ★: ở lại", "number: order of removal, ★: stays"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`bỏ ${out} viên`, `${outE} removed`]);
    g.text("floor", 0, y, "");
  },
};
