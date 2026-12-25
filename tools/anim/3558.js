const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3558, Number of Ways to Assign Edge Weights I. Only edges of weight 1 change odd and even. Choose every edge of the deepest path freely except the last, which is forced, so only the depth matters: 2 to the depth minus one. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [1, 3], [2, 4], [3, 5], [3, 6], [5, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [1, 3], [3, 4], [3, 5]]] },
    ex1: { name: ["Đường thẳng", "A single chain"], input: [[[2, 1], [3, 2], [4, 3], [5, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [Array.from({ length: r(3, 8) }, (_, i) => [r(Math.max(1, i - 2), i + 1), i + 2])];
  },
  code: [
    ["duyệt theo chiều rộng từ đỉnh 1 để có độ sâu của mọi đỉnh", "breadth-first search from node 1 for every node's depth"],
    ["d = độ sâu lớn nhất", "d = the largest depth"],
    ["d − 1 cạnh đầu chọn 1 hoặc 2 tùy ý,   cạnh cuối bị ép để tổng lẻ", "the first d − 1 edges are free (1 or 2),   the last is forced to make the sum odd"],
    ["return 2^(d − 1)   mod (10⁹ + 7)", "return 2^(d − 1)   mod (10⁹ + 7)"],
  ],

  record([E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length + 1, ad = Array.from({ length: n + 1 }, () => []); E.forEach(([a, b]) => { ad[a].push(b); ad[b].push(a); }); const dp = Array(n + 1).fill(-1), pa = Array(n + 1).fill(0); dp[1] = 0; const Q = [1]; for (let h = 0; h < Q.length; h++) for (const v of ad[Q[h]]) if (dp[v] < 0) { dp[v] = dp[Q[h]] + 1; pa[v] = Q[h]; Q.push(v); } const de = Q.at(-1), d = dp[de]; let answer = 1; for (let i = 1; i < d; i++) answer = answer * 2 % 1000000007; const way = []; for (let v = de; v; v = pa[v]) way.unshift(v); const R = []; if (d <= 5) for (let k = 0; k < 2 ** (d - 1); k++) { const w = Array.from({ length: d - 1 }, (_, i) => (k >> (d - 2 - i) & 1) + 1), s = w.reduce((a, b) => a + b, 0), l = s % 2 ? 2 : 1; R.push([...w, l]); } const nt = dp.filter((x) => x === d).length, r0 = R.length ? R[0] : null;
    push(0, ["Gán 1 hoặc 2 cho mỗi cạnh trên đường", "Give each edge on the path 1 or 2"], ["Đường đi từ gốc 1 tới một <b>đỉnh sâu nhất</b>. Đếm số cách để tổng là <b>số lẻ</b>.", "The path runs from root 1 to a <b>deepest node</b>. Count the ways to get an <b>odd</b> sum."], { way, w: r0 });
    push(0, [`Có ${num(answer)} cách`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} way${es(answer)}`], [`Đường này có ${num(d)} cạnh.`, `This path has ${numE(d)} edge${es(d)}.`], { way, w: r0 });
    push(1, ["Thử mọi cách gán?", "Try every assignment?"], [`Có <b>2 mũ d</b> cách. Đường có thể dài tới 100.000 cạnh.`, `There are <b>2 to the d</b>. The path may have 100,000 edges.`], { way });
    push(1, ["Chọn đỉnh sâu nhất nào?", "Which deepest node?"], nt > 1 ? [`Có ${nt} đỉnh cùng sâu nhất, nhưng <b>chọn đỉnh nào cũng ra một kết quả</b>.`, `${nt} nodes are equally deep, but <b>any of them gives the same count</b>.`] : ["Nếu có nhiều đỉnh cùng sâu nhất thì <b>chọn đỉnh nào cũng như nhau</b>.", "If several are equally deep, <b>any of them gives the same count</b>."], {});
    push(2, ["Tìm độ sâu từng lớp", "Find the depths layer by layer"], ["Gốc ở độ sâu 0.", "The root is at depth 0."], { lv: 0, lines: [0] });
    if (n <= 16) for (let l = 1; l <= Math.min(d, 8); l++) { const c = dp.filter((x) => x === l).length; push(2, [`Độ sâu ${l}: ${c} đỉnh`, `Depth ${l}: ${c} node${es(c)}`], l === d ? [`Hết đỉnh. Độ sâu lớn nhất là <b>d = ${d}</b>.`, `No more nodes. The largest depth is <b>d = ${d}</b>.`] : ["Đi tiếp xuống các con.", "Continue to the children."], { lv: l, lines: l === d ? [0, 1] : [0] }); }
    push(2, ["Cạnh cuối bị ép", "The last edge is forced"], [`Chọn tùy ý ${num(d - 1)} cạnh đầu. Tổng đang chẵn thì cạnh cuối phải là <b>1</b>, đang lẻ thì phải là <b>2</b>.`, `Choose the first ${numE(d - 1)} freely. If the sum is even the last must be <b>1</b>, if odd it must be <b>2</b>.`], { way, w: r0, R: R.length && R.length <= 8 ? 1 : 0, lines: [2] });
    if (R.length > 1 && R.length <= 8) push(2, ["Đếm các cách chọn tự do", "Count the free choices"], [`Mỗi hàng là một cách. Có 2 mũ ${d - 1} = <b>${num(answer)}</b> hàng.`, `Each row is one way. There are 2 to the ${d - 1} = <b>${numE(answer)}</b> rows.`], { way, R: R.length, lines: [2, 3] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Duyệt cây một lượt: <b>O(n)</b>.", "One walk over the tree: <b>O(n)</b>."], ["Đếm theo chẵn lẻ? Thường <b>đúng một nửa</b>: phần tử cuối tự chỉnh.", "Counting by parity? Usually <b>exactly half</b>: the last item fixes it."], { way, R: R.length <= 8 ? R.length : 0, lines: [3] });
    return { answer, steps, n, dp, pa, d, R, big: n > 16 };
  },

  draw(st, g, { n, dp, pa, d, R, big, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (big) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const par = pa.slice(1).map((v) => v - 1), on = new Set(st.way || []), T = tree("t", par, (i) => (st.lv != null ? (dp[i + 1] < st.lv ? "g0" : dp[i + 1] === st.lv ? "g1!" : "") : on.has(i + 1) ? "g2!" : ""), { t: (i) => i + 1, r: 15, gap: 56, dy: 46, e: (i) => (st.way && on.has(i + 1) ? (i + 1 === st.way.at(-1) && st.R != null ? "g1!" : "g0!") : "") }); if (st.w) st.way.slice(1).forEach((v, i) => { const a = st.way[i] - 1, b = v - 1; g.box("w" + i, (T.X(a) + T.X(b)) / 2, (T.Y(a) + T.Y(b)) / 2, 20, 18, { t: st.w[i], size: 14, bold: true, r: 5, edge: 0, layer: 2, ink: i === st.w.length - 1 && st.R != null ? "g1" : "g0" }); }); }
    if (st.R) { note("n", ["cam: cạnh cuối bị ép", "orange: the forced last edge"], { size: 13 }); table("r", R.slice(0, st.R).map((w) => [...w, w.reduce((a, b) => a + b, 0)]), (v, i, j) => (j === d ? "" : j === d - 1 ? "g1" : "g0"), { top: [...Array.from({ length: d }, (_, i) => [`cạnh ${i + 1}`, `edge ${i + 1}`]), ["tổng", "sum"]], max: 58, h: 25, size: 14 }); }
    if (st.done) ans([`${answer} cách`, `${answer} way${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
