const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 637, Average of Levels in Binary Tree. The tree is read level by level, and each level gives one average. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a breadth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 20, null, null, 15, 7]] },
    wide: { name: ["Cây đầy hơn", "A fuller tree"], input: [[1, 2, 3, 4, 5, 6]] },
    line: { name: ["Một nhánh", "A single branch"], input: [[1, 2, null, 3, null, 4]] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 4 && count < 8 && Math.random() < [1, .92, .65, .4][d] ? (count++, [Math.floor(Math.random() * 25) - 4, grow(d + 1), grow(d + 1)]) : null, out = [], q = [grow(0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "result, level = [], [root]",
    "while level:",
    "    result.append(sum(node.val for node in level) / len(level))",
    "    level = [child for node in level",
    "             for child in (node.left, node.right) if child]",
    "return result",
  ],

  record([list]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [], res = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v);
    for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) { if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); } k++; }
    let col = 0;
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = col++; walk(T[k].r); };
    walk(0);
    // Reference answer: group the values by depth in a depth first walk.
    const sum = [], cnt = [], dive = (k) => { if (k === undefined) return; const { d, v, l, r } = T[k]; sum[d] = (sum[d] ?? 0) + v; cnt[d] = (cnt[d] ?? 0) + 1; dive(l); dive(r); };
    dive(0);
    // Decimals: a comma in Vietnamese, a point in English.
    const plain = sum.map((s, d) => s / cnt[d]), dec = (v) => { const t = show(Math.round(v * 100) / 100); return [t.replace(".", ","), t]; }, eq = (v) => Math.round(v * 100) / 100 === v ? "=" : "≈", all = (w) => plain.map((v) => dec(v)[w]).join(w ? ", " : "; ");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, avg: res.map(dec), ...extra });

    push(0, ["Trung bình của từng tầng", "The average of each level"], ["Với mỗi tầng của cây, tính <b>trung bình cộng</b> các giá trị, từ trên xuống.", "For each level of the tree, find <b>the average</b> of its values, from the top down."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${all(0)}</b>`, `<b>${all(1)}</b>`], { avg: plain.map(dec) });
    push(1, ["Trung bình của các trung bình?", "The average of averages?"], ["Không được: hai nhánh có thể <b>có số nút khác nhau</b>. Phải có đủ cả tầng rồi mới chia.", "No: two branches may <b>hold different numbers of nodes</b>. The whole level is needed before dividing."]);
    push(1, ["Giữ nguyên một tầng trong tay", "Hold one whole level at a time"], ["Từ tầng này, <b>gom các con</b> là có tầng dưới. Mỗi tầng: cộng lại, chia cho số nút.", "From one level, <b>collecting the children</b> gives the next. For each: add up, divide by the count."]);

    let level = [0];
    push(2, ["Tầng đầu chỉ có gốc", "The first level is the root"], ["Danh sách kết quả còn trống.", "The result list is empty."], { level, lines: [0] });
    while (level.length) {
      const s = level.reduce((a, k) => a + T[k].v, 0), m = level.length, a = s / m, next = level.flatMap((k) => [T[k].l, T[k].r].filter((x) => x !== undefined)), [av, ae] = dec(a), d = res.length + 1;
      res.push(a);
      const add = m > 1 ? `(${level.map((k, q) => q ? par(T[k].v) : show(T[k].v)).join(" + ")}) ÷ ${m}` : show(T[level[0]].v);
      push(2, [`Tầng ${d}: ${av}`, `Level ${d}: ${ae}`], [`${m > 1 ? `${add} ${eq(a)} <b>${av}</b>.` : "Chỉ một nút."} ${next.length ? `Tầng dưới có ${next.length} nút.` : "Hết tầng, <b>dừng</b>."}`, `${m > 1 ? `${add} ${eq(a)} <b>${ae}</b>.` : "Just one node."} ${next.length ? `The next level has ${next.length}.` : "No more levels, <b>stop</b>."}`], { level, next, d: d - 1, lines: [1, 2, 3, 4] });
      level = next;
    }
    if (JSON.stringify(res) !== JSON.stringify(plain)) throw new Error("recorded run differs from grouping by depth");

    push(3, ["Xong", "Done"], [`Trả về <b>${all(0)}</b>.`, `Return <b>[${all(1)}]</b>.`], { lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n)</b>. Bộ nhớ bằng <b>tầng rộng nhất</b>.", "Each node once: <b>O(n)</b> time. Memory is <b>the widest level</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Câu hỏi có chữ <b>“từng tầng”</b> thì duyệt theo chiều rộng, mỗi vòng xử lý trọn một tầng. Bài 102 là bản gốc.", "When a question says <b>“each level”</b>, go breadth first, one whole level per round. 102 is the original."]);
    return { T, answer: res, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), side = 84, pitch = Math.min(80, (W - side - 24) / Math.max(4, n)), room = Math.max(4, n) * pitch, x0 = W / 2 - (room + side) / 2, mid = x0 + room / 2, ax = x0 + room + side / 2, d = Math.min(44, pitch * 1.3), lh = 70, top = 54, X = (k) => mid + (T[k].x - (n - 1) / 2) * pitch, Y = (r) => top + r * lh, show = (v) => String(v).replace("-", "−");
    g.text("la", ax, 12, ["trung bình", "average"], { size: 15, c: "g2" });
    for (let r = 0; r <= deep; r++) {
      const now = st.d === r;
      g.box("b" + r, x0 + room / 2, Y(r), room + 8, lh - 12, { t: "", layer: 0, fill: "none", c: now ? "g2" : "line", r: 10 });
      if (st.avg[r]) g.text("a" + r, ax + 2, Y(r), st.avg[r], { size: Math.min(20, (side - 12) / st.avg[r][0].length * 1.7), bold: true, c: "g2" });
    }
    T.forEach((t, k) => {
      const now = st.level?.includes(k), next = st.next?.includes(k), s = show(t.v);
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(T[t.p].d), X(k), Y(t.d), { layer: 1, w: next ? 3 : 2, c: next ? "g1" : "line" });
      g.box("n" + k, X(k), Y(t.d), d, d, { t: s, size: Math.min(19, d * .46, (d - 6) / s.length * 1.7), r: d / 2, layer: 2, c: now ? "g2" : next ? "g1" : "soft", fill: now || next ? "tint" : "pane", on: now, dim: st.d > t.d && .45 });
    });
    g.text("floor", 0, Y(deep) + lh / 2 + 8, "");
  },
};
