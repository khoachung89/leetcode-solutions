const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2236, Root Equals Sum of Children. The tree always has exactly a root and two children, so read three values and compare; nothing needs to be traversed. Viewers play, pause, step or scrub, switch language, change speed and try random values from −9 to 20.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 4, 6]] },
    ex1: { name: ["Không bằng", "Not equal"], input: [[5, 3, 1]] },
    ex2: { name: ["Có số âm", "With a negative"], input: [[-3, -5, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(-9, 10), b = r(-9, 10); return [[r(0, 1) ? a + b : a + b + r(1, 4), a, b]];
  },
  code: [
    "return root.val == root.left.val + root.right.val",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mk = (i) => (i < A.length ? { val: A[i], left: mk(2 * i + 1), right: mk(2 * i + 2) } : null), root = mk(0), [v, a, b] = A, sum = a + b, answer = root.val === root.left.val + root.right.val; if (answer !== (v - a - b === 0)) throw new Error("differs from subtracting");
    const leaf = a !== 0 ? a : b, p = (x) => (x < 0 ? `(${num(x)})` : num(x)), eq = `${num(a)} + ${p(b)} = ${num(sum)}`;
    push(0, ["Gốc có bằng tổng hai con không?", "Does the root equal the sum of its children?"], ["Cây luôn có đúng <b>ba nút</b>: gốc, con trái, con phải.", "The tree always has exactly <b>three nodes</b>: the root, the left child and the right child."], { s: 0 });
    push(0, answer ? ["Đáp án: đúng", "The answer: true"] : ["Đáp án: sai", "The answer: false"], [`${eq}, còn gốc là <b>${num(v)}</b>.`, `${eq}, and the root is <b>${num(v)}</b>.`], { s: 4, all: 1 });
    push(1, ["Đệ quy xuống mọi nút như bài cây thường?", "Recurse into every node, as with most trees?"], leaf !== 0 && answer ? [`Khi đó lá <b>${num(leaf)}</b> cũng bị so với tổng hai con của nó, mà nó không có con: ${num(leaf)} ≠ 0. Kết quả thành <b>sai</b>, trong khi đáp án là đúng.`, `Then the leaf <b>${num(leaf)}</b> is also compared with the sum of its children, and it has none: ${num(leaf)} ≠ 0. The result becomes <b>false</b>, but the answer is true.`] : ["Lá không có con, nên so lá với tổng hai con của nó là <b>vô nghĩa</b>. Với cây 10, 4, 6 cách này trả lời sai.", "A leaf has no children, so comparing it with their sum is <b>meaningless</b>. On the tree 10, 4, 6 this gives the wrong answer."], { s: 0, bad: leaf !== 0 && answer ? (leaf === a ? 1 : 2) : 0 });
    push(1, ["Hình cây cố định thì không cần duyệt", "A fixed shape needs no traversal"], ["Chỉ <b>gốc</b> phải thoả điều kiện. Đi theo <b>left</b> và <b>right</b> một lần là có đủ ba số.", "Only the <b>root</b> has to satisfy the rule. Follow <b>left</b> and <b>right</b> once, and all three values are there."], { s: 0 });
    push(2, [`Đọc gốc: ${num(v)}`, `Read the root: ${num(v)}`], ["Đây là số cần so.", "This is the number to compare with."], { s: 1, on: 0, lines: [0] });
    push(2, [`Đọc con trái: ${num(a)}`, `Read the left child: ${num(a)}`], ["Đi theo root.left.", "Follow root.left."], { s: 2, on: 1, lines: [0] });
    push(2, [`Đọc con phải: ${num(b)}`, `Read the right child: ${num(b)}`], ["Đi theo root.right.", "Follow root.right."], { s: 3, on: 2, lines: [0] });
    push(2, [`Cộng hai con: ${num(sum)}`, `Add the children: ${num(sum)}`], [`${eq}.`, `${eq}.`], { s: 4, hide: 1, lines: [0] });
    push(2, answer ? [`${num(sum)} = ${num(v)}: bằng nhau`, `${num(sum)} = ${num(v)}: equal`] : [`${num(sum)} ≠ ${num(v)}: không bằng`, `${num(sum)} ≠ ${num(v)}: not equal`], [`Trả về <b>${answer ? "đúng" : "sai"}</b>.`, `Return <b>${answer}</b>.`], { s: 4, all: 1, lines: [0] });
    end([`${eq} và gốc là ${num(v)}: <b>${answer ? "đúng" : "sai"}</b>.`, `${eq} and the root is ${num(v)}: <b>${answer}</b>.`], ["Luôn đọc đúng ba nút: <b>O(1)</b> thời gian và bộ nhớ.", "Always exactly three nodes: <b>O(1)</b> time and memory."], ["Trước khi viết đệ quy, xem đề có <b>giới hạn hình dạng</b> cây không. Truy cập left, right, val là thao tác nền của mọi bài cây.", "Before writing recursion, check whether the task <b>limits the shape</b> of the tree. Reading left, right and val is the base of every tree problem."], { s: 4, all: 1, lines: [0] });
    return { answer, steps, T: A.map(num), S: num(sum), b0: b < 0 };
  },

  draw(st, g, { T, S, b0, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const end2 = answer ? "g2" : "red"; y += 4;
    tree("t", [-1, 0, 0], (i) => (st.all ? (i ? "g0" : end2 + "#") : st.bad === i && i ? "red#" : st.on === i ? "g1#" : "g0"), { t: (i) => T[i], r: 25, dy: 84, gap: 120, size: 18 });
    y += 12; const Y = y + 20, c = Math.min(62, (W - 20) / 5), X = (i) => W / 2 + (i - 2) * c, put = (k, i, t, l) => g.box(k, X(i), Y, c - 12, 36, { t, size: 17, bold: true, r: 7, ...look(l) });
    if (st.s > 0) { put("e0", st.s === 4 ? 3 : 4, T[0], st.all ? end2 + "#" : st.on === 0 ? "g1#" : "g0"); g.text("l0", X(st.s === 4 ? 3 : 4), Y + 30, g.t(["gốc", "root"]), { size: 13 }); }
    if (st.s > 1 && st.s < 4) { put("e1", 0, T[1], st.on === 1 ? "g1#" : "g0"); g.text("l1", X(0), Y + 30, g.t(["trái", "left"]), { size: 13 }); }
    if (st.s === 3) { g.text("pl", X(1), Y, "+", { size: 20, bold: true, c: "ink" }); put("e2", 2, T[2], st.on === 2 ? "g1#" : "g0"); g.text("l2", X(2), Y + 30, g.t(["phải", "right"]), { size: 13 }); }
    if (st.s === 4) { put("e3", 1, S, st.all ? end2 + "#" : "g1#"); g.text("l3", X(1), Y + 30, g.t(["tổng", "sum"]), { size: 13 }); if (st.all) g.text("eq", X(2), Y, answer ? "=" : "≠", { size: 22, bold: true, c: end2 }); }
    if (st.s > 0) y += 64;
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
