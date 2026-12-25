const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 965, Univalued Binary Tree. Every node is compared with the root, and the first odd one ends the search. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a depth-first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 1, 1, 1, null, 1]] },
    no: { name: ["Có một số khác", "One odd value"], input: [[2, 2, 2, 5, 2]] },
    deep: { name: ["Khác ở tận đáy", "Odd at the bottom"], input: [[7, null, 7, null, 7, null, 8]] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), v = 1 + f(9), bad = f(2), out = [v];
    let row = 1;
    for (let d = 1; d < 4 && row; d++) { let next = 0; for (let i = 0; i < row * 2; i++) { const on = f(10) < 7; out.push(on ? bad && !f(6) ? 1 + f(9) : v : null); next += on; } row = next; }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "target = root.val",
    "stack = [root]",
    "while stack:",
    "    node = stack.pop()",
    "    if node is None: continue",
    "    if node.val != target: return False",
    "    stack += [node.left, node.right]",
    "return True",
  ],

  record([list]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [];
    for (let q = 0, i = 1; i < list.length; q++) for (const side of ["l", "r"]) { if (i < list.length && list[i] !== null) { T[q][side] = T.length; T.push({ v: list[i], p: q, d: T[q].d + 1 }); } i++; }
    let col = 0;
    const walk = (i) => { if (i === undefined) return; walk(T[i].l); T[i].x = col++; walk(T[i].r); };
    walk(0);
    // Reference answer: how many different values are there?
    const vals = list.filter((v) => v !== null), plain = new Set(vals).size === 1, n = T.length, goal = T[0].v, seen = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], stack: [], ...extra });

    push(0, ["Cả cây có cùng một giá trị?", "Does the whole tree share one value?"], ["Trả về true nếu <b>mọi nút</b> đều giống nhau.", "Return true if <b>every node</b> is the same."]);
    push(0, plain ? ["Ở đây là có", "Here it does"] : ["Ở đây là không", "Here it does not"], plain ? [`Toàn là ${goal}.`, `All are ${goal}.`] : ["Có nút khác gốc.", "Some node differs from the root."], { show: true });
    push(1, ["Gom mọi giá trị vào tập hợp?", "Collect all values in a set?"], ["Được, nhưng luôn phải đi <b>hết cả cây</b>, dù nút sai nằm ngay trên cao.", "It works, but always walks <b>the whole tree</b>, even if an odd node sits near the top."]);
    push(1, ["So từng nút với gốc", "Compare each node with the root"], ["“Giống nhau hết” cũng là <b>“giống gốc hết”</b>. Gặp nút khác đầu tiên là dừng.", "“All the same” means <b>“all like the root”</b>. Stop at the first that differs."]);

    push(2, [`Cần giống gốc: ${goal}`, `The value to match: ${goal}`], ["Bỏ gốc vào ngăn xếp.", "Put the root on the stack."], { stack: [0], lines: [0, 1] });
    const stack = [0];
    let answer = true;
    while (stack.length) {
      const i = stack.pop(), { v, l, r } = T[i];
      seen.push(i);
      if (v !== goal) { answer = false; push(2, [`${v} khác ${goal}`, `${v} is not ${goal}`], ["<b>Dừng ngay.</b>", "<b>Stop right here.</b>"], { now: i, bad: true, stack: [...stack], lines: [2, 3, 5] }); break; }
      const kids = [l, r].filter((k) => k !== undefined);
      stack.push(...kids);
      push(2, [`${v} giống gốc`, `${v} matches`], kids.length ? [`Thêm ${kids.length} nút con vào ngăn xếp.`, `Put its ${kids.length === 1 ? "child" : "two children"} on the stack.`] : ["Nút này là lá.", "This one is a leaf."], { now: i, stack: [...stack], lines: [2, 3, 5, 6] });
    }
    if (answer !== plain) throw new Error("recorded run differs from counting values");

    push(3, ["Xong", "Done"], answer ? [`Cả ${n} nút đều giống. Trả về <b>true</b>.`, `All ${n} match. Return <b>true</b>.`] : [`Đã xem ${seen.length} trên ${n} nút. Trả về <b>false</b>.`, `We looked at ${seen.length} of ${n} nodes. Return <b>false</b>.`], { show: true, lines: [answer ? 7 : 5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút nhiều nhất một lần: thời gian <b>O(n)</b>, bộ nhớ <b>O(chiều cao)</b>.", "Each node at most once: <b>O(n)</b> time, <b>O(height)</b> memory."], { show: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Kiểm tra “tất cả bằng nhau” thì so với <b>một phần tử làm mẫu</b>, và <b>dừng sớm</b> khi thấy sai.", "To test “all equal”, compare with <b>one sample</b> and <b>stop early</b> on a mismatch."], { show: true });
    return { T, goal, answer, steps };
  },

  draw(st, g, { T, goal }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(66, (W - 12) / Math.max(n, 4)), d = Math.min(46, pitch * 1.35), lh = 66, top = 30, X = (i) => W / 2 + (T[i].x - (n - 1) / 2) * pitch, Y = (i) => top + T[i].d * lh, low = top + deep * lh + d / 2 + 22;
    T.forEach((t, i) => { const now = st.now === i, seen = st.seen.includes(i) || st.show, odd = t.v !== goal, wait = st.stack.includes(i), s = String(t.v), red = odd && (now || st.show); if (t.p >= 0) g.line("e" + i, X(t.p), Y(t.p), X(i), Y(i), { layer: 0, w: 2, c: "line" }); g.box("n" + i, X(i), Y(i), d, d, { t: s, size: Math.min(20, (d - 6) / s.length * 1.7), r: d / 2, c: red ? "red" : seen ? "g2" : wait ? "g1" : "g0", fill: seen || now ? "tint" : "pane", on: now || red }); });
    if (st.part === 2) g.text("st", W / 2, low, [`ngăn xếp: ${st.stack.length} nút chờ (màu cam)`, `stack: ${st.stack.length} waiting (orange)`], { size: 15, c: "g1" });
    g.text("floor", 0, low + 14, "");
  },
};
