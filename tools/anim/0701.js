const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 701, Insert into a Binary Search Tree. Look for the number as if it were in the tree. The search falls off at one empty place, and that is exactly where the new leaf belongs. No old node moves. Viewers play, pause, step or scrub, switch language, change speed and try random search trees with up to ten nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[40, 20, 60, 10, 30, null, 70, null, null, 25], 28] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 7, 1, 3], 5] },
    ex1: { name: ["Cây rỗng", "An empty tree"], input: [[], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const S = [...new Set(arr(r(1, 10), () => r(1, 60)))], v = S.pop(), R = {}; S.forEach((x, i) => { R[x] = [null, null]; if (!i) return; let c = S[0]; for (;;) { const k = x < c ? 0 : 1; if (R[c][k] === null) { R[c][k] = x; break; } c = R[c][k]; } }); const o = [], q = S.length ? [S[0]] : []; while (q.length) { const c = q.shift(); o.push(c); if (c !== null) q.push(...R[c]); } while (o.length && o.at(-1) === null) o.pop(); return [o, v];
  },
  code: [
    ["cây rỗng:     nút mới là gốc", "empty tree:     the new node is the root"],
    ["đứng ở gốc", "stand at the root"],
    ["v < số của nút:     sang trái,     trống thì gắn nút mới vào đó", "v < the node's number:     go left,     if empty hang the new node there"],
    ["v > số của nút:     sang phải,     trống thì gắn nút mới vào đó", "v > the node's number:     go right,     if empty hang the new node there"],
    ["trả về gốc", "return the root"],
  ],

  record([L, v]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = []; if (L.length) { N.push({ v: L[0], p: -1, d: 0, l: -1, r: -1 }); const q0 = [0]; for (let i = 1, h = 0; i < L.length && h < q0.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; } } const n = N.length, S = []; let c = n ? 0 : -1, lo = null, hi = null, at = -1, sd = null; while (c >= 0) { const s = v < N[c].v ? "l" : "r"; if (s === "l") hi = N[c].v; else lo = N[c].v; S.push({ c, s, lo, hi, e: N[c][s] < 0 }); at = c; sd = s; c = N[c][s]; } N.push({ v, p: at, d: at < 0 ? 0 : N[at].d + 1, l: -1, r: -1 }); if (at >= 0) N[at][sd] = n; const answer = [], q = [0]; while (q.length) { const u = q.shift(); if (u < 0) { answer.push(null); continue; } answer.push(N[u].v); q.push(N[u].l, N[u].r); } while (answer.at(-1) === null) answer.pop(); const so = N.map((_, i) => i).sort((a, b) => N[a].v - N[b].v), rk = []; so.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, sm = n <= 12 && D <= 6 && N.every((t) => String(t.v).length <= 4), W0 = (x) => num(x), rg = (t) => [t.lo === null ? `nhỏ hơn ${W0(t.hi)}` : t.hi === null ? `lớn hơn ${W0(t.lo)}` : `giữa ${W0(t.lo)} và ${W0(t.hi)}`, t.lo === null ? `below ${numE(t.hi)}` : t.hi === null ? `above ${numE(t.lo)}` : `between ${numE(t.lo)} and ${numE(t.hi)}`];
    push(0, [`Thêm ${num(v)} vào cây tìm kiếm`, `Add ${numE(v)} to a search tree`], ["Ở mọi nút, bên trái toàn số nhỏ hơn, bên phải toàn số lớn hơn. Thêm số mới sao cho điều đó <b>vẫn đúng</b>.", "At every node all numbers on the left are smaller and all on the right larger. Add the new number so that this <b>stays true</b>."], { k: -1 });
    push(0, at < 0 ? [`${num(v)} thành gốc`, `${numE(v)} becomes the root`] : [`Gắn vào bên ${sd === "l" ? "trái" : "phải"} của ${num(N[at].v)}`, `Hang it on the ${sd === "l" ? "left" : "right"} of ${numE(N[at].v)}`], [at < 0 ? "Cây đang rỗng." : "Không nút cũ nào phải di chuyển.", at < 0 ? "The tree is empty." : "No old node has to move."], { k: -1, nw: 1 });
    push(1, ["Lấy hết ra, sắp lại, dựng cây mới?", "Take all out, sort, build anew?"], ["Được một cây đúng, nhưng phải đụng vào <b>mọi nút</b> chỉ để thêm <b>một số</b>.", "It gives a valid tree, but touches <b>every node</b> just to add <b>one number</b>."], { k: -1 });
    push(2, ["Cứ đi tìm số đó", "Just search for it"], at < 0 ? ["Cây rỗng, tìm hụt ngay từ đầu: chỗ hụt chính là gốc.", "The tree is empty, so the search misses at once: that place is the root."] : ["Số chưa có trong cây, nên việc tìm kiếm sẽ <b>hụt ở một chỗ trống</b>. Trên đường đi ta đã rẽ đúng phía ở mọi nút, vậy chỗ đó <b>vừa đúng</b> cho nó.", "It is not in the tree, so the search <b>ends at an empty place</b>. On the way we turned the right way at every node, so that place <b>fits exactly</b>."], { k: -1, lines: at < 0 ? [0] : [1] });
    if (sm) S.forEach((t, i) => push(2, [`${num(v)} ${t.s === "l" ? "<" : ">"} ${num(N[t.c].v)}: sang ${t.s === "l" ? "trái" : "phải"}`, `${numE(v)} ${t.s === "l" ? "<" : ">"} ${numE(N[t.c].v)}: go ${t.s === "l" ? "left" : "right"}`], [`Chỗ này dành cho các số <b>${rg(t)[0]}</b>.${t.e ? " Trống: gắn vào đây." : ""}`, `This side is for numbers <b>${rg(t)[1]}</b>.${t.e ? " Empty: hang it here." : ""}`], { k: i, nw: t.e ? 1 : 0, lines: [t.s === "l" ? 2 : 3, ...(t.e ? [4] : [])] })); else push(2, ["Đi xuống tới chỗ trống", "Go down to the empty place"], [`${num(S.length)} bước.`, `${numE(S.length)} step${es(S.length)}.`], { k: -1, lines: [2, 3, 4] });
    end([`${num(v)} là lá mới${at < 0 ? " và cũng là gốc" : ""}.`, `${numE(v)} is a new leaf${at < 0 ? " and the root as well" : ""}.`], ["Chỉ đi một đường từ gốc xuống: <b>O(chiều cao)</b>.", "Just one path from the root down: <b>O(height)</b>."], ["Trong cây tìm kiếm, <b>chỗ tìm hụt</b> chính là <b>chỗ để chèn</b>.", "In a search tree <b>where the search fails</b> is <b>where to insert</b>."], { k: S.length - 1, nw: 1 });
    return { answer, steps, N: sm ? N : [], S: sm ? S.map((t) => t.c) : [], rk, D, n, sm, v: num(v), answer };
  },

  draw(st, g, { N, S, rk, D, n, sm, v }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const m = N.length, cw = Math.min(50, (W - 20) / m), X = (k) => W / 2 + (k - (m - 1) / 2) * cw, r = Math.max(12, Math.min(18, cw / 2 + 2)), y0 = y + r + 5, Y = (q) => y0 + q * 54, pa = new Set(S.slice(0, st.k + 1)), cur = st.k >= 0 && !st.done ? S[st.k] : -1; N.forEach((t, i) => { if (t.p < 0 || (i === n && !st.nw)) return; const on = pa.has(i) || (i === n && st.k >= 0); g.line("e" + i, X(rk[t.p]), Y(N[t.p].d), X(rk[i]), Y(t.d), { c: i === n ? "g2" : on ? "g1" : "soft", w: on || i === n ? 3.6 : 1.8, layer: 0 }); }); N.forEach((t, i) => { const nw = i === n, s = String(t.v).replace("-", "−"); if (nw && !st.nw) { return; } g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: s, size: Math.max(11, Math.min(15.5, (2 * r - 6) / (Math.max(2, s.length) * 0.56))), bold: true, r, c: nw ? "g2" : pa.has(i) ? "g1" : "g0", fill: nw || i === cur ? "solid" : "tint", on: nw, layer: 1 }); }); y = Y(D - 1) + r + 10; note("lg", st.nw ? ["xanh lá: nút mới", "green: the new node"] : [`cần thêm: ${v}`, `to add: ${v.replace(/\./g, ",")}`], { size: 13, bold: true, c: st.nw ? "g2" : "ink" }); }
    if (st.done) ans([`đã thêm ${v}`, `added ${v.replace(/\./g, ",")}`]);
    g.text("floor", 0, y, "");
  },
};
