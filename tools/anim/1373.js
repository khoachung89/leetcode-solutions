const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1373, Maximum Sum BST in Binary Tree. Every node gets a short summary from its two children, so each subtree is judged once. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a binary search tree and post-order visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 5, 14, 1, 7, 0, 17, null, null, null, 9, null, 6]] },
    neg: { name: ["Toàn số âm", "All negative"], input: [[-4, -2, -5]] },
    whole: { name: ["Cả cây đều đúng", "The whole tree works"], input: [[6, 3, 9, 1, 4, 7]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), T = [{ d: 0, lo: 0, hi: 20, v: 10 }], size = 6 + R(4);
    while (T.length < size) { const p = T[R(T.length)], s = R(2) ? "l" : "r"; if (p[s] !== undefined || p.d > 2) continue; const lo = s === "l" ? p.lo : p.v, hi = s === "l" ? p.v : p.hi; p[s] = T.length; T.push({ d: p.d + 1, lo, hi, v: R(4) ? Math.floor((lo + hi) / 2) - 1 + R(3) : R(20) - 3 }); }
    const out = [], q = [0]; while (q.length) { const i = q.shift(); if (i === null) { out.push(null); continue; } out.push(T[i].v); q.push(T[i].l ?? null, T[i].r ?? null); } while (out.at(-1) === null) out.pop(); return [out];
  },
  code: [
    "def visit(node):",
    ["    if not node: return True, +inf, -inf, 0   # cây rỗng", "    if not node: return True, +inf, -inf, 0   # empty tree"],
    "    lb, lmin, lmax, lsum = visit(node.left)",
    "    rb, rmin, rmax, rsum = visit(node.right)",
    "    if lb and rb and lmax < node.val < rmin:",
    "        s = lsum + node.val + rsum",
    "        best = max(best, s)",
    "        return True, min(lmin, node.val), max(rmax, node.val), s",
    ["    return False, 0, 0, 0                     # hỏng, cha cũng hỏng", "    return False, 0, 0, 0                     # broken, so is the parent"],
  ],

  record([tree]) {
    const T = [], steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), q = [[-1, 0]], m = (x) => (x < 0 ? "−" + -x : String(x));
    for (let at = 0; at < tree.length && q.length;) { const [p, right] = q.shift(), v = tree[at++]; if (v === null || v === undefined) continue; const i = T.length; T.push({ v, p, l: -1, r: -1, d: p < 0 ? 0 : T[p].d + 1 }); if (p >= 0) T[p][right ? "r" : "l"] = i; q.push([i, 0], [i, 1]); }
    const n = T.length, order = [], stack = [0]; while (stack.length) { const i = stack.pop(); order.push(i); if (T[i].l >= 0) stack.push(T[i].l); if (T[i].r >= 0) stack.push(T[i].r); } order.reverse();
    const line = (r) => { const s = [], z = []; let i = r; while (s.length || i >= 0) { while (i >= 0) { s.push(i); i = T[i].l; } i = s.pop(); z.push(i); i = T[i].r; } return z; }; line(0).forEach((i, x) => { T[i].x = x; });
    const E0 = { ok: true, lo: Infinity, hi: -Infinity, s: 0 }, info = Array(n), at = (i) => (i < 0 ? E0 : info[i]), log = []; let best = 0, bi = -1;
    for (const i of order) { const a = at(T[i].l), b = at(T[i].r), v = T[i].v, ok = a.ok && b.ok && a.hi < v && v < b.lo; info[i] = ok ? { ok, lo: Math.min(a.lo, v), hi: Math.max(b.hi, v), s: a.s + v + b.s } : { ok }; const up = ok && info[i].s > best; if (up) { best = info[i].s; bi = i; } log.push({ i, a, b, ok, up, best, bi }); }
    if (n <= 40) { let z = 0; for (let i = 0; i < n; i++) { const vs = line(i).map((j) => T[j].v); if (vs.every((x, k) => !k || vs[k - 1] < x)) z = Math.max(z, vs.reduce((x, y) => x + y, 0)); } if (z !== best) throw new Error(`reading every subtree in order gives ${z}, not ${best}`); }
    const sub = (i) => (i < 0 ? [] : line(i)), val = (i) => T[i].v; let trap; for (let i = 0; i < n && !trap; i++) { const { l, r, v } = T[i]; if ((l >= 0 && val(l) >= v) || (r >= 0 && val(r) <= v) || (l < 0 && r < 0)) continue; const w = sub(l).find((j) => val(j) >= v) ?? sub(r).find((j) => val(j) <= v); if (w !== undefined) trap = [i, w, sub(l).includes(w)]; }

    push(0, ["Tìm cây con tổng lớn nhất", "Find the richest subtree"], ["Trong các cây con là <b>cây tìm kiếm nhị phân</b> (mọi số bên trái nhỏ hơn, mọi số bên phải lớn hơn), tìm <b>tổng lớn nhất</b>. Không có cái nào dương thì trả về 0.", "Among subtrees that are <b>binary search trees</b> (everything on the left smaller, everything on the right larger), find <b>the largest sum</b>. If none is positive, return 0."], {});
    push(1, ["Chỉ so với hai con?", "Compare only with the children?"], trap ? [`Nút ${m(val(trap[0]))} trông ổn với hai con của nó. Nhưng số <b>${m(val(trap[1]))}</b> nằm sâu bên ${trap[2] ? "trái lại <b>không nhỏ hơn</b>" : "phải lại <b>không lớn hơn</b>"}, nên cả cây con này hỏng.`, `Node ${m(val(trap[0]))} looks fine next to its children. But <b>${m(val(trap[1]))}</b>, deeper on the ${trap[2] ? "left, is <b>not smaller</b>" : "right, is <b>not larger</b>"}, so this whole subtree fails.`] : ["Nhìn hai con là <b>chưa đủ</b>: một số nằm sâu hơn vẫn có thể sai phía. Còn dò lại cả cây con ở mỗi nút thì <b>quá chậm</b>.", "Looking at the children is <b>not enough</b>: a deeper number can still be on the wrong side. Rescanning every subtree is <b>too slow</b>."], trap ? { hot: [trap[0]], bad: [trap[1]], tree: sub(trap[0]) } : {});
    push(2, ["Mỗi nút tóm tắt ba số", "Three numbers per node"], ["Đi từ dưới lên. Mỗi cây con chỉ cần báo cho cha: <b>có đúng không, số nhỏ nhất, số lớn nhất và tổng</b>.", "Go from the bottom up. Each subtree tells its parent only: <b>is it valid, its smallest, its largest and its sum</b>."], { done: [], best: 0, lines: [0, 1] });
    if (n <= 12) { const done = []; log.forEach(({ i, a, b, ok, up, best: bb }) => { done.push(i); const { l, r, v } = T[i], V = m(v), leaf = l < 0 && r < 0, badc = [l, r].filter((k, z) => k >= 0 && !(z ? b : a).ok), wl = a.ok && a.hi >= v, wr = b.ok && b.lo <= v; const calc = badc.length || leaf ? [] : [l >= 0 && { t: [`trái lớn nhất ${m(a.hi)} ${wl ? "≥" : "<"} ${V}`, `left max ${m(a.hi)} ${wl ? "≥" : "<"} ${V}`], c: wl ? "red" : "g2" }, r >= 0 && { t: [`phải nhỏ nhất ${m(b.lo)} ${wr ? "≤" : ">"} ${V}`, `right min ${m(b.lo)} ${wr ? "≤" : ">"} ${V}`], c: wr ? "red" : "g2" }].filter(Boolean);
        push(2, [`Nút ${V}: ${ok ? "đúng" : "hỏng"}`, `Node ${V}: ${ok ? "valid" : "broken"}`], leaf ? [`Nút lá <b>luôn đúng</b>, tổng là ${V}${up ? ", lớn nhất tới giờ" : ""}.`, `A leaf is <b>always valid</b>, with sum ${V}${up ? ", the best so far" : ""}.`] : ok ? [`Cả hai bên đều hợp với ${V}. Tổng cây con này là <b>${m(info[i].s)}</b>${up ? ", <b>lớn nhất</b> tới giờ" : `, không hơn ${bb}`}.`, `Both sides agree with ${V}. This subtree sums to <b>${m(info[i].s)}</b>${up ? ", <b>the best</b> so far" : `, not above ${bb}`}.`] : badc.length ? [`Con ${badc.map((k) => m(val(k))).join(" và ")} đã hỏng thì cây con này <b>cũng hỏng theo</b>.`, `Child ${badc.map((k) => m(val(k))).join(" and ")} is broken, so this subtree is <b>broken too</b>.`] : wl ? [`Bên trái có số ${m(a.hi)}, <b>không nhỏ hơn ${V}</b>. Cây con này hỏng.`, `The left side holds ${m(a.hi)}, which is <b>not smaller than ${V}</b>. This subtree is broken.`] : [`Bên phải có số ${m(b.lo)}, <b>không lớn hơn ${V}</b>. Cây con này hỏng.`, `The right side holds ${m(b.lo)}, which is <b>not larger than ${V}</b>. This subtree is broken.`], { done: done.slice(), hot: [i], tree: sub(i), best: bb, calc, lines: leaf ? [1, 4, 5, 6, 7] : ok ? [2, 3, 4, 5, 6, 7] : [2, 3, 4, 8] }); }); }
    const E = { done: order, best, tree: bi < 0 ? [] : sub(bi), win: true };
    push(3, [`Kết quả: ${best}`, `Result: ${best}`], bi < 0 ? ["Không cây con nào có tổng dương, nên lấy <b>cây rỗng</b>: 0.", "No subtree has a positive sum, so take <b>the empty tree</b>: 0."] : [`Cây con gốc ${m(val(bi))} là tốt nhất, tổng <b>${best}</b>.`, `The subtree at ${m(val(bi))} is best, with sum <b>${best}</b>.`], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút chỉ ghép tóm tắt của hai con: <b>n bước</b>.", "Each node only joins its children's summaries: <b>n steps</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi về <b>mọi cây con</b>? Đi từ dưới lên, để mỗi con gửi cho cha một <b>bản tóm tắt ngắn</b> vừa đủ dùng.", "A question about <b>every subtree</b>? Work upwards and let each child send its parent a <b>short summary</b>, just enough to decide."], E);
    return { answer: best, steps, T, info, m };
  },

  draw(st, g, { T, info, m }) {
    const { W } = g, side = W > 640, n = T.length, u = Math.min(side ? 70 : 39, (W - 4) / n), X = (i) => W / 2 + (T[i].x - (n - 1) / 2) * u, deep = Math.min(4, Math.max(...T.map((t) => t.d))), H = 68, Y = (i) => 22 + T[i].d * H, r = side ? 42 : Math.min(36, u - 3), tr = new Set(st.tree || []);
    T.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(t.p), Y(t.p), X(i), Y(i), { c: tr.has(i) && tr.has(t.p) ? (st.win ? "g2" : "g1") : "line", w: tr.has(i) && tr.has(t.p) ? 4 : 2, layer: 0 }); });
    T.forEach((t, i) => { const dn = st.done?.includes(i), hot = st.hot?.includes(i), bad = st.bad?.includes(i), win = st.win && tr.has(i), ok = info[i].ok; g.box("n" + i, X(i), Y(i), r, 32, { t: m(t.v), size: 17, bold: true, c: bad ? "red" : win ? "g2" : dn ? (ok ? "g0" : "red") : hot ? "g1" : "soft", fill: bad || win || dn || hot ? "tint" : "pane", on: !!(hot || bad || win), r: 16, layer: 1 }); if (dn) g.text("s" + i, X(i), Y(i) + 26, ok ? m(info[i].s) : "×", { size: 14, bold: !!hot, c: ok ? "ink" : "red" }); });
    const foot = 22 + deep * H + 58; if (st.best !== undefined) g.text("b", W / 2, foot, [`tổng lớn nhất tới giờ: ${st.best}`, `best sum so far: ${st.best}`], { size: 15, bold: true }); g.text("floor", 0, foot + 14, "");
  },
};
