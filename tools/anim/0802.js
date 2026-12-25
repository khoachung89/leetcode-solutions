const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 802, Find Eventual Safe States. Work backwards from the dead ends. A node is safe once every arrow leaving it is known to lead to a safe node; nodes that can reach a loop never get there. Viewers play, pause, step or scrub, switch language, change speed and try random graphs of up to seven nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 4], [2], [3, 5], [1], [5], [6], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 3], [5], [0], [5], [], []]] },
    ex1: { name: ["Một vòng và một đường cụt", "A loop and a dead end"], input: [[[1, 2], [1], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => 0).map((_, i) => arr(n, () => 0).map((_, j) => j).filter((j) => (i === j ? r(0, 14) === 0 : r(0, 4) === 0)))];
  },
  code: [
    ["còn[u] = số mũi tên đi ra từ u", "left[u] = number of arrows leaving u"],
    ["hàng đợi = các đỉnh có còn[u] = 0", "queue = nodes with left[u] = 0"],
    ["lấy v ra: v an toàn", "take v out: v is safe"],
    ["    với mỗi u có mũi tên tới v:     còn[u] −= 1", "    for each u with an arrow to v:     left[u] −= 1"],
    ["        còn[u] = 0: cho u vào hàng", "        left[u] = 0: queue u"],
    ["trả về các đỉnh an toàn, tăng dần", "return the safe nodes in order"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, dg = G.map((q) => q.length), d0 = [...dg], pr = G.map(() => []), q = [], S = [], sf = Array(n).fill(false), m = d0.reduce((a, b) => a + b, 0), sm = n <= 9 && m <= 24; G.forEach((o, u) => o.forEach((v) => pr[v].push(u))); dg.forEach((d, u) => { if (!d) q.push(u); }); const q0 = [...q]; for (let h = 0; h < q.length; h++) { const v = q[h], nw = []; sf[v] = true; for (const u of pr[v]) if (--dg[u] === 0) { q.push(u); nw.push(u); } if (sm) S.push({ v, dn: pr[v], nw, dg: [...dg], sf: sf.map((x, i) => (x ? i : -1)).filter((i) => i >= 0), q: q.slice(h + 1) }); } const answer = sf.map((x, i) => (x ? i : -1)).filter((i) => i >= 0), bad = sf.map((x, i) => (x ? -1 : i)).filter((i) => i >= 0), ls = (a) => a.slice(0, 10).join(", ") + (a.length > 10 ? ", …" : "");
    push(0, ["Đi đường nào rồi cũng dừng?", "Does every path end?"], ["Đỉnh <b>an toàn</b> là đỉnh mà đi theo mũi tên kiểu nào thì cuối cùng cũng dừng ở một <b>đường cụt</b>. Liệt kê các đỉnh an toàn.", "A node is <b>safe</b> if every way of following the arrows from it ends at a <b>dead end</b>. List the safe nodes."], { dg: null, sf: [] });
    push(0, answer.length ? [`An toàn: ${ls(answer)}`, `Safe: ${ls(answer)}`] : ["Không có đỉnh an toàn nào", "No node is safe"], [bad.length ? `Các đỉnh ${ls(bad)} có đường đi mãi không dừng.` : "Không đỉnh nào rơi vào vòng lặp.", bad.length ? `From ${ls(bad)} one can walk forever.` : "No node can get into a loop."], { dg: null, sf: answer, bad });
    push(1, ["Thử mọi đường từ mỗi đỉnh?", "Try every path from every node?"], ["Có vòng lặp thì đường đi <b>dài vô tận</b>. Không có vòng thì số đường vẫn có thể tăng gấp đôi mỗi bước, lại phải làm lại cho từng đỉnh.", "With a loop a path is <b>endless</b>. Without one the number of paths can still double at each step, and all of it is repeated for each node."], { dg: null, sf: [] });
    push(2, ["Đi ngược từ đường cụt", "Go backwards from the dead ends"], ["Đường cụt là an toàn. Một đỉnh an toàn khi <b>tất cả</b> mũi tên đi ra đều tới đỉnh an toàn. Vậy đếm số mũi tên <b>chưa được xác nhận</b>, về 0 là an toàn.", "Dead ends are safe. A node is safe when <b>all</b> its arrows lead to safe nodes. So count the arrows <b>not yet confirmed</b>; at 0 it is safe."], { dg: d0, sf: [], q: q0, lines: [0, 1] });
    if (sm) S.forEach((t) => push(2, [`Đỉnh ${t.v} an toàn`, `Node ${t.v} is safe`], t.dn.length ? [`Mũi tên từ ${t.dn.join(", ")} tới đây được xác nhận. ${t.nw.length ? `<b>${t.nw.join(", ")}</b> về 0, vào hàng đợi.` : "Chưa đỉnh nào về 0."}`, `The arrow${es(t.dn.length)} from ${t.dn.join(", ")} ${t.dn.length === 1 ? "is" : "are"} confirmed. ${t.nw.length ? `<b>${t.nw.join(", ")}</b> reached 0 and join${t.nw.length === 1 ? "s" : ""} the queue.` : "None reached 0 yet."}`] : ["Không có mũi tên nào tới đây.", "No arrow comes in here."], { dg: t.dg, sf: t.sf, v: t.v, dn: t.dn, q: t.q, lines: t.nw.length ? [2, 3, 4] : [2, 3] })); else push(2, ["Lan ngược theo mũi tên", "Spread back along the arrows"], [`${num(q0.length)} đường cụt lúc đầu.`, `${numE(q0.length)} dead ends at the start.`], { dg: null, sf: [], lines: [2, 3, 4] });
    push(2, bad.length ? [`Còn lại không bao giờ về 0`, `The rest never reach 0`] : ["Mọi đỉnh đều đã về 0", "Every node reached 0"], bad.length ? [`Đỉnh ${ls(bad)} nằm trên vòng lặp hoặc <b>có đường tới vòng lặp</b>.`, `Node${es(bad.length)} ${ls(bad)} ${bad.length === 1 ? "lies" : "lie"} on a loop or <b>can reach one</b>.`] : ["Đồ thị không có vòng lặp nào.", "The graph has no loop."], { dg: sm ? [...dg] : null, sf: answer, bad, q: [], lines: [5] });
    end([answer.length ? `<b>[${ls(answer)}]</b>.` : "<b>[]</b>: không có đỉnh nào.", answer.length ? `<b>[${ls(answer)}]</b>.` : "<b>[]</b>: none."], ["Mỗi đỉnh, mỗi mũi tên xét một lần: <b>O(V + E)</b>.", "Each node and arrow is handled once: <b>O(V + E)</b>."], ["Điều kiện \"<b>tất cả</b> đều …\" thì dùng <b>bộ đếm</b> và lan ngược từ những thứ đã chắc chắn.", "For a condition \"<b>all</b> of them …\" use a <b>counter</b> and spread back from what is certain."], { dg: null, sf: answer, bad });
    return { answer, steps, G: sm ? G : [], n, sm, answer };
  },

  draw(st, g, { G, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(đồ thị quá lớn để vẽ)", "(graph too large to draw)"]); else { const R = n < 3 ? 60 : 92, cx = W / 2, cy = y + R + 34, P = (i) => { const a = -Math.PI / 2 + (i / n) * 2 * Math.PI; return n === 1 ? [cx, cy] : [cx + R * 1.12 * Math.cos(a), cy + R * Math.sin(a)]; }, sf = new Set(st.sf), bd = new Set(st.bad || []), q = new Set(st.q || []); G.forEach((o, u) => o.forEach((v) => { const [a, b] = P(u), [c, d] = P(v), hot = st.v === v && (st.dn || []).includes(u), ok = sf.has(v), col = hot ? "g1" : ok ? "g2" : bd.has(u) && bd.has(v) ? "red" : "soft", w = hot ? 4 : ok ? 2.4 : 1.7; if (u === v) { const k = n === 1 ? -1 : (b - cy) / R || -0.2, x2 = a + (n === 1 ? 0 : ((a - cx) / R) * 17), y2 = b + k * 17; g.box("s" + u, x2, y2, 26, 26, { r: 13, c: col, fill: "none", layer: 0 }); return; } const h = Math.hypot(c - a, d - b), ux = (c - a) / h, uy = (d - b) / h; g.line("e" + u + "_" + v, a + ux * 18, b + uy * 18, c - ux * 20, d - uy * 20, { c: col, w, arrow: true, bend: G[v].includes(u) ? 16 : 0 }); })); for (let i = 0; i < n; i++) { const [a, b] = P(i), c = sf.has(i) ? "g2" : bd.has(i) ? "red" : q.has(i) ? "g0" : "soft"; g.box("n" + i, a, b, 34, 34, { t: String(i), size: 16, bold: true, r: 17, c: st.v === i ? "g1" : c, fill: sf.has(i) || bd.has(i) || q.has(i) ? "tint" : "pane", on: st.v === i, layer: 1 }); if (st.dg) { const out = n === 1 ? [0, 1] : [(a - cx) / (R * 1.12), (b - cy) / R]; g.box("d" + i, a + (out[0] >= -0.01 ? 25 : -25), b + 13, 19, 18, { t: String(st.dg[i]), size: 12, bold: true, r: 5, c: st.dg[i] ? "g3" : "g2", fill: "pane", layer: 2 }); } } y = cy + R + 32; note("lg", st.dg ? ["số nhỏ: mũi tên đi ra chưa được xác nhận", "small number: outgoing arrows not yet confirmed"] : bd.size ? ["xanh lá: an toàn, đỏ: không an toàn", "green: safe, red: not safe"] : [" ", " "], { size: 12.5, c: "soft" }); }
    if (st.done) ans(answer.length ? (answer.length > 10 ? [`${answer.length} đỉnh`, `${answer.length} nodes`] : answer.join(", ")) : ["không có đỉnh nào", "no nodes"]);
    g.text("floor", 0, y, "");
  },
};
