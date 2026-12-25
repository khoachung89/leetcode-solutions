const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 513, Find Bottom Left Tree Value. Send the right child into the queue before the left one. Every row is then read from right to left, so the very last node to come out is the leftmost of the deepest row. Viewers play, pause, step or scrub, switch language, change speed and try random small binary trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 3, 9, 1, null, 6, 12, null, null, 5, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, null, 5, 6, null, null, 7]] },
    ex1: { name: ["Nút sâu nhất là con phải", "The deepest is a right child"], input: [[1, 2, 3, null, null, null, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), P = [null]; const ch = [[0, 0]]; for (let i = 1; i < n; i++) { let p, s; do { p = r(0, i - 1); s = r(0, 1); } while (ch[p][s]); ch[p][s] = i; ch.push([0, 0]); } const o = [], q = [0]; while (q.length) { const v = q.shift(); if (v === null) { o.push(null); continue; } o.push(r(-9, 9)); q.push(ch[v][0] || null, ch[v][1] || null); } while (o.at(-1) === null) o.pop(); return [o];
  },
  code: [
    ["hàng đợi = [gốc]", "queue = [root]"],
    ["khi hàng đợi còn nút:", "while the queue has nodes:"],
    ["    lấy nút ở đầu ra", "    take the node at the front"],
    ["    thêm con phải trước, con trái sau", "    add its right child first, then its left"],
    ["trả về nút lấy ra cuối cùng", "return the last node taken"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; } const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = N[n - 1].d + 1, S = []; { const q = [0]; let h = 0; while (h < q.length) { const v = q[h++]; if (N[v].r >= 0) q.push(N[v].r); if (N[v].l >= 0) q.push(N[v].l); S.push({ v, q: q.slice(h), a: [N[v].r, N[v].l].filter((x) => x >= 0) }); } } const lv = S[n - 1].v, answer = N[lv].v, sm = n <= 11 && D <= 6; let lw = 0; while (N[lw].l >= 0) lw = N[lw].l;
    push(0, ["Nút trái nhất ở tầng sâu nhất", "The leftmost node of the deepest row"], ["Tìm tầng <b>sâu nhất</b>, rồi lấy nút <b>đầu tiên từ trái</b> của tầng đó. Nó không nhất thiết là con trái.", "Find the <b>deepest</b> row, then its <b>first node from the left</b>. It need not be a left child."], { k: 0 });
    push(0, [`Đó là ${num(answer)}`, `It is ${numE(answer)}`], [`Ở tầng ${num(D - 1)}, tính gốc là tầng 0.`, `In row ${numE(D - 1)}, the root being row 0.`], { k: 0, f: 1 });
    push(1, ["Cứ đi theo con trái?", "Keep going to the left child?"], lw !== lv ? [`Sẽ dừng ở <b>${num(N[lw].v)}</b>, tầng ${num(N[lw].d)}: <b>sai</b>, vì nhánh bên phải còn sâu hơn.`, `That stops at <b>${numE(N[lw].v)}</b> in row ${numE(N[lw].d)}: <b>wrong</b>, a branch to the right goes deeper.`] : ["Ở đây tình cờ đúng. Nhưng nhánh bên phải có thể sâu hơn, khi đó sẽ <b>sai</b>.", "Right here by luck. But a branch to the right may go deeper, and then it is <b>wrong</b>."], { k: 0, lw });
    push(2, ["Đi từng tầng, từ phải sang trái", "Row by row, from right to left"], ["Duyệt bằng <b>hàng đợi</b> thì tầng sâu nhất ra sau cùng. Cho <b>con phải vào trước</b>, mỗi tầng sẽ ra từ phải sang trái.", "With a <b>queue</b> the deepest row comes out last. Put <b>the right child in first</b> and each row comes out from right to left."], { k: 0, q: [0], lines: [0] });
    if (sm) S.forEach((t, i) => { const x = num(N[t.v].v), xe = numE(N[t.v].v), a = t.a.map((j) => num(N[j].v)), b = t.a.map((j) => numE(N[j].v)), last = i === n - 1; push(2, last ? [`Lấy ${x} ra: hàng đợi hết`, `Take ${xe}: the queue is empty`] : [`Lấy ${x} ra`, `Take ${xe}`], last ? ["Đây là nút <b>cuối cùng</b>: trái nhất của tầng sâu nhất.", "This is the <b>last</b> node: the leftmost of the deepest row."] : a.length === 2 ? [`Thêm con phải <b>${a[0]}</b> trước, rồi con trái <b>${a[1]}</b>.`, `Add the right child <b>${b[0]}</b> first, then the left child <b>${b[1]}</b>.`] : a.length ? [`Chỉ có một con: thêm <b>${a[0]}</b>.`, `It has one child: add <b>${b[0]}</b>.`] : ["Không có con, không thêm gì.", "No children, nothing to add."], { k: i + 1, u: t.v, q: t.q, lines: last ? [1, 2, 4] : a.length ? [1, 2, 3] : [1, 2] }); }); else push(2, ["Lấy ra tới nút cuối cùng", "Take nodes out until the last one"], [`${num(n)} nút.`, `${numE(n)} nodes.`], { k: 0, lines: [1, 2, 3, 4] });
    end([`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`], ["Mỗi nút vào và ra một lần: <b>O(n)</b>. Hàng đợi chứa nhiều nhất cỡ một tầng.", "Each node goes in and out once: <b>O(n)</b>. The queue holds about one row at most."], ["Đổi <b>thứ tự cho vào</b> là đổi được nút ra cuối cùng, khỏi cần đếm tầng.", "Change <b>the order of entry</b> and you choose which node leaves last, with no need to count rows."], { k: n, f: 1 });
    return { answer, steps, N: sm ? N : [], rk, od: S.map((t) => t.v).slice(0, 12), n, D, sm, lv, as: num(answer), answer };
  },

  draw(st, g, { N, rk, od, n, D, sm, lv, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(58, (W - 10) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 58, inq = new Set(st.q || []), rank = {}; od.forEach((v, i) => { rank[v] = i; }); N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: "soft", w: 1.7 }); }); let lw = new Set(); if (st.lw != null) for (let c = st.lw; c >= 0; c = N[c].p) lw.add(c); N.forEach((t, i) => { const out = rank[i] < st.k, u = st.u === i, f = st.f && i === lv, bad = lw.has(i); g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: mi(t.v), size: Math.max(11, Math.min(16, ((2 * r - 6) / mi(t.v).length) * 1.6)), bold: true, r, c: f ? "g2" : bad ? "red" : u ? "g1" : inq.has(i) ? "g3" : out ? "soft" : "g0", fill: f || u || i === st.lw ? "solid" : "tint", on: u || inq.has(i) }); if (out && !st.f) g.text("o" + i, X(rk[i]), Y(t.d) + r + 9, String(rank[i] + 1), { size: 11.5, c: "soft" }); }); y = Y(D - 1) + r + 32; if (st.q) { const w = Math.min(42, (W - 100) / 5); g.text("ql", 6, y + 2, g.t(["hàng đợi", "queue"]), { size: 13, c: "soft", a: "start" }); st.q.forEach((v, i) => g.box("q" + v, 84 + i * w, y + 2, w - 5, 28, { t: mi(N[v].v), size: Math.max(11, Math.min(15, w * 0.4)), bold: true, r: 6, c: i ? "g3" : "g3", fill: "tint", on: i === 0 })); } y += 22; note("lg", st.k && !st.f ? ["số nhỏ dưới nút: thứ tự lấy ra", "small number: order of leaving"] : [" ", " "], { size: 13, c: "soft" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
