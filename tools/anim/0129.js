const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 129, Sum Root to Leaf Numbers. Walking down the tree, the number built so far is carried along and each node appends its digit with number * 10 + digit; at a leaf the number is complete and joins the total. The stack of waiting nodes is drawn too. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 0, 5, 1]] },
    single: { name: ["Nút chỉ có một con", "Nodes with one child"], input: [[5, 3, 7, null, 8, 2, null, null, 6]] },
    zero: { name: ["Gốc là số 0", "A zero at the root"], input: [[0, 1, 2, null, null, 0, 5]] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 4 && count < 8 && Math.random() < [1, .95, .65, .4][d] ? (count++, [Math.floor(Math.random() * 10), grow(d + 1), grow(d + 1)]) : null;
    const out = [], q = [grow(0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "total = 0",
    ["stack = [(root, 0)] if root else []  # nút, số phía trên", "stack = [(root, 0)] if root else []  # node, number above"],
    "while stack:",
    "    node, above = stack.pop()",
    "    cur = above * 10 + node.val",
    "    if not node.left and not node.right:",
    "        total += cur",
    "        continue",
    "    if node.left: stack.append((node.left, cur))",
    "    if node.right: stack.append((node.right, cur))",
    "return total",
  ],

  record([list]) {
    const T = [], steps = [];
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 0 });
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) {
        if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); }
        k++;
      }
    }
    let column = 0;
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = column++; walk(T[k].r); };
    walk(T.length ? 0 : undefined);
    const n = T.length, leaf = (k) => T[k].l === undefined && T[k].r === undefined, path = (k) => { const out = []; for (; k >= 0; k = T[k].p) out.unshift(k); return out; };
    const leaves = T.map((_, k) => k).filter(leaf).sort((a, b) => T[a].x - T[b].x), text = (k) => Number(path(k).map((x) => T[x].v).join("")), plain = leaves.reduce((a, k) => a + text(k), 0), digits = leaves.reduce((a, k) => a + T[k].d + 1, 0);
    const cur = {}, done = [];
    let stack = n ? [[0, 0]] : [], total = 0;
    const push = (part, title, words, extra = {}) => steps.push({ part, title, text: words, cur: { ...cur }, done: [...done], ...extra });
    const chip = () => [{ c: "g2", t: done.length ? [`tổng ${done.length > 1 ? done.map((k) => cur[k]).join(" + ") + " " : ""}= <strong>${total}</strong>`, `total ${done.length > 1 ? done.map((k) => cur[k]).join(" + ") + " " : ""}= <strong>${total}</strong>`] : ["tổng = <strong>0</strong>", "total = <strong>0</strong>"] }];

    push(0, ["Mỗi đường đi là một con số", "Every path spells a number"], n ? [`Đọc các chữ số từ <b>gốc</b> xuống một <b>lá</b>: đường đang tô cho số <b>${text(leaves[0])}</b>.`, `Read the digits from the <b>root</b> down to a <b>leaf</b>: the marked path spells <b>${text(leaves[0])}</b>.`] : ["Cây rỗng: không có đường nào.", "The tree is empty: there are no paths."], n ? { path: path(leaves[0]) } : {});
    push(0, ["Cộng tất cả lại", "Add them all up"], n ? [`${leaves.length > 1 ? `${leaves.map(text).join(" + ")} = ` : "Chỉ có một lá, tổng là "}<b>${plain}</b>.`, `${leaves.length > 1 ? `${leaves.map(text).join(" + ")} = ` : "There is only one leaf, so the total is "}<b>${plain}</b>.`] : ["Tổng là <b>0</b>.", "The total is <b>0</b>."], { all: true });
    push(1, ["Đọc lại từ gốc cho từng lá?", "Read from the root again for each leaf?"], n ? [leaves.length > 1 ? `Mỗi lá đọc lại cả đường thì ${n} nút mà phải đọc <b>${digits}</b> chữ số. Phần đầu chung bị đọc đi đọc lại.` : `Ở đây chỉ một lá nên đọc ${digits} chữ số. Có nhiều lá thì phần đầu chung bị <b>đọc đi đọc lại</b>.`, leaves.length > 1 ? `Reading the whole path for each leaf takes <b>${digits}</b> digits for ${n} nodes. The shared beginnings are read again and again.` : `With one leaf we read ${digits} digit${digits > 1 ? "s" : ""}. With many leaves the shared beginnings are <b>read again and again</b>.`] : ["Đọc lại cả đường cho từng lá thì phần đầu chung bị <b>đọc đi đọc lại</b>.", "Reading the whole path for each leaf repeats the <b>shared beginnings</b>."], { times: true });
    const one = T.findIndex((t) => (t.l === undefined) !== (t.r === undefined));
    push(1, ["Dừng khi thiếu một con?", "Stop when a child is missing?"], one >= 0 ? [`Nút <b>${T[one].v}</b> thiếu một con nhưng <b>chưa phải lá</b>. Số ${text(one)} chưa xong, không được cộng.`, `Node <b>${T[one].v}</b> lacks one child but is <b>not a leaf</b>. The number ${text(one)} is unfinished, so do not add it.`] : ["Số chỉ xong ở <b>lá</b>, tức là nút <b>không có con nào</b>. Thiếu một con thì vẫn phải đi tiếp.", "A number ends only at a <b>leaf</b>, a node with <b>no children at all</b>. With one child missing we still go on."], one >= 0 ? { path: path(one), wrong: true } : {});

    const ex = n > 1 ? leaves[0] : undefined, up = ex !== undefined ? T[ex].p : 0;
    push(2, ["Xuống một nút, thêm một chữ số", "One node down, one more digit"], ex !== undefined ? [`Nhân 10 để dời các chữ số sang trái, rồi cộng chữ số mới: ${text(up)} × 10 + ${T[ex].v} = <b>${text(ex)}</b>. Chỉ cần <b>mang số đó theo</b>.`, `Multiply by 10 to shift the digits left, then add the new one: ${text(up)} × 10 + ${T[ex].v} = <b>${text(ex)}</b>. So just <b>carry the number along</b>.`] : ["Nhân 10 để dời các chữ số sang trái, rồi cộng chữ số mới. Chỉ cần <b>mang số đó theo</b>.", "Multiply by 10 to shift the digits left, then add the new one. So just <b>carry the number along</b>."], { path: ex !== undefined ? path(ex) : [], cur: ex !== undefined ? Object.fromEntries(path(ex).map((k) => [k, text(k)])) : {}, lines: [4] });
    push(2, n ? ["Bắt đầu với gốc và số 0", "Start with the root and 0"] : ["Không có gốc", "No root"], n ? ["Ngăn xếp giữ các nút chờ, mỗi nút đi kèm <b>số đã ghép phía trên nó</b>. Ở trên gốc chưa có gì: 0.", "The stack holds waiting nodes, each with <b>the number built above it</b>. Above the root there is nothing: 0."] : ["Ngăn xếp rỗng nên vòng lặp <b>không chạy</b>.", "The stack is empty, so the loop <b>never runs</b>."], { stack: [...stack], calc: chip(), lines: n ? [0, 1] : [0, 1, 2] });
    while (stack.length) {
      const [k, above] = stack.pop(), c = above * 10 + T[k].v;
      cur[k] = c;
      const math = `${above} × 10 + ${T[k].v} = <b>${c}</b>`, kids = [T[k].l, T[k].r].filter((x) => x !== undefined);
      if (leaf(k)) {
        const was = total;
        total += c;
        done.push(k);
        push(2, [`Lá ${T[k].v}: xong số ${c}`, `Leaf ${T[k].v}: ${c} is complete`], [`${math}. Là lá nên cộng vào tổng: ${was} + ${c} = <b>${total}</b>.`, `${math}. It is a leaf, so add it: ${was} + ${c} = <b>${total}</b>.`], { now: k, path: path(k), stack: [...stack], calc: chip(), lines: [2, 3, 4, 5, 6, 7] });
      } else {
        for (const x of kids) stack.push([x, c]);
        push(2, [`Nút ${T[k].v}: số đang là ${c}`, `Node ${T[k].v}: the number is ${c}`], [`${math}. ${kids.length > 1 ? "Hai con đều" : "Đứa con duy nhất"} nhận số <b>${c}</b>, vào ngăn xếp chờ.`, `${math}. ${kids.length > 1 ? "Both children get" : "Its only child gets"} <b>${c}</b> and wait${kids.length > 1 ? "" : "s"} on the stack.`], { now: k, path: path(k), stack: [...stack], calc: chip(), lines: [2, 3, 4, 5, ...(T[k].l !== undefined ? [8] : []), ...(T[k].r !== undefined ? [9] : [])] });
      }
    }
    if (total !== plain) throw new Error("total differs from reading every path as text");
    push(3, ["Xong", "Done"], n ? [`Ngăn xếp đã rỗng. Tổng là <b>${total}</b>.`, `The stack is empty. The total is <b>${total}</b>.`] : ["Trả về <b>0</b>.", "Return <b>0</b>."], { calc: chip(), lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút xét đúng một lần: thời gian <b>O(n)</b>. Ngăn xếp nhiều nhất cỡ chiều cao cây: bộ nhớ <b>O(h)</b>.", "Each node is seen exactly once: <b>O(n)</b> time. The stack grows with the height of the tree: <b>O(h)</b> memory."], {});
    push(3, ["Điều nên nhớ", "What to remember"], ["Thông tin về đường đi thì <b>mang theo xuống</b> cùng nút. Tới lá là có sẵn kết quả, khỏi quay lại đọc.", "Facts about the path <b>travel down</b> with the node. At a leaf the result is ready, with nothing to read again."], {});
    return { T, answer: total, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(0, ...T.map((t) => t.d)), top = 28, lh = 82;
    if (!n) return g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    const pitch = Math.min(96, (W - 12) / Math.max(4, n)), d = Math.min(46, pitch), X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, leaf = (k) => T[k].l === undefined && T[k].r === undefined;
    const waits = (st.stack || []).map((x) => x[0]), count = (k) => leaf(k) ? 1 : [T[k].l, T[k].r].reduce((a, c) => a + (c === undefined ? 0 : count(c)), 0);
    const pill = (key, k, words, c, bold) => { const size = 14, w = Math.max(24, String(words).length * 8.4 + 12); g.box(key, Math.max(w / 2 + 1, Math.min(W - w / 2 - 1, X(k))), Y(k) + d / 2 + 14, w, 21, { layer: 2, t: String(words), size, c, ink: c, bold, r: 10, edge: bold ? 2 : 1 }); };
    T.forEach((t, k) => {
      const on = st.path?.includes(k), tone = st.wrong ? "red" : st.now !== undefined && leaf(st.now) ? "g2" : "g0", c = st.now === k && !leaf(k) ? "red" : on ? tone : waits.includes(k) ? "g1" : (st.all && leaf(k)) || st.done.includes(k) ? "g2" : "soft";
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), on ? { c: tone, w: 4 } : { c: "soft", w: 1.3 });
      g.box("n" + k, X(k), Y(k), d, d, { layer: 1, r: d / 2, t: String(t.v), size: 20, c, fill: c === "soft" ? "pane" : "tint", on: on || st.now === k, dash: waits.includes(k) });
      if (st.all && leaf(k)) { let s = "", x = k; for (; x >= 0; x = T[x].p) s = T[x].v + s; pill("c" + k, k, Number(s), "g2", true); }
      else if (st.times) pill("c" + k, k, "×" + count(k), "red", count(k) > 1);
      else if (st.cur[k] !== undefined) pill("c" + k, k, st.cur[k], leaf(k) ? "g2" : "g0", leaf(k));
    });
    const y = top + deep * lh + d / 2 + 50;
    if (st.times) g.text("cap", W / 2, y, ["× số lần nút bị đọc", "× how often a node is read"], { size: 14, c: "red" });
    if (st.stack) {
      g.text("cap", W / 2, y, ["ngăn xếp: (nút, số phía trên), lấy từ bên phải", "stack: (node, number above), taken from the right"], { size: 14, c: "g1" });
      const m = st.stack.length, w = Math.min(96, (W - 8) / Math.max(m, 1));
      if (!m) g.text("empty", W / 2, y + 32, ["rỗng", "empty"], { size: 15 });
      st.stack.forEach(([k, a], i) => { const s = `(${T[k].v}, ${a})`; g.box("s" + k, W / 2 + (i - (m - 1) / 2) * w, y + 32, w - 6, 32, { t: s, size: Math.min(17, Math.max(13, (w - 12) / s.length * 1.9)), c: "g1", fill: i === m - 1 ? "tint" : "pane", from: [X(k), Y(k)] }); });
    }
    g.text("floor", 0, y + 42, "");
  },
};
