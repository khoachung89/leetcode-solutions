const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 598, Range Addition II. Every operation covers a rectangle from the same corner, so the cells hit every time form the smallest one. Viewers play, pause, step or scrub, switch language, change speed and try random operations. It reads like an overlapping rectangles visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 5, [[3, 4], [2, 5], [4, 3]]] },
    two: { name: ["Hai phép cộng", "Two operations"], input: [3, 3, [[2, 2], [3, 3]]] },
    none: { name: ["Không có phép nào", "No operations"], input: [3, 4, []] },
  },
  random() { const f = (n) => 1 + Math.floor(Math.random() * n), m = 1 + f(5), n = 1 + f(6); return [m, n, Array.from({ length: f(5) - 1 }, () => [f(m), f(n)])]; },
  code: [
    "for a, b in ops:",
    "    m = min(m, a)",
    "    n = min(n, b)",
    "return m * n",
  ],

  record([m, n, ops]) {
    const small = m <= 8 && n <= 8, steps = [], num = (v) => [v.toLocaleString("de-DE"), v.toLocaleString("en-US")], [mv, me] = num(m), [nv, ne] = num(n), answerOf = (cells) => { const top = Math.max(...cells); return cells.filter((c) => c === top).length; };
    // Reference answer: really add on a small table; on a huge one, sort the corners.
    const counts = (k) => Array.from({ length: m * n }, (_, i) => ops.slice(0, k).filter(([a, b]) => Math.floor(i / n) < a && i % n < b).length);
    const plain = small ? answerOf(counts(ops.length)) : [m, ...ops.map((o) => o[0])].sort((a, b) => a - b)[0] * [n, ...ops.map((o) => o[1])].sort((a, b) => a - b)[0], [pv, pe] = num(plain);
    let h = m, w = n;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, h, w, done: 0, ...extra, cells: small ? counts(extra.done ?? 0) : undefined }), bar = () => { const [a, b] = num(h), [c, d] = num(w); return [{ c: "g2", t: [`vùng chung <strong>${a} × ${c}</strong>`, `shared area <strong>${b} × ${d}</strong>`] }]; };

    push(0, ["Mỗi phép cộng phủ một góc bảng", "Each operation covers a corner"], [`Bảng ${mv} × ${nv} toàn số 0. Phép (a, b) cộng 1 cho <b>a hàng đầu, b cột đầu</b>. Cuối cùng có <b>bao nhiêu ô mang số lớn nhất</b>?`, `A ${me} × ${ne} table of zeros. Operation (a, b) adds 1 to <b>the first a rows and b columns</b>. In the end, <b>how many cells hold the maximum</b>?`]);
    push(0, [`Ở đây là ${pv} ô`, `Here it is ${pe}`], ops.length ? [`Chúng được cộng đủ cả ${ops.length} lần.`, `They were hit all ${ops.length} time${ops.length === 1 ? "" : "s"}.`] : ["Không cộng gì cả nên mọi ô đều bằng 0, và 0 là lớn nhất.", "Nothing is added, so every cell is 0, and 0 is the maximum."], { done: ops.length, h: Math.min(m, ...ops.map((o) => o[0])), w: Math.min(n, ...ops.map((o) => o[1])), mark: true });
    push(1, ["Cộng thật từng ô rồi đếm?", "Really add, cell by cell, then count?"], ["Bảng có thể tới 40.000 × 40.000: <b>1,6 tỉ ô</b> cho mỗi phép cộng.", "The table can be 40,000 × 40,000: <b>1.6 billion cells</b> for each operation."]);
    push(1, ["Mọi hình đều chung góc trên trái", "All rectangles share the top left corner"], ["Ô được cộng nhiều nhất là ô <b>nằm trong mọi hình</b>. Phần chung ấy cũng là một hình chữ nhật: <b>a nhỏ nhất × b nhỏ nhất</b>.", "The most hit cells lie <b>in every rectangle</b>. That shared part is a rectangle too: <b>smallest a × smallest b</b>."]);

    push(2, ["Ban đầu vùng chung là cả bảng", "At first the shared area is the whole table"], ops.length ? ["Mỗi phép cộng chỉ có thể làm nó nhỏ đi.", "Each operation can only shrink it."] : ["Không có phép nào nên nó giữ nguyên.", "With no operations it stays that way."], { mark: true, calc: bar(), lines: [0] });
    ops.forEach(([a, b], k) => {
      const oh = h, ow = w;
      h = Math.min(h, a); w = Math.min(w, b);
      const [av, ae] = num(a), [bv, be] = num(b), rows = h < oh, cs = w < ow;
      push(2, [`Phép ${k + 1}: (${av}, ${bv})`, `Operation ${k + 1}: (${ae}, ${be})`], rows || cs ? [`Vùng chung hẹp lại: <b>${rows && cs ? "bớt cả hàng lẫn cột" : rows ? "bớt hàng" : "bớt cột"}</b>.`, `The shared area shrinks: <b>${rows && cs ? "fewer rows and columns" : rows ? "fewer rows" : "fewer columns"}</b>.`] : ["Hình này phủ trọn vùng chung, <b>không đổi</b>.", "It covers the whole shared area, <b>no change</b>."], { op: [a, b], done: k + 1, mark: true, calc: bar(), lines: [0, 1, 2] });
    });
    const answer = h * w;
    if (answer !== plain) throw new Error("recorded run differs from real adding");

    const end = { done: ops.length, mark: true }, [hv, he] = num(h), [wv, we] = num(w);
    push(3, ["Xong", "Done"], [`${hv} × ${wv} = <b>${pv}</b>.`, `${he} × ${we} = <b>${pe}</b>.`], { ...end, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi phép nhìn một lần: thời gian <b>O(số phép)</b>, bộ nhớ <b>O(1)</b>. Bảng to cỡ nào cũng không ảnh hưởng.", "One look per operation: <b>O(operations)</b> time, <b>O(1)</b> memory. The table's size does not matter."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đề mô tả một quá trình dài không có nghĩa là phải làm theo. Hãy hỏi <b>kết quả cuối trông thế nào</b>.", "A long process in the statement need not be simulated. Ask <b>what the final result looks like</b>."], end);
    return { m, n, small, answer, steps };
  },

  draw(st, g, { m, n, small }) {
    const { W } = g, top = 14;
    if (small) {
      const p = Math.min(58, (W - 24) / Math.max(n, 4), 330 / Math.max(m, 3)), x0 = W / 2 - n * p / 2, X = (c) => x0 + (c + .5) * p, Y = (r) => top + (r + .5) * p;
      st.cells.forEach((v, i) => { const r = Math.floor(i / n), c = i % n, share = st.mark && r < st.h && c < st.w, hit = st.op && r < st.op[0] && c < st.op[1]; g.box("c" + i, X(c), Y(r), p - 6, p - 6, { t: String(v), size: (p - 6) * .44, c: share ? "g2" : hit ? "g1" : "g0", fill: share ? "tint" : "pane", dim: st.part === 2 && st.op && !hit && .5 }); });
      if (st.op) g.box("op", x0 + st.op[1] * p / 2, top + st.op[0] * p / 2, st.op[1] * p + 2, st.op[0] * p + 2, { t: "", c: "g1", fill: "none", layer: 2, r: 9 });
      g.text("floor", 0, top + m * p + 12, "");
      return;
    }
    // A huge table: rectangles drawn to scale, with a least visible size.
    const s = Math.min((W - 40) / n, 260 / m), sz = (v) => Math.max(8, v * s), bw = sz(n), bh = sz(m), x0 = W / 2 - bw / 2, rect = (key, h, w, o) => g.box(key, x0 + sz(w) / 2, top + sz(h) / 2, sz(w), sz(h), { t: "", r: 4, ...o });
    rect("all", m, n, { c: "g0", fill: "pane", layer: 0 });
    if (st.mark) rect("share", st.h, st.w, { c: "g2", fill: "tint", layer: 1 });
    if (st.op) rect("op", st.op[0], st.op[1], { c: "g1", fill: "none", layer: 2 });
    g.text("floor", 0, top + bh + 12, "");
  },
};
