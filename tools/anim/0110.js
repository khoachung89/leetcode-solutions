const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 110, Balanced Binary Tree. Heights are worked out from the leaves up, and the first node whose two sides differ by more than one ends the search. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a postorder traversal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 20, null, null, 15, 7]] },
    tilt: { name: ["Không cân bằng", "Not balanced"], input: [[1, 2, 2, 3, 3, null, null, 4, 4]] },
    trick: { name: ["Lệch ở bên trong", "Uneven further down"], input: [[1, 2, 2, 3, null, null, 3, 4, null, null, 4]] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 4 && count < 9 && Math.random() < [1, .92, .65, .4][d] ? (count++, [1 + Math.floor(Math.random() * 20), grow(d + 1), grow(d + 1)]) : null;
    const out = [], q = [grow(0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "height = {None: 0}",
    "stack = [(root, False)]",
    "while stack:",
    "    node, children_done = stack.pop()",
    "    if node is None: continue",
    "    if children_done:",
    "        left, right = height[node.left], height[node.right]",
    "        if abs(left - right) > 1: return False",
    "        height[node] = 1 + max(left, right)",
    "    else:",
    "        stack += [(node, True), (node.left, False), (node.right, False)]",
    "return True",
  ],

  record([list]) {
    const T = [], steps = [], show = (v) => String(v).replace("-", "−");
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 0 });
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) {
        if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); }
        k++;
      }
    }
    const n = T.length, H = [], off = [];
    let column = 0;
    const tall = (k) => { if (k === undefined) return 0; const a = tall(T[k].l); T[k].x = column++; const b = tall(T[k].r); if (Math.abs(a - b) > 1) off.push(k); return H[k] = 1 + Math.max(a, b); };
    tall(n ? 0 : undefined);
    const plain = !off.length, h = {}, push = (part, title, text, extra = {}) => steps.push({ part, title, text, h: { ...h }, ...extra });

    push(0, ["Cây có cân bằng không?", "Is the tree balanced?"], ["Cân bằng nghĩa là tại <b>mọi nút</b>, chiều cao hai bên lệch nhau <b>nhiều nhất 1</b>.", "Balanced means that at <b>every node</b> the heights of the two sides differ by <b>at most 1</b>."]);
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], plain ? [n ? "Không có nút nào bị lệch quá 1." : "Cây rỗng được coi là <b>cân bằng</b>.", n ? "No node is uneven by more than 1." : "An empty tree counts as <b>balanced</b>."] : [`Các nút bị lệch quá 1 được tô đỏ: <b>${off.map((k) => show(T[k].v)).join(", ")}</b>.`, `Nodes uneven by more than 1 are red: <b>${off.map((k) => show(T[k].v)).join(", ")}</b>.`], { off });
    push(1, ["Chỉ xét gốc là đủ?", "Is checking the root enough?"], n && !off.includes(0) && !plain ? ["Gốc ở đây <b>cân bằng</b>, nhưng bên dưới lại lệch. Phải xét <b>mọi nút</b>.", "The root here is <b>even</b>, but further down the tree is not. <b>Every node</b> has to be checked."] : ["Không. Hai bên của gốc có thể cao bằng nhau mà bên trong vẫn lệch. Phải xét <b>mọi nút</b>.", "No. Both sides of the root can be equally tall and still be uneven inside. <b>Every node</b> has to be checked."]);
    push(1, ["Đừng đo lại, hãy đi từ dưới lên", "Do not measure again: go bottom-up"], ["Đo chiều cao riêng cho từng nút thì đếm đi đếm lại, tới <b>O(n²)</b>. Biết chiều cao <b>hai con</b> là biết ngay của cha.", "Measuring each node separately counts the same nodes again and again, up to <b>O(n²)</b>. Knowing <b>both children</b> gives the parent at once."]);
    push(2, ["Chỗ trống cao 0", "A missing child has height 0"], n ? ["Mỗi nút chờ <b>hai con xong trước</b>. Vì thế các lá được tính đầu tiên.", "Every node waits until <b>both children are done</b>. So the leaves come first."] : ["Không có nút nào để xét.", "There is no node to check."], { lines: [0, 1] });

    let answer = true, badAt;
    const stack = n ? [[0, false]] : [];
    while (stack.length) {
      const [k, done] = stack.pop();
      if (k === undefined) continue;
      if (!done) { stack.push([k, true], [T[k].l, false], [T[k].r, false]); continue; }
      const a = h[T[k].l] ?? 0, b = h[T[k].r] ?? 0, gap = Math.abs(a - b), leaf = T[k].l === undefined && T[k].r === undefined;
      const calc = [{ c: "g0", t: [`trái <strong>${a}</strong>`, `left <strong>${a}</strong>`] }, { c: "g1", t: [`phải <strong>${b}</strong>`, `right <strong>${b}</strong>`] }, { c: gap > 1 ? "red" : "g2", t: [`lệch <strong>${gap}</strong>`, `gap <strong>${gap}</strong>`] }];
      if (gap > 1) {
        answer = false;
        badAt = k;
        push(2, [`Nút ${show(T[k].v)}: lệch ${gap}`, `Node ${show(T[k].v)}: a gap of ${gap}`], ["Quá 1 rồi. Một nút lệch là cả cây không cân bằng: <b>dừng ngay</b>.", "That is more than 1. One uneven node settles it: <b>stop at once</b>."], { at: k, bad: true, calc, lines: [5, 6, 7] });
        break;
      }
      h[k] = 1 + Math.max(a, b);
      push(2, leaf ? [`Lá ${show(T[k].v)}: cao 1`, `Leaf ${show(T[k].v)}: height 1`] : [`Nút ${show(T[k].v)}: cao ${h[k]}`, `Node ${show(T[k].v)}: height ${h[k]}`], leaf ? ["Hai bên đều trống nên lệch 0. Chiều cao là <b>1</b>.", "Both sides are empty, so the gap is 0. The height is <b>1</b>."] : [`Hai bên cao ${a} và ${b}: ổn. Chiều cao = 1 + bên cao hơn = <b>${h[k]}</b>.`, `The sides are ${a} and ${b} tall: fine. Height = 1 + the taller side = <b>${h[k]}</b>.`], { at: k, calc, lines: [5, 6, 8] });
    }
    if (answer !== plain) throw new Error("recorded run differs from the recursion");

    const end = badAt === undefined ? {} : { off: [badAt] };
    push(3, ["Xong", "Done"], answer ? ["Mọi nút đều ổn. Trả về <b>true</b>.", "Every node is fine. Return <b>true</b>."] : [`Nút ${show(T[badAt].v)} bị lệch. Trả về <b>false</b>.`, `Node ${show(T[badAt].v)} is uneven. Return <b>false</b>.`], { ...end, lines: [answer ? 11 : 7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút được tính một lần: thời gian <b>O(n)</b>. Lưu chiều cao của từng nút: bộ nhớ <b>O(n)</b>.", "Each node is worked out once: <b>O(n)</b> time. One height is stored per node: <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Câu trả lời của cha cần câu trả lời của con? Hãy <b>duyệt sau</b> (postorder): con trước, cha sau.", "Does a parent's answer need its children's answers? Use <b>postorder</b>: children first, parent after."], end);
    return { T, answer, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(0, ...T.map((t) => t.d)), pitch = Math.min(78, (W - 30) / Math.max(4, n)), d = Math.min(44, pitch + 4), lh = 74, top = 52, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (v) => String(v).replace("-", "−");
    if (!n) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    T.forEach((t, k) => {
      const done = st.h[k] !== undefined, now = st.at === k, bad = st.off?.includes(k) || now && st.bad, kid = st.at !== undefined && t.p === st.at, left = kid && T[st.at].l === k, col = bad ? "red" : kid ? left ? "g0" : "g1" : done ? "g2" : "soft";
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: kid ? 4 : 2, c: kid ? col : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(t.v), size: Math.min(20, d * .46, (d - 6) / show(t.v).length * 1.7), r: d / 2, layer: 2, c: col, fill: col === "soft" ? "pane" : "tint", on: now || bad, pop: now });
      if (done) g.text("h" + k, X(k), Y(k) - d / 2 - (now ? 16 : 11), `h${st.h[k]}`, { size: 15, c: kid ? col : "g2", bold: true });
    });
    if (n && Object.keys(st.h).length) g.text("cap", W / 2, top + deep * lh + d / 2 + 20, ["h: chiều cao tính được", "h: the height worked out"], { size: 14 });
    g.text("floor", 0, top + deep * lh + d / 2 + 30, "");
  },
};
