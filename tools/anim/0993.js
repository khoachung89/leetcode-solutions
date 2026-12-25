const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 993, Cousins in Binary Tree. Go level by level and note the parent of each target; cousins share a level but not a parent. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a breadth-first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, null, 4, null, 5], 5, 4] },
    twins: { name: ["Anh em ruột", "Siblings"], input: [[1, 2, 3, 4, 5, 6, 7], 4, 5] },
    levels: { name: ["Khác tầng", "Different levels"], input: [[1, 2, 3, 4], 4, 3] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), out = [1];
    let row = 1, next = 2;
    for (let d = 1; d < 4 && row; d++) { let k = 0; for (let i = 0; i < row * 2 && next < 12; i++) { const on = d === 1 || f(10) < 6; out.push(on ? next++ : null); k += on; } row = k; }
    while (out[out.length - 1] === null) out.pop();
    const x = 2 + f(next - 2); let y = 2 + f(next - 2);
    while (y === x) y = 2 + f(next - 2);
    return [out, x, y];
  },
  code: [
    "level = [(root, None)]",
    "while level:",
    "    parents, next_level = {}, []",
    "    for node, parent in level:",
    "        if node.val in (x, y):",
    "            parents[node.val] = parent",
    "        next_level += children of node",
    "    if len(parents) == 2:",
    "        return parents[x] is not parents[y]",
    "    if parents: return False",
    "    level = next_level",
  ],

  record([list, x, y]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [];
    for (let q = 0, i = 1; i < list.length; q++) for (const side of ["l", "r"]) { if (i < list.length && list[i] !== null) { T[q][side] = T.length; T.push({ v: list[i], p: q, d: T[q].d + 1 }); } i++; }
    let col = 0;
    const walk = (i) => { if (i === undefined) return; walk(T[i].l); T[i].x = col++; walk(T[i].r); };
    walk(0);
    // Reference answer: look up depth and parent directly.
    const a = T.findIndex((t) => t.v === x), b = T.findIndex((t) => t.v === y), plain = T[a].d === T[b].d && T[a].p !== T[b].p;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, [`${x} và ${y} có phải anh em họ?`, `Are ${x} and ${y} cousins?`], ["Anh em họ thì <b>cùng tầng</b> nhưng <b>khác cha</b>.", "Cousins are on <b>the same level</b> but have <b>different parents</b>."]);
    push(0, plain ? ["Ở đây là đúng", "Here they are"] : ["Ở đây là không", "Here they are not"], T[a].d !== T[b].d ? ["Hai nút khác tầng.", "They are on different levels."] : plain ? ["Cùng tầng, khác cha.", "Same level, different parents."] : ["Cùng tầng nhưng cùng cha: là anh em ruột.", "Same level but the same parent: they are siblings."], { par: true });
    push(1, ["Tìm từng nút riêng?", "Search for each node apart?"], ["Phải đi <b>hai lần</b>, mỗi lần ghi độ sâu và cha.", "That takes <b>two walks</b>, noting depth and parent each time."]);
    push(1, ["Đi theo tầng thì khỏi đếm độ sâu", "Level by level, depth is free"], ["Trong mỗi tầng, xem có mấy nút cần tìm. <b>Đủ hai</b>: so cha. <b>Chỉ một</b>: khác tầng, sai luôn.", "On each level, see how many targets appear. <b>Both</b>: compare parents. <b>Only one</b>: different levels, so no."]);

    let level = [0], answer = false;
    for (let d = 0; level.length; d++) {
      const hit = level.filter((i) => i === a || i === b), next = level.flatMap((i) => [T[i].l, T[i].r].filter((k) => k !== undefined));
      const at = level.map((i) => T[i].v).join(", ");
      push(2, [`Tầng ${d}: ${at}`, `Level ${d}: ${at}`], hit.length === 2 ? ["Có <b>cả hai</b>. So cha của chúng.", "<b>Both</b> are here. Compare their parents."] : hit.length ? [`Chỉ có <b>${T[hit[0]].v}</b>. Nút kia ở tầng khác.`, `Only <b>${T[hit[0]].v}</b> is here. The other is on another level.`] : ["Không có nút nào cần tìm. Xuống tầng dưới.", "No target here. Go down."], { level: d, par: hit.length > 0, lines: hit.length === 2 ? [1, 2, 3, 4, 5, 7] : hit.length ? [1, 2, 3, 4, 5, 9] : [...(d ? [] : [0]), 1, 2, 3, 6, 10] });
      if (hit.length === 2) { answer = T[a].p !== T[b].p; push(2, answer ? ["Hai cha khác nhau", "Different parents"] : ["Cùng một cha", "The same parent"], answer ? [`Cha của ${x} là ${T[T[a].p].v}, cha của ${y} là ${T[T[b].p].v}. <b>Anh em họ!</b>`, `The parent of ${x} is ${T[T[a].p].v}, that of ${y} is ${T[T[b].p].v}. <b>Cousins!</b>`] : [`Cả hai là con của ${T[T[a].p].v}. <b>Anh em ruột</b>, không phải họ.`, `Both are children of ${T[T[a].p].v}. <b>Siblings</b>, not cousins.`], { level: d, par: true, dad: true, lines: [8] }); break; }
      if (hit.length) break;
      level = next;
    }
    if (answer !== plain) throw new Error("recorded run differs from depth and parent");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { par: true, dad: T[a].d === T[b].d, lines: [T[a].d === T[b].d ? 8 : 9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n)</b>. Bộ nhớ bằng <b>tầng rộng nhất</b>.", "Each node once: <b>O(n)</b> time. Memory is <b>the widest level</b>."], { par: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Câu hỏi về <b>độ sâu</b> thì đi theo tầng. Mang theo <b>cha</b> cùng với nút trong hàng đợi.", "Questions about <b>depth</b> suggest going by levels. Carry <b>the parent</b> along with each node."], { par: true });
    return { T, a, b, answer, steps };
  },

  draw(st, g, { T, a, b }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(66, (W - 12) / Math.max(n, 4)), d = Math.min(46, pitch * 1.35), lh = 74, top = 34, X = (i) => W / 2 + (T[i].x - (n - 1) / 2) * pitch, Y = (i) => top + T[i].d * lh;
    if (st.level !== undefined) g.box("band", W / 2, top + st.level * lh, Math.min(W - 4, (n + 1) * pitch + 20), d + 16, { t: "", c: "g0", fill: "none", dash: true, r: 14, layer: 0 });
    T.forEach((t, i) => { const goal = i === a || i === b, dad = st.dad && (i === T[a].p || i === T[b].p), s = String(t.v), later = st.level !== undefined && t.d > st.level, near = st.par && goal && !later; if (t.p >= 0) g.line("e" + i, X(t.p), Y(t.p), X(i), Y(i), { layer: 0, w: near ? 5 : 2, c: near ? i === a ? "g1" : "g3" : "line" }); g.box("n" + i, X(i), Y(i), d, d, { t: s, size: Math.min(20, (d - 6) / s.length * 1.7), r: d / 2, c: i === a ? "g1" : i === b ? "g3" : dad ? "g2" : "g0", fill: goal || dad ? "tint" : "pane", on: near && st.level === t.d || dad, dim: later && .5 }); });
    g.text("floor", 0, top + deep * lh + d / 2 + 14, "");
  },
};
