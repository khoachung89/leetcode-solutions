const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1379, Find a Corresponding Node of a Binary Tree in a Clone of That Tree. Walk both trees in lockstep until the original side is the target itself. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a two tree traversal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 3, null, null, 6, 19], 3] },
    twin: { name: ["Giá trị bị lặp", "Repeated values"], input: [[2, 3, 1, 1], 1] },
    deep: { name: ["Nằm dưới sâu", "Deep down"], input: [[1, 2, 3, 4, 5, 6, 7], 6] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), a = [1 + f(9)], n = 4 + f(4); while (a.length < n) a.push(1 + f(9)); if (n > 5 && f(2)) a[3 + f(2)] = null; return [a, a.filter((v) => v !== null)[f(n - 1)]]; },
  code: [
    "stack = [(original, cloned)]",
    "while stack:",
    "    a, b = stack.pop()",
    "    if a is None: continue",
    "    if a is target: return b",
    "    stack.append((a.right, b.right))",
    "    stack.append((a.left, b.left))",
  ],

  record([list, val]) {
    const make = () => { const T = [{ v: list[0], p: -1, d: 0 }]; for (let q = 0, i = 1; i < list.length; q++) for (const side of ["l", "r"]) { if (i < list.length && list[i] !== null) { T[q][side] = T.length; T.push({ v: list[i], p: q, d: T[q].d + 1, side }); } i++; } return T; };
    const T = make(), C = make(), n = T.length, target = T.findIndex((t) => t.v === val), steps = [], seen = [];
    let col = 0;
    const walk = (i) => { if (i === undefined) return; walk(T[i].l); T[i].x = col++; walk(T[i].r); };
    walk(0);
    // Reference answer: write down the path to the target and follow it in the clone.
    const path = [];
    for (let k = target; T[k].p >= 0; k = T[k].p) path.unshift(T[k].side);
    let plain = 0;
    for (const s of path) plain = C[plain][s];
    const same = T.filter((t) => t.v === val).length, push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], ...extra });

    push(0, ["Tìm nút tương ứng trong bản sao", "Find the matching node in the copy"], [`Cây bên phải là <b>bản sao y hệt</b>. target là một nút của cây gốc (viền cam). Trả về nút <b>cùng chỗ</b> ở bản sao.`, `The right tree is <b>an exact copy</b>. The target is a node of the original (orange). Return the node <b>at the same place</b> in the copy.`]);
    push(0, ["Kết quả mong muốn", "What we want"], ["Đúng nút đó của bản sao, không phải nút gốc.", "That very node of the copy, not the original one."], { hit: plain });
    push(1, [`Tìm số ${val} trong bản sao?`, `Search the copy for ${val}?`], same > 1 ? [`Ở đây có <b>${same} nút mang số ${val}</b>. So giá trị có thể trả về nhầm nút.`, `There are <b>${same} nodes with ${val}</b>. Comparing values may return the wrong one.`] : ["Được khi các giá trị khác nhau. Nếu giá trị <b>bị lặp</b> thì có thể nhầm nút.", "Fine while values are distinct. With <b>repeats</b> it may pick the wrong node."], { twins: true });
    push(1, ["Đi hai cây cùng lúc", "Walk both trees at once"], ["Hai cây cùng hình dạng: bên này rẽ trái thì bên kia cũng rẽ trái. So bằng <b>chính nút đó</b> (is), không so giá trị.", "The shapes agree: when one side goes left, so does the other. Compare <b>the node itself</b> (is), not its value."]);

    const stack = [[0, 0]];
    let answer;
    while (stack.length) { const [a, b] = stack.pop(); if (a === undefined) continue; seen.push(a); if (a === target) { answer = b; push(2, [`Nút ${T[a].v}: chính là target`, `Node ${T[a].v}: this is the target`], ["Nút đang đứng ở bản sao là đáp án.", "The node we stand on in the copy is the answer."], { now: a, hit: b, lines: [1, 2, 3, 4] }); break; } stack.push([T[a].r, C[b].r], [T[a].l, C[b].l]); push(2, [`Nút ${T[a].v}: không phải target`, `Node ${T[a].v}: not the target`], T[a].v === val ? ["Cùng giá trị nhưng là <b>nút khác</b>. Đi tiếp.", "The same value, but <b>another node</b>. Go on."] : ["Cả hai bên cùng đi tiếp, trái trước.", "Both sides move on, left first."], { now: a, lines: [1, 2, 3, 4, 5, 6] }); }
    if (answer !== plain) throw new Error("recorded run differs from following the path");

    push(3, ["Xong", "Done"], [`Trả về <b>nút ${C[answer].v} của bản sao</b>.`, `Return <b>node ${C[answer].v} of the copy</b>.`], { hit: answer, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cặp nút xem nhiều nhất một lần: <b>O(n)</b>. Ngăn xếp nhiều nhất <b>O(h)</b> cặp, h là chiều cao.", "Each pair is seen at most once: <b>O(n)</b>. The stack holds at most <b>O(h)</b> pairs for height h."], { hit: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai cây cùng hình thì <b>đi song song</b>. Bài 100 (Same Tree) và 617 cũng đi như vậy.", "For trees of the same shape, <b>walk in parallel</b>. 100 (Same Tree) and 617 do the same."], { hit: answer });
    return { T, target, val, answer: C[answer].v, steps };
  },

  draw(st, g, { T, target, val }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), half = Math.min(W / 2, 330), pitch = Math.min(60, (half - 14) / Math.max(4, n)), d = Math.min(42, pitch * 1.3), lh = 62, top = 58;
    [["o", W / 2 - half / 2, ["cây gốc", "original"]], ["c", W / 2 + half / 2, ["bản sao", "clone"]]].forEach(([id, cx, name], side) => {
      const X = (k) => cx + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh;
      g.text("h" + id, cx, 14, name, { size: 16, bold: true, c: side ? "g3" : "g0" });
      T.forEach((t, k) => { const goal = side ? st.hit === k : target === k, twin = st.twins && t.v === val, now = st.now === k, s = String(t.v); if (t.p >= 0) g.line("e" + id + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: 2, c: st.seen.includes(k) ? side ? "g3" : "g0" : "line" }); g.box("n" + id + k, X(k), Y(k), d, d, { t: s, size: Math.min(19, d * .48, (d - 5) / s.length * 1.7), r: d / 2, layer: 2, c: side ? goal ? "g2" : twin ? "red" : "g3" : goal ? "g1" : "g0", fill: goal || now || twin ? "tint" : "pane", on: now || (goal && side), dim: st.now !== undefined && !st.seen.includes(k) && !goal && .55 }); });
    });
    g.text("floor", 0, top + deep * lh + d / 2 + 12, "");
  },
};
