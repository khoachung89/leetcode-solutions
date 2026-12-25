const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 590, N-ary Tree Postorder Traversal. A stack writes parent, then children from right to left, and reversing that list gives the answer. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a depth first search visualizer.",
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
    "    stack.extend(node.children)",
    "return result[::-1]",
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
    const deep = (k) => [...T[k].kids.flatMap(deep), k], plain = T.length ? deep(0) : [], names = (a) => a.map((k) => T[k].v).join(", ");
    let stack = T.length ? [0] : [], most = 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: [...stack], out: [...out], ...extra });

    push(0, ["Các con trước, cha sau cùng", "Children first, parent last"], ["Đi hết <b>từng cây con từ trái sang phải</b>, rồi mới ghi giá trị của nút.", "Finish <b>each subtree from left to right</b>, and only then write the node's value."]);
    push(0, ["Kết quả mong muốn", "What we want"], T.length ? [`<b>${names(plain)}</b>. Gốc nằm cuối.`, `<b>${names(plain)}</b>. The root comes last.`] : ["Cây rỗng cho <b>danh sách rỗng</b>.", "An empty tree gives <b>an empty list</b>."], { out: plain, turned: true });
    push(1, ["Lấy nút ra khỏi ngăn xếp là ghi luôn?", "Write each node as it leaves the stack?"], ["Lúc đó các con <b>chưa xong</b>. Phải quay lại nút cha lần nữa, khá rắc rối.", "Its children are <b>not done</b> yet. We would have to come back to the parent, which is messy."]);
    push(1, ["Đọc ngược đáp án xem", "Read the answer backwards"], [`${T.length ? `Đọc ngược: ${names([...plain].reverse())}. ` : ""}Đó là <b>cha trước, rồi con từ phải sang trái</b>: ngăn xếp làm việc này rất dễ.`, `${T.length ? `Backwards: ${names([...plain].reverse())}. ` : ""}That is <b>parent first, then children right to left</b>, which a stack does easily.`]);

    if (!T.length) push(2, ["Không có gốc", "There is no root"], ["Trả về danh sách rỗng ngay.", "Return the empty list at once."], { lines: [0] });
    else push(2, ["Ngăn xếp có gốc", "The stack holds the root"], ["Mỗi lượt lấy ra nút trên cùng.", "Each round takes the top node."], { show: true, lines: [0, 1] });
    while (stack.length) {
      const k = stack.pop(), kids = T[k].kids;
      out.push(k);
      stack.push(...kids);
      most = Math.max(most, stack.length);
      push(2, [`Lấy ${T[k].v} ra, ghi lại`, `Take ${T[k].v} out, write it down`], kids.length > 1 ? [`Đẩy các con theo thứ tự thường: ${names(kids)}. Con <b>phải nhất</b>, ${T[kids[kids.length - 1]].v}, nằm trên cùng.`, `Push its children in normal order: ${names(kids)}. The <b>rightmost</b>, ${T[kids[kids.length - 1]].v}, is on top.`] : kids.length ? [`Đẩy con duy nhất: <b>${T[kids[0]].v}</b>.`, `Push its only child: <b>${T[kids[0]].v}</b>.`] : ["Không có con để đẩy.", "No children to push."], { now: k, fresh: kids, show: true, lines: [2, 3, 4, 5] });
    }
    const answer = [...out].reverse();
    if (T.length) push(2, ["Đảo ngược danh sách", "Reverse the list"], [`${names(out)} thành <b>${names(answer)}</b>.`, `${names(out)} becomes <b>${names(answer)}</b>.`], { out: answer, turned: true, lines: [6] });
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from recursion");

    const end = { out: answer, turned: true };
    push(3, ["Xong", "Done"], [`Trả về <b>[${names(answer)}]</b>.`, `Return <b>[${names(answer)}]</b>.`], { ...end, lines: [T.length ? 6 : 0] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút vào và ra ngăn xếp một lần, cộng một lần đảo: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "Each node enters and leaves the stack once, plus one reversal: <b>O(n)</b> time, <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Duyệt sau = <b>đảo ngược</b> của “cha, rồi con từ phải sang trái”. Bài 145 dùng cùng mẹo cho cây nhị phân.", "Postorder is the <b>reverse</b> of “parent, then children right to left”. 145 uses the same trick on binary trees."], end);
    return { T, cols: col, most, answer: answer.map((k) => T[k].v), steps };
  },

  draw(st, g, { T, cols, most }) {
    const { W } = g, n = T.length, side = 76, room = W - side - 14, pitch = Math.min(88, room / Math.max(3, cols)), d = Math.min(44, pitch + 1), lh = 66, top = 34, deep = Math.max(0, ...T.map((t) => t.d)), mid = (W - side) / 2, X = (k) => mid + (T[k].x - (cols - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, sx = Math.min(W - side / 2 - 4, mid + Math.max(3, cols) * pitch / 2 + 70), sh = 36, base = Math.max(top + deep * lh, top + most * (sh + 4)), size = (t, w) => Math.min(19, w * .5, (w - 6) / t.length * 1.7), tone = st.turned ? "g2" : "g1";
    if (!n) g.text("none", W / 2, top + 10, ["cây rỗng", "empty tree"], { size: 18, c: "soft" });
    T.forEach((t, k) => {
      const now = st.now === k, fresh = st.fresh?.includes(k), done = st.out.includes(k), s = String(t.v);
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: fresh ? 4 : 2, c: fresh ? "g3" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: s, size: size(s, d), r: d / 2, layer: 2, c: now ? "g0" : done ? tone : st.show && st.stack.includes(k) ? "g3" : "soft", fill: now || done || st.show && st.stack.includes(k) ? "tint" : "pane", on: now });
    });
    if (st.show) {
      g.text("sl", sx, base + 26, ["ngăn xếp", "stack"], { size: 14, c: "g3" });
      g.line("sb", sx - 30, base + 10, sx + 30, base + 10, { c: "g3", w: 3 });
      st.stack.forEach((k, q) => { const s = String(T[k].v); g.box("s" + k, sx, base - 12 - q * (sh + 4), 54, sh, { t: s, size: size(s, 40), c: "g3", fill: "tint", layer: 2, from: [X(k), Y(k)], on: q === st.stack.length - 1 }); });
    }
    // The list as written, orange until it is turned round.
    const y = base + 66, p = Math.min(50, (W - 10) / Math.max(n, 4));
    st.out.forEach((k, q) => { const s = String(T[k].v); g.box("o" + k, W / 2 + (q - (n - 1) / 2) * p, y, p - 5, p - 5, { t: s, size: size(s, p - 5), c: tone, fill: "tint", layer: 2, from: [X(k), Y(k)], on: st.now === k }); });
    g.text("floor", 0, y + 34, "");
  },
};
