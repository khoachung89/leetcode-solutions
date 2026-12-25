const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 589, N-ary Tree Preorder Traversal. A stack replaces recursion, and children are pushed in reverse so the first one comes out first. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a depth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, null, 3, 2, 4, null, 5, 6]] },
    deep: { name: ["Cây sâu hơn", "A deeper tree"], input: [[1, null, 2, 3, null, 4, 5, null, 6]] },
    empty: { name: ["Cây rỗng", "An empty tree"], input: [[]] },
  },
  random() {
    // Level order; null closes each group of children.
    const total = 2 + Math.floor(Math.random() * 7), out = [1], q = [1];
    let next = 2;
    while (q.length && next <= total) { q.shift(); out.push(null); const m = q.length ? Math.floor(Math.random() * 4) : 1 + Math.floor(Math.random() * 3); for (let k = 0; k < m && next <= total; k++) { out.push(next); q.push(next++); } }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "if root is None: return []",
    "result, stack = [], [root]",
    "while stack:",
    "    node = stack.pop()",
    "    result.append(node.val)",
    "    stack.extend(reversed(node.children))",
    "return result",
  ],

  record([list]) {
    const T = [], steps = [], out = [];
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 0, kids: [] });
      for (let k = 2, q = 0; k < list.length; k++) { if (list[k] === null) { q++; continue; } T[q].kids.push(T.length); T.push({ v: list[k], p: q, d: T[q].d + 1, kids: [] }); }
    }
    // Leaves take one column each; a parent stands over the middle of its children.
    let col = 0;
    const place = (k) => { T[k].kids.forEach(place); const K = T[k].kids; T[k].x = K.length ? (T[K[0]].x + T[K[K.length - 1]].x) / 2 : col++; };
    if (T.length) place(0);
    const deep = (k) => [k, ...T[k].kids.flatMap(deep)], plain = T.length ? deep(0) : [], names = (a) => a.map((k) => T[k].v).join(", ");
    let stack = T.length ? [0] : [], most = 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: [...stack], out: [...out], ...extra });

    push(0, ["Cha trước, rồi tới từng con", "Parent first, then each child"], ["Ghi giá trị của nút, rồi đi vào <b>từng cây con từ trái sang phải</b>. Mỗi nút có thể có nhiều con.", "Write the node's value, then enter <b>each subtree from left to right</b>. A node may have many children."]);
    push(0, ["Kết quả mong muốn", "What we want"], T.length ? [`<b>${names(plain)}</b>`, `<b>${names(plain)}</b>`] : ["Cây rỗng cho <b>danh sách rỗng</b>.", "An empty tree gives <b>an empty list</b>."], { out: plain, order: true });
    push(1, ["Đệ quy rất ngắn, nhưng…", "Recursion is short, but…"], ["Cây <b>rất sâu</b> sẽ làm tràn ngăn xếp gọi hàm. Ta tự giữ một ngăn xếp.", "A <b>very deep</b> tree overflows the call stack. So keep a stack of our own."]);
    push(1, ["Vào sau thì ra trước", "Last in, first out"], ["Muốn con <b>trái nhất ra trước</b>, phải đẩy nó vào <b>sau cùng</b>. Vậy đẩy các con theo thứ tự <b>ngược</b>.", "For the <b>leftmost child to come out first</b>, it must go in <b>last</b>. So push the children in <b>reverse</b>."]);

    if (!T.length) push(2, ["Không có gốc", "There is no root"], ["Trả về danh sách rỗng ngay.", "Return the empty list at once."], { lines: [0] });
    else push(2, ["Ngăn xếp có gốc", "The stack holds the root"], ["Mỗi lượt lấy ra nút trên cùng.", "Each round takes the top node."], { show: true, lines: [0, 1] });
    while (stack.length) {
      const k = stack.pop(), kids = T[k].kids;
      out.push(k);
      stack.push(...[...kids].reverse());
      most = Math.max(most, stack.length);
      push(2, [`Lấy ${T[k].v} ra, ghi lại`, `Take ${T[k].v} out, write it down`], kids.length > 1 ? [`Đẩy các con theo thứ tự ngược: ${names([...kids].reverse())}. Vậy <b>${T[kids[0]].v}</b> nằm trên cùng.`, `Push its children in reverse: ${names([...kids].reverse())}. So <b>${T[kids[0]].v}</b> is on top.`] : kids.length ? [`Đẩy con duy nhất: <b>${T[kids[0]].v}</b>.`, `Push its only child: <b>${T[kids[0]].v}</b>.`] : ["Không có con để đẩy.", "No children to push."], { now: k, fresh: kids, show: true, lines: [2, 3, 4, 5] });
    }
    if (out.join() !== plain.join()) throw new Error("recorded run differs from recursion");

    push(3, ["Xong", "Done"], [`Trả về <b>[${names(out)}]</b>.`, `Return <b>[${names(out)}]</b>.`], { order: true, lines: [T.length ? 6 : 0] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút vào và ra ngăn xếp một lần: thời gian <b>O(n)</b>, bộ nhớ nhiều nhất <b>O(n)</b>.", "Each node enters and leaves the stack once: <b>O(n)</b> time, at most <b>O(n)</b> memory."], { order: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Thay đệ quy bằng ngăn xếp thì nhớ <b>đảo thứ tự đẩy</b>. Bài 144 là bản cho cây nhị phân.", "When a stack replaces recursion, remember to <b>reverse the pushing order</b>. 144 is the binary version."], { order: true });
    return { T, cols: col, most, answer: out.map((k) => T[k].v), steps };
  },

  draw(st, g, { T, cols, most }) {
    const { W } = g, n = T.length, side = 76, room = W - side - 14, pitch = Math.min(88, room / Math.max(3, cols)), d = Math.min(44, pitch + 1), lh = 66, top = 34, deep = Math.max(0, ...T.map((t) => t.d)), mid = (W - side) / 2, X = (k) => mid + (T[k].x - (cols - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, sx = Math.min(W - side / 2 - 4, mid + Math.max(3, cols) * pitch / 2 + 70), sh = 36, base = Math.max(top + deep * lh, top + most * (sh + 4)), size = (t, w) => Math.min(19, w * .5, (w - 6) / t.length * 1.7);
    if (!n) g.text("none", W / 2, top + 10, ["cây rỗng", "empty tree"], { size: 18, c: "soft" });
    T.forEach((t, k) => {
      const now = st.now === k, fresh = st.fresh?.includes(k), done = st.out.includes(k), s = String(t.v);
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: fresh ? 4 : 2, c: fresh ? "g3" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: s, size: size(s, d), r: d / 2, layer: 2, c: now ? "g0" : done ? "g2" : st.show && st.stack.includes(k) ? "g3" : "soft", fill: now || done || st.show && st.stack.includes(k) ? "tint" : "pane", on: now });
    });
    if (st.show) {
      g.text("sl", sx, base + 26, ["ngăn xếp", "stack"], { size: 14, c: "g3" });
      g.line("sb", sx - 30, base + 10, sx + 30, base + 10, { c: "g3", w: 3 });
      st.stack.forEach((k, q) => { const s = String(T[k].v); g.box("s" + k, sx, base - 12 - q * (sh + 4), 54, sh, { t: s, size: size(s, 40), c: "g3", fill: "tint", layer: 2, from: [X(k), Y(k)], on: q === st.stack.length - 1 }); });
    }
    // The answer row.
    const y = base + 66, p = Math.min(50, (W - 10) / Math.max(n, 4));
    st.out.forEach((k, q) => { const s = String(T[k].v); g.box("o" + k, W / 2 + (q - (n - 1) / 2) * p, y, p - 5, p - 5, { t: s, size: size(s, p - 5), c: "g2", fill: "tint", layer: 2, from: [X(k), Y(k)], on: st.now === k }); });
    g.text("floor", 0, y + 34, "");
  },
};
