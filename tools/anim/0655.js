const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 655, Print Binary Tree. The height alone fixes the size of the grid. Every node owns a band of columns and stands in its middle, and the two halves of the band go to its children. Viewers play, pause, step or scrub, switch language, change speed and try random trees with up to nine nodes and at most four levels.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 9, 2, 5, null, 8, null, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, null, 4]] },
    ex1: { name: ["Chỉ một nút", "A single node"], input: [[5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), v = () => r(-9, 20), out = [v()], dp = [0], q = [0]; let k = 1; while (k < n && q.length) { const d = q.shift(); if (d >= 3) break; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 2) === 0) out.push(null); else { out.push(v()); q.push(d + 1); k++; } } } while (out.at(-1) === null) out.pop(); return [out];
  },
  code: [
    ["h = chiều cao của cây (số cạnh)", "h = height of the tree (in edges)"],
    ["lưới có h + 1 hàng và 2^(h + 1) − 1 cột,     toàn ô trống", "grid with h + 1 rows and 2^(h + 1) − 1 columns,     all empty"],
    ["gốc ở hàng 0,     cột chính giữa", "root in row 0,     middle column"],
    ["với mỗi nút ở (hàng, cột):", "for each node at (row, col):"],
    ["    lệch = 2^(h − hàng − 1)", "    shift = 2^(h − row − 1)"],
    ["    con trái ở (hàng + 1, cột − lệch)", "    left child at (row + 1, col − shift)"],
    ["    con phải ở (hàng + 1, cột + lệch)", "    right child at (row + 1, col + shift)"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }]; { const q0 = [0]; for (let i = 1, k = 0; i < L.length && k < q0.length; k++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[k], d: N[q0[k]].d + 1, l: -1, r: -1 }); N[q0[k]][s] = N.length - 1; q0.push(N.length - 1); } i++; } } const n = N.length, h = N.reduce((a, t) => Math.max(a, t.d), 0), w = 2 ** (h + 1) - 1, col = Array(n).fill(0); col[0] = (w - 1) / 2; for (let i = 1; i < n; i++) { const p = N[i].p, o = 2 ** (h - N[p].d - 1); col[i] = col[p] + (N[p].l === i ? -o : o); } const answer = Array.from({ length: h + 1 }, () => Array(w).fill("")); N.forEach((t, i) => { answer[t.d][col[i]] = String(t.v); }); const sm = h <= 3;
    push(0, ["In cây ra một cái lưới", "Print a tree into a grid"], ["Mỗi tầng một hàng. Mỗi nút phải đứng <b>chính giữa</b> phần cột dành cho nó và các con cháu, ô không có nút thì để trống.", "One row per level. Every node must stand <b>in the middle</b> of the columns belonging to it and its descendants. Cells without a node stay empty."], { k: -1, sz: 0 });
    push(0, [`Lưới ${num(h + 1)} hàng, ${num(w)} cột`, `A grid of ${numE(h + 1)} row${es(h + 1)} and ${numE(w)} column${es(w)}`], [h ? "Cha luôn đứng giữa hai nửa của con." : "Một nút thì chỉ một ô.", h ? "A parent always stands between its children's halves." : "One node, one cell."], { k: h, sz: 1, fi: 1 });
    push(1, ["Cứ lấy thứ tự từ trái sang phải?", "Just take the left-to-right order?"], [`Cây có ${num(n)} nút, nhưng lưới cần ${num(w)} cột: <b>chỗ của nút vắng mặt vẫn phải chừa</b>. Đi từng nút mà chưa biết tổng số tầng thì không biết phải chừa bao nhiêu.`, `The tree has ${numE(n)} node${es(n)}, but the grid needs ${numE(w)} column${es(w)}: <b>missing nodes still need their room</b>. Without the number of levels we cannot know how much to leave.`], { k: -1, sz: 0 });
    push(2, [`Trước hết: cao ${num(h)} cạnh`, `First: the height is ${numE(h)} edge${es(h)}`], [`Vậy lưới có ${num(h + 1)} hàng. Mỗi tầng thêm vào làm số cột <b>gấp đôi rồi cộng 1</b>: ${Array.from({ length: Math.min(h + 1, 11) }, (_, i) => num(2 ** (i + 1) - 1)).join(", ")}.`, `So there are ${numE(h + 1)} row${es(h + 1)}. Each extra level <b>doubles the columns and adds 1</b>: ${Array.from({ length: Math.min(h + 1, 11) }, (_, i) => numE(2 ** (i + 1) - 1)).join(", ")}.`], { k: -1, sz: 1, lines: [0, 1] });
    if (sm) for (let d = 0; d <= h; d++) { const T = N.map((_, i) => i).filter((i) => N[i].d === d), o = d ? 2 ** (h - d) : 0; push(2, d ? [`Hàng ${d}: lệch ${o} cột`, `Row ${d}: shift by ${o} column${es(o)}`] : [`Gốc ở cột giữa: cột ${col[0]}`, `The root in the middle: column ${col[0]}`], d ? [T.map((i) => `<b>${num(N[i].v)}</b> ở ${col[N[i].p]} ${col[i] < col[N[i].p] ? "−" : "+"} ${o} = ${col[i]}`).join("; ") + ".", T.map((i) => `<b>${numE(N[i].v)}</b> at ${col[N[i].p]} ${col[i] < col[N[i].p] ? "−" : "+"} ${o} = ${col[i]}`).join("; ") + "."] : ["Dải cột của gốc là cả lưới. Mỗi con sẽ nhận <b>một nửa</b>.", "The root's band is the whole grid. Each child gets <b>one half</b>."], { k: d, sz: 1, bd: 1, lines: d ? [3, 4, 5, 6] : [2] }); } else push(2, ["Đặt từng nút", "Place every node"], [`${num(n)} nút, độ lệch giảm một nửa sau mỗi hàng.`, `${numE(n)} nodes, the shift halves with every row.`], { k: -1, sz: 1, lines: [2, 3, 4, 5, 6] });
    end([`Lưới ${num(h + 1)} × ${num(w)}.`, `A ${numE(h + 1)} × ${numE(w)} grid.`], ["Đặt nút chỉ O(n), còn tạo lưới tốn <b>O(h · 2<sup>h</sup>)</b>.", "Placing nodes is just O(n), making the grid takes <b>O(h · 2<sup>h</sup>)</b>."], ["Vị trí phụ thuộc một con số chung: <b>tính số đó trước</b>, rồi mới điền.", "If positions depend on one global number, <b>compute it first</b>, then fill in."], { k: h, sz: 1, fi: 1 });
    return { answer, steps, N: sm ? N.map((t) => [num(t.v), t.p, t.d]) : [], col, h, w, sm, as: `${num(h + 1)} × ${num(w)}`, answer };
  },

  draw(st, g, { N, col, h, w, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá rộng để vẽ)", "(grid too wide to draw)"]); else { const cw = Math.min(42, (W - 8) / w), x0 = (W - w * cw) / 2, X = (c) => x0 + (c + 0.5) * cw, hh = Math.max(26, Math.min(36, cw)), dy = hh + 16, t0 = y + hh / 2 + 6, Y = (d) => t0 + d * dy, G = ["g0", "g1", "g2", "g3"]; if (st.sz) for (let d = 0; d <= h; d++) for (let c = 0; c < w; c++) g.box("c" + d + "_" + c, X(c), Y(d), cw - 2, hh - 2, { t: "", r: 4, c: "line", fill: "pane", layer: 0 }); N.forEach(([v, p, d], i) => { const on = d <= st.k || !st.sz, o = d ? 2 ** (h - d) : 0, sp = 2 ** (h - d) - 1; if (p >= 0 && on) g.line("e" + i, X(col[p]), Y(d - 1), X(col[i]), Y(d), { c: d === st.k && st.bd ? "g1" : "soft", w: d === st.k && st.bd ? 3 : 1.6, layer: 0 }); if (st.bd && d === st.k) g.box("b" + i, X(col[i]), Y(d), (2 * sp + 1) * cw + 2, hh + 6, { t: "", r: 8, c: G[i % 4], fill: "none", on: true, layer: 0 }); if (!on) return; const L = Math.max(1, v.length); g.box("n" + i, X(col[i]), Y(d), Math.max(cw - 2, 17), hh - 2, { t: v, size: Math.max(11, Math.min(17, (cw - 2) / (L * 0.56))), bold: true, r: 5, c: d === st.k && st.bd ? "g1" : "g0", fill: d === st.k && st.bd ? "solid" : "tint", layer: 1 }); }); y = Y(h) + hh / 2 + 10; if (st.sz) for (let c = 0; c < w; c++) g.text("i" + c, X(c), y, String(c), { size: cw < 21 ? 11 : 12, c: "soft" }); y += 14; }
    if (st.done) ans([as, as]);
    g.text("floor", 0, y, "");
  },
};
