const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 230, Kth Smallest Element in a BST. Going as far left as possible, taking a node, then turning right visits a search tree in sorted order. With the waiting nodes on a stack the walk can stop at the k-th one. Viewers play, pause, step or scrub, switch language, change speed and try random search trees of up to 9 nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 4, 12, 2, 7, null, 15, null, 3, 6], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 6, 2, 4, null, null, 1], 3] },
    ex1: { name: ["Số nhỏ nhất", "The very smallest"], input: [[3, 1, 4, null, 2], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = new Set(); for (let i = r(2, 9); i--;) s.add(r(0, 20)); const T = {}; let root = null; for (const v of s) { T[v] = [null, null]; if (root === null) { root = v; continue; } let c = root; for (;;) { const k = v < c ? 0 : 1; if (T[c][k] === null) { T[c][k] = v; break; } c = T[c][k]; } } const o = [], q = [root]; while (q.length) { const v = q.shift(); o.push(v); if (v !== null) q.push(...T[v]); } while (o.at(-1) === null) o.pop(); return [o, r(1, s.size)];
  },
  code: [
    ["nút = gốc,     ngăn xếp rỗng", "node = root,     empty stack"],
    ["lặp:", "repeat:"],
    ["    đi sang trái hết mức,     đặt mọi nút gặp được lên ngăn xếp", "    go left as far as possible,     push every node met"],
    ["    lấy nút trên cùng ra:     k −= 1", "    pop the top node:     k −= 1"],
    ["    k = 0:     trả về giá trị của nó", "    k = 0:     return its value"],
    ["    nút = con phải của nó", "    node = its right child"],
  ],

  record([L, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; } const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = N[n - 1].d + 1, po = []; { const st = [0]; while (st.length) { const v = st.pop(); po.push(v); if (N[v].l >= 0) st.push(N[v].l); if (N[v].r >= 0) st.push(N[v].r); } po.reverse(); } const S = [], st0 = [], O = []; let v = 0, vis = 0; for (;;) { const nw = []; while (v >= 0) { st0.push(v); nw.push(v); v = N[v].l; } if (nw.length) S.push({ t: 0, nw, s: [...st0], o: [...O], fr: O.at(-1) }); v = st0.pop(); O.push(v); S.push({ t: 1, v, s: [...st0], o: [...O] }); if (O.length === K) break; v = N[v].r; } const answer = N[v].v, sm = n <= 10 && D <= 6 && N.every((t) => t.v < 1000), tc = new Set([...O, ...st0]).size, nm = (l, f) => l.map((i) => f(N[i].v)).join(", ");
    push(0, [`Số nhỏ thứ ${num(K)} trong cây tìm kiếm`, `Number ${numE(K)} from the bottom in a search tree`], ["Ở mọi nút, bên trái nhỏ hơn và bên phải lớn hơn. Đếm từ 1.", "At every node the left side is smaller and the right side larger. Counting starts at 1."], { s: [], o: [] });
    push(0, [`Đó là ${num(answer)}`, `It is ${numE(answer)}`], [K > 1 ? `Có đúng ${num(K - 1)} số nhỏ hơn nó.` : "Đó là số nhỏ nhất.", K > 1 ? `Exactly ${numE(K - 1)} number${es(K - 1)} ${K === 2 ? "is" : "are"} smaller.` : "It is the smallest of all."], { s: [], o: [], z: 1 });
    push(1, ["Gom hết vào mảng rồi sắp xếp?", "Collect everything and sort?"], [`Phải đọc cả ${num(n)} nút rồi sắp xếp: <b>O(n log n)</b>, trong khi cây <b>đã xếp sẵn</b> và chỉ cần ${num(K)} số đầu.`, `That reads all ${numE(n)} node${es(n)} and sorts them: <b>O(n log n)</b>, though the tree <b>is sorted already</b> and only the first ${numE(K)} matter${K === 1 ? "s" : ""}.`], { s: [], o: [] });
    push(2, ["Trái, rồi nút, rồi phải", "Left, then the node, then right"], ["Đi theo thứ tự này thì các giá trị <b>tăng dần</b>. Nút nào chưa tới lượt thì <b>chờ trên ngăn xếp</b>; nhờ vậy dừng lại được ngay khi đủ k số.", "In this order the values <b>come out increasing</b>. A node whose turn has not come <b>waits on a stack</b>, so we can stop the moment there are k numbers."], { s: [], o: [], r: 1, lines: [0] });
    if (sm) S.forEach((q) => push(2, q.t ? [`Lấy ${num(N[q.v].v)}: số thứ ${num(q.o.length)}`, `Take ${numE(N[q.v].v)}: number ${numE(q.o.length)}`] : [`Xếp chờ: ${nm(q.nw, num)}`, `Now waiting: ${nm(q.nw, numE)}`], q.t ? (q.o.length === K ? ["Đủ k số, <b>dừng ngay</b>. Phần còn lại của cây không cần xem.", "That makes k, <b>stop at once</b>. The rest of the tree need not be seen."] : N[q.v].r >= 0 ? [`Nó nhỏ nhất trong các nút đang chờ. Tiếp theo sang <b>con phải</b> của nó.`, `It is the smallest of those waiting. Next, go to <b>its right child</b>.`] : ["Nó không có con phải, nên lấy tiếp nút trên cùng.", "It has no right child, so the next one comes from the stack."]) : q.fr == null ? ["Từ gốc đi sang trái hết mức.", "From the root, left as far as possible."] : [`Từ con phải của ${num(N[q.fr].v)}, lại đi sang trái hết mức.`, `From the right child of ${numE(N[q.fr].v)}, again left as far as possible.`], { s: q.s, o: q.o, r: 1, at: q.t ? q.v : q.nw.at(-1), z: q.t && q.o.length === K ? 1 : 0, lines: q.t ? (q.o.length === K ? [3, 4] : [3, 5]) : [1, 2] })); else push(2, ["Đi trái, lấy nút, sang phải", "Left, take, right"], [`Dừng sau khi lấy ${num(K)} nút.`, `Stop after taking ${numE(K)} node${es(K)}.`], { s: [], o: [], lines: [1, 2, 3, 4, 5] });
    end([`Số nhỏ thứ ${num(K)}: <b>${num(answer)}</b>.`, `Number ${numE(K)} from the bottom: <b>${numE(answer)}</b>.`], ["Đi xuống một lần rồi lấy k nút: <b>O(chiều cao + k)</b>.", "One way down, then k nodes: <b>O(height + k)</b>."], ["Duyệt <b>trái, nút, phải</b> một cây tìm kiếm là đọc một dãy đã xếp.", "Walking a search tree <b>left, node, right</b> is reading a sorted row."], { s: S.at(-1).s, o: O, r: 1, z: 1 });
    return { answer, steps, N: sm ? N : [], rk, n, D, sm, K, zz: v, as: num(answer), answer };
  },

  draw(st, g, { N, rk, n, D, sm, K, zz, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("nb", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(58, (W - 8) / n), X = (i) => W / 2 + (rk[i] - (n - 1) / 2) * cw, r = Math.max(13, Math.min(17, cw / 2 - 1 + 4)), y0 = y + r + 4, dy = 54, Y = (i) => y0 + N[i].d * dy; const W1 = new Set(st.s), O = new Set(st.o); N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(t.p), Y(t.p), X(i), Y(i), { c: "soft", w: 1.8 }); }); N.forEach((t, i) => { const s = String(t.v), c = st.z && i === zz ? "g2" : O.has(i) ? "g0" : W1.has(i) ? "g1" : "soft"; g.box("n" + i, X(i), Y(i), 2 * r, 2 * r, { t: s, size: Math.max(11, Math.min(16, (r * 2) / (s.length * 0.72))), bold: true, r, c, fill: st.at === i || (st.z && i === zz) ? "solid" : "tint" }); }); const yo = y0 + (D - 1) * dy + r + 34; if (st.r) for (let k = 0; k < n; k++) { const i = st.o[k], on = i != null; g.box("o" + k, W / 2 + (k - (n - 1) / 2) * cw, yo, cw - 5, 28, { t: on ? String(N[i].v) : "", size: Math.max(12, Math.min(16, cw * 0.45)), bold: true, r: 5, c: on ? (st.z && k === K - 1 ? "g2" : "g0") : "line", fill: on ? (st.z && k === K - 1 ? "solid" : "tint") : "none" }); g.text("k" + k, W / 2 + (k - (n - 1) / 2) * cw, yo + 23, String(k + 1), { size: 12.5, c: k === K - 1 ? "g2" : "soft", bold: k === K - 1 }); } y = yo + 34; const ys = y + 16; if (st.r) { g.text("sl", 8, ys, g.t(["đang chờ:", "waiting:"]), { size: 13.5, c: "g1", bold: true, a: "start" }); st.s.forEach((i, k) => g.box("s" + i, 98 + k * 40, ys, 34, 28, { t: String(N[i].v), size: 15, bold: true, r: 5, c: "g1", fill: k === st.s.length - 1 ? "solid" : "tint" })); } y = ys + 20; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
