const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 662, Maximum Width of Binary Tree. The empty places between two nodes count too, so counting nodes is not enough. Number the places as in a full tree, children of p are 2p and 2p + 1, and start again from 0 on every level. Viewers play, pause, step or scrub, switch language, change speed and try random trees with up to ten nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 8, 1, null, null, 9, null, 2, 8, null, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 5, 3, null, 9]] },
    ex1: { name: ["Rộng nhờ chỗ trống", "Wide because of the gaps"], input: [[1, 3, 2, 5, null, null, 9, 6, null, 7]] },
    ex2: { name: ["Một cái que", "A thin stick"], input: [[1, 2, null, 3, null, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 10), v = () => r(1, 9), out = [v()]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 2) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(v()); k++; open++; } } } return [out];
  },
  code: [
    ["tầng = [(gốc, 0)]", "level = [(root, 0)]"],
    ["khi tầng còn nút:", "while the level has nodes:"],
    ["    đầu = vị trí của nút trái nhất", "    first = position of the leftmost node"],
    ["    rộng nhất = max(rộng nhất, vị trí nút phải nhất − đầu + 1)", "    best = max(best, position of the rightmost node − first + 1)"],
    ["    với mỗi nút ở vị trí q,     p = q − đầu:", "    for each node at position q,     p = q − first:"],
    ["        con trái ở 2p,     con phải ở 2p + 1", "        left child at 2p,     right child at 2p + 1"],
    ["trả về rộng nhất", "return best"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }]; { const q0 = [0]; for (let i = 1, h = 0; i < L.length && h < q0.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; } } const n = N.length, S = [], pos = Array(n).fill(0), full = Array(n).fill(0); let lv = [0], answer = 0, at = 0; while (lv.length) { const f = pos[lv[0]], z = pos[lv.at(-1)], w = z - f + 1; if (w > answer) { answer = w; at = S.length; } S.push({ lv, f, z, w, best: answer }); const nx = []; for (const u of lv) for (const [s, a] of [["l", 0], ["r", 1]]) { const c = N[u][s]; if (c >= 0) { pos[c] = 2 * (pos[u] - f) + a; nx.push(c); } } lv = nx; } const D = S.length, sm = D <= 5; if (sm) for (let i = 1; i < n; i++) full[i] = 2 * full[N[i].p] + (N[N[i].p].l === i ? 0 : 1); const mc = Math.max(...S.map((s) => s.lv.length));
    push(0, ["Tầng nào của cây rộng nhất?", "Which level of the tree is widest?"], ["Độ rộng một tầng tính từ nút <b>trái nhất</b> tới nút <b>phải nhất</b>, kể cả <b>các chỗ trống ở giữa</b> như trong cây đầy đủ. Giá trị trong nút không quan trọng.", "The width of a level runs from its <b>leftmost</b> to its <b>rightmost</b> node, including <b>the empty places between</b>, as in a full tree. The values do not matter."], { k: -1 });
    push(0, [`Rộng nhất: ${num(answer)}`, `The widest: ${numE(answer)}`], [`Ở tầng thứ ${num(at + 1)}.`, `On level ${numE(at + 1)}.`], { k: at, all: 1 });
    push(1, mc !== answer ? ["Đếm số nút của mỗi tầng?", "Count the nodes of each level?"] : ["Đánh số suốt cả cây?", "Number the places all the way down?"], mc !== answer ? [`Tầng đông nhất chỉ có <b>${num(mc)}</b> nút, thiếu các chỗ trống. Cần biết <b>vị trí</b>, không phải số lượng.`, `The fullest level has only <b>${numE(mc)}</b> node${es(mc)}, which misses the gaps. We need <b>positions</b>, not counts.`] : ["Vị trí <b>gấp đôi sau mỗi tầng</b>: cây sâu 3.000 tầng thì số có gần 1.000 chữ số, tràn mọi kiểu số thường.", "Positions <b>double with each level</b>: 3,000 levels deep the numbers have almost 1,000 digits and overflow."], { k: -1, ct: mc !== answer ? 1 : 0 });
    push(2, ["Đánh số chỗ đứng như cây đầy đủ", "Number the places as in a full tree"], ["Nút ở chỗ <b>p</b> thì con trái ở <b>2p</b>, con phải ở <b>2p + 1</b>. Mỗi tầng lại <b>trừ đi vị trí đầu tiên</b> trước khi tính con, để số không phình to.", "A node at place <b>p</b> has its left child at <b>2p</b> and its right child at <b>2p + 1</b>. On every level <b>subtract the first position</b> before going down, so numbers stay small."], { k: -1, lines: [0] });
    if (sm) S.forEach((t, i) => push(2, [t.lv.length > 1 ? `Tầng ${i + 1}: ${t.z} − ${t.f} + 1 = ${t.w}` : `Tầng ${i + 1}: một nút, rộng 1`, t.lv.length > 1 ? `Level ${i + 1}: ${t.z} − ${t.f} + 1 = ${t.w}` : `Level ${i + 1}: one node, width 1`], [`${t.lv.length} nút${t.w > t.lv.length ? `, ${t.w - t.lv.length} chỗ trống ở giữa` : ""}. Rộng nhất tới giờ: <b>${t.best}</b>.${t.f && i < D - 1 ? ` Trừ ${t.f} rồi mới tính các con.` : ""}`, `${t.lv.length} node${es(t.lv.length)}${t.w > t.lv.length ? `, ${t.w - t.lv.length} empty place${es(t.w - t.lv.length)} between` : ""}. Widest so far: <b>${t.best}</b>.${t.f && i < D - 1 ? ` Subtract ${t.f} before going down.` : ""}`], { k: i, nu: 1, lines: i < D - 1 ? [2, 3, 4, 5] : [2, 3] })); else push(2, ["Đi từng tầng", "Level by level"], [`${num(D)} tầng.`, `${numE(D)} levels.`], { k: -1, lines: [1, 2, 3, 4, 5] });
    end([`Độ rộng lớn nhất: <b>${num(answer)}</b>.`, `The largest width: <b>${numE(answer)}</b>.`], ["Mỗi nút xét một lần: <b>O(n)</b>.", "Every node is seen once: <b>O(n)</b>."], ["Cần khoảng cách trong cây: cho mỗi nút một <b>vị trí</b>, và chỉ giữ <b>hiệu</b> cho số khỏi phình.", "For distances in a tree: give every node a <b>position</b>, and keep only <b>differences</b> so numbers stay small."], { k: at, nu: 1, all: 1 });
    return { answer, steps, N: sm ? N.map((t) => [t.p, t.d]) : [], S: sm ? S.map((s) => ({ a: full[s.lv[0]], b: full[s.lv.at(-1)], w: s.w })) : [], pos: sm ? pos : [], full, D, sm, as: num(answer), answer };
  },

  draw(st, g, { N, S, pos, full, D, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(cây quá sâu để vẽ)", "(tree too deep to draw)"]); else { const w = Math.min(W - 12, 460), x0 = (W - w) / 2, R = (d) => Math.max(8.5, Math.min(16, w / 2 ** d / 2 - 1.5)), dy = 50, y0 = y + 20, X = (p, d) => x0 + ((p + 0.5) * w) / 2 ** d, Y = (d) => y0 + d * dy, at = new Map(N.map(([, d], i) => [d + "_" + full[i], i])); N.forEach(([p, d], i) => { if (p >= 0) g.line("e" + i, X(full[p], d - 1), Y(d - 1), X(full[i], d), Y(d), { c: "soft", w: 1.8, layer: 0 }); }); for (let d = 0; d < D; d++) for (let p = 0; p < 2 ** d; p++) { const i = at.get(d + "_" + p), r = R(d), inn = st.k === d && p >= S[d].a && p <= S[d].b, show = st.nu && (st.all || d <= st.k), big = st.all || st.done; if (i == null) { g.box("s" + d + "_" + p, X(p, d), Y(d), 2 * r, 2 * r, { r, c: inn ? (big ? "g2" : "g1") : "line", fill: "none", dash: true, on: inn, layer: 0 }); continue; } const c = inn ? (big ? "g2" : "g1") : "g0"; g.box("n" + i, X(p, d), Y(d), 2 * r, 2 * r, { t: show ? String(pos[i]) : "", size: r < 12 ? 11 : 14, bold: true, r, c, fill: inn ? "solid" : "tint", layer: 1 }); } y = Y(D - 1) + 26; note("lg", st.nu ? ["số trong nút: vị trí trong tầng", "number inside: position in its level"] : ["nét đứt: chỗ trống", "dashed: empty place"], { size: 12.5, c: "soft" }); note("wd", st.k >= 0 ? [`rộng ${S[st.k].w}`, `width ${S[st.k].w}`] : [" ", " "], { size: 14, bold: true }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
