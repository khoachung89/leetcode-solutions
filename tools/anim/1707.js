const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1707, Maximum XOR With an Element From Array. Questions are answered by growing limit while a binary tree of the allowed numbers grows, always walking to the opposite bit. Viewers play, pause, step or scrub, switch language, change speed and try random questions. It reads like a binary trie visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 4, 6, 6, 3], [[5, 4], [1, 1], [6, 3], [2, 7]]] },
    lc: { name: ["Năm số đầu", "First five numbers"], input: [[0, 1, 2, 3, 4], [[3, 1], [1, 3], [5, 6]]] },
    one: { name: ["Một số", "One number"], input: [[4], [[3, 4], [3, 2]]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 4 + R(3) }, () => R(8)), Array.from({ length: 3 }, () => [R(8), R(9)])]; },
  code: [
    ["xếp nums; xếp câu hỏi theo giới hạn m", "sort nums; sort the questions by limit m"],
    ["for x, m in câu hỏi:", "for x, m in questions:"],
    ["    thêm vào cây mọi số ≤ m chưa thêm", "    insert every number ≤ m not yet in"],
    ["    if cây rỗng: đáp án là −1", "    if the tree is empty: answer −1"],
    ["    từ bit cao: rẽ sang bit ngược nếu có", "    from the top bit: take the opposite if any"],
    ["return đáp án theo thứ tự ban đầu", "return the answers in the first order"],
  ],

  record([A, Q]) {
    const N = [...A].sort((a, b) => a - b), mx = Math.max(...A, ...Q.map((q) => q[0])), B = Math.max(1, 32 - Math.clz32(mx)), small = B <= 3 && A.length <= 8 && Q.length <= 4, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), O = Q.map((_, i) => i).sort((a, b) => Q[a][1] - Q[b][1] || a - b), root = {}, ans = Array(Q.length).fill(-1), log = []; let c = 0;
    O.forEach((qi) => { const [x, m] = Q[qi], add = []; while (c < N.length && N[c] <= m) { let nd = root; for (let b = B - 1; b >= 0; b--) nd = nd[(N[c] >> b) & 1] ||= {}; add.push(N[c]); c++; } let v = -1, path = [], opp = []; if (c) { let nd = root; v = 0; for (let b = B - 1; b >= 0; b--) { const w = (x >> b) & 1, o = w ^ 1, t = nd[o] ? o : w; opp.push(t === o); nd = nd[t]; v = v * 2 + t; path.push(v); } ans[qi] = x ^ v; } if (small) log.push({ qi, x, m, add, c, v, opp, a: ans[qi], done: ans.slice() }); });
    if (A.length * Q.length <= 4e5) Q.forEach(([x, m], i) => { let z = -1; A.forEach((a) => { if (a <= m) z = Math.max(z, x ^ a); }); if (z !== ans[i]) throw new Error(`trying every number gives ${z}, not ${ans[i]}`); });
    const bn = (v) => v.toString(2).padStart(B, "0"), S = small ? { c: 0, seen: 0 } : {};
    push(0, ["Tìm số khác mình nhiều nhất", "Find the most different number"], ["Mỗi câu hỏi (x, m): trong các số <b>không quá m</b>, số nào ghép với x cho ⊕ <b>lớn nhất</b>? Phép ⊕ cho bit 1 ở chỗ hai số <b>khác bit</b>.", "Each question (x, m): among the numbers <b>at most m</b>, which gives the <b>largest</b> ⊕ with x? The ⊕ has a 1 wherever the two <b>bits differ</b>."], { ...S, plain: true });
    push(1, ["Thử từng số?", "Try every number?"], ["100\u00a0000 câu hỏi nhân 100\u00a0000 số là <b>mười tỉ lần thử</b>.", "100,000 questions times 100,000 numbers is <b>ten billion tries</b>."], { ...S, plain: true });
    push(2, ["Cây bit chỉ lớn dần", "A bit tree that only grows"], ["Trả lời câu có <b>m nhỏ trước</b>, nên số được phép chỉ thêm vào. Mỗi số là một đường đi trong cây: <b>trái là bit 0, phải là bit 1</b>.", "Answer the questions with <b>small m first</b>, so allowed numbers are only added. Each number is a path in the tree: <b>left is bit 0, right is bit 1</b>."], { ...S, lines: [0] });
    const ad = (l) => l.length ? [`Thêm ${l.join(", ")}. `, `Insert ${l.join(", ")}. `] : ["", ""];
    if (small) log.forEach((e) => { const [p, q] = ad(e.add), al = e.v >= 0 && e.opp.every(Boolean); push(2, [`x = ${e.x}, m = ${e.m}`, `x = ${e.x}, m = ${e.m}`], e.v < 0 ? [`Chưa có số nào ≤ ${e.m}: cây rỗng, đáp án <b>−1</b>.`, `No number is ≤ ${e.m} yet: the tree is empty, answer <b>−1</b>.`] : [`${p}x là ${bn(e.x)}. Từ trên xuống luôn <b>rẽ sang bit ngược</b>${al ? "" : ", chỗ nào không có thì đành đi cùng bit"}. Tới số <b>${e.v}</b>.`, `${q}x is ${bn(e.x)}. Going down, always <b>turn to the opposite bit</b>${al ? "" : ", or follow the same bit where it is missing"}. We reach <b>${e.v}</b>.`], { c: e.c, v: e.v, q: e.qi, done: e.done, seen: log.indexOf(e) + 1, lines: e.v < 0 ? [1, 2, 3] : [1, 2, 4], calc: e.v < 0 ? [] : [{ t: `${bn(e.x)} ⊕ ${bn(e.v)} = ${bn(e.a)}`, c: "g2" }, { t: `= ${e.a}`, c: "g2" }] }); });
    else push(2, ["Rẽ sang bit ngược", "Turn to the opposite bit"], ["Từ bit cao nhất, có nhánh ngược bit với x thì <b>rẽ vào đó</b>: thắng ở bit cao hơn mọi bit thấp cộng lại.", "From the top bit, take the branch opposite to x <b>whenever it exists</b>: a win at a high bit beats all lower bits together."], { lines: [1, 2, 3, 4] });
    const E = small ? { c, done: ans, seen: Q.length, end: true } : {}, sh = ans.length <= 6 ? ans.map((a) => (a < 0 ? "−1" : a)).join(", ") : null; push(3, sh ? [`Kết quả: ${sh}`, `Result: ${sh}`] : ["Kết quả", "Result"], [`Ghi đáp án về <b>đúng chỗ câu hỏi ban đầu</b>.`, `Answers go back to <b>the questions' first order</b>.`], { ...E, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số thêm một lần, mỗi câu đi một đường, đều <b>30 bước</b>. Thêm hai lần xếp thứ tự.", "Each number is inserted once and each question walks one path, <b>30 steps</b> each. Plus two sorts."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Câu hỏi có <b>giới hạn</b>? Xếp theo giới hạn để dữ liệu chỉ thêm vào. Cần ⊕ lớn nhất thì đi cây bit, <b>luôn rẽ ngược</b>.", "Questions with a <b>limit</b>? Sort by it so data is only added. For the largest ⊕, walk a bit tree and <b>always turn the opposite way</b>."], E);
    return { answer: ans, steps, N, Q, O, B, small, n: A.length };
  },

  draw(st, g, { N, Q, O, B, small, n }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} số, ${Q.length} câu hỏi`, `${n} ${n === 1 ? "number" : "numbers"}, ${Q.length} ${Q.length === 1 ? "question" : "questions"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(44, (W - 4) / n); N.forEach((v, i) => { const on = i < st.c; g.box("n" + i, W / 2 + (i - (n - 1) / 2) * u, 18, u - 6, 30, { t: String(v), size: 17, bold: true, c: v === st.v ? "g1" : on ? "g0" : "soft", fill: on ? "tint" : "pane", dim: !st.plain && !on, r: 5 }); });
    if (!st.plain) { const L = 1 << B, z = Math.min(side ? 62 : 42, (W - 4) / L), h = 46, top = 62, has = (d, p) => N.slice(0, st.c).some((v) => v >> (B - d) === p), on = (d, p) => st.v >= 0 && st.v >> (B - d) === p, X = (d, p) => W / 2 + ((p + 0.5) * (L >> d) - L / 2) * z, Y = (d) => top + d * h; for (let d = 0; d <= B; d++) for (let p = 0; p < 1 << d; p++) { const e = has(d, p) || (d === 0 && st.c), o = e && on(d, p); if (d) g.line(`e${d}-${p}`, X(d - 1, p >> 1), Y(d - 1), X(d, p), Y(d), { c: o ? "g1" : e ? "g0" : "line", w: o ? 5 : e ? 2.5 : 1, dash: !e, layer: 0 }); const leaf = d === B; g.box(`v${d}-${p}`, X(d, p), Y(d), leaf ? 30 : 22, leaf ? 30 : 22, { t: leaf ? String(p) : d ? String(p & 1) : "", size: leaf ? 16 : 14, bold: o, c: o ? "g1" : e ? "g0" : "line", fill: e ? "tint" : "pane", dim: !e, on: o && leaf, r: leaf ? 6 : 11, layer: 1 }); } }
    const w = Math.min(side ? 130 : 116, (W - 4) / Q.length), y = 62 + B * 46 + 66, L = st.plain || st.end ? Q.map((_, i) => i) : O; g.text("ql", W / 2, y - 35, st.plain || st.end ? ["câu hỏi theo thứ tự ban đầu", "questions in the first order"] : ["câu hỏi, m nhỏ trước", "questions, small m first"], { size: 14 }); L.forEach((qi, i) => { const [x, m] = Q[qi], dn = st.end || O.indexOf(qi) < st.seen, now = st.q === qi, a = dn ? st.done[qi] : null, cx = W / 2 + (i - (Q.length - 1) / 2) * w, c = !dn ? "soft" : a < 0 ? "red" : "g2"; g.box("q" + qi, cx, y, w - 8, 44, { c, fill: dn ? "tint" : "pane", on: now, r: 6, layer: 0 }); g.text("qa" + qi, cx, y - 10, w < 95 ? `${x}, ≤ ${m}` : `x = ${x}, m = ${m}`, { size: 14, c: "ink", layer: 1 }); g.text("qb" + qi, cx, y + 11, a === null ? "?" : a < 0 ? "−1" : String(a), { size: 16, bold: true, c, layer: 1 }); });
    g.text("floor", 0, y + 28, "");
  },
};
