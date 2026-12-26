const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 173, Binary Search Tree Iterator. A stack holds the nodes whose left side is finished but which are not returned yet. The top is always the next smallest, so the walk can pause after every value. Viewers play, pause, step or scrub, switch language, change speed and try random small search trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["BSTIterator", "next", "next", "hasNext", "next", "next", "next", "next", "hasNext"], [[[7, 3, 15, null, 5, 9, 20]], [], [], [], [], [], [], [], []]] },
    ex1: { name: ["Chỉ rẽ trái", "Left turns only"], input: [["BSTIterator", "next", "next", "next", "next", "hasNext"], [[[4, 3, null, 2, null, 1]], [], [], [], [], []]] },
    ex2: { name: ["Chỉ một nút", "A single node"], input: [["BSTIterator", "hasNext", "next", "hasNext"], [[[1]], [], [], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const m = r(3, 7), vals = []; while (vals.length < m) { const v = r(1, 40); if (!vals.includes(v)) vals.push(v); } const T = []; const put = (v) => { if (!T.length) return T.push({ v, l: -1, r: -1 }); let u = 0; for (;;) { const s = v < T[u].v ? "l" : "r"; if (T[u][s] < 0) { T[u][s] = T.length; T.push({ v, l: -1, r: -1 }); return; } u = T[u][s]; } }; vals.forEach(put); const out = [], q = [0]; while (q.length) { const u = q.shift(); if (u < 0) { out.push(null); continue; } out.push(T[u].v); q.push(T[u].l, T[u].r); } while (out.at(-1) === null) out.pop(); const ops = ["BSTIterator"], args = [[out]]; let left = m; while (ops.length < 8) { if (left && r(0, 3)) { ops.push("next"); left--; } else ops.push("hasNext"); args.push([]); } return [ops, args];
  },
  code: [
    "def __init__(root): push_left(root)",
    "def push_left(node):",
    "    while node: stack.append(node); node = node.left",
    "def next():",
    "    node = stack.pop()",
    "    push_left(node.right)",
    "    return node.val",
    "def hasNext(): return len(stack) > 0",
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const raw = args[0][0], T = []; { let k = 1; if (raw.length && raw[0] !== null) { T.push({ v: raw[0], l: -1, r: -1, d: 0, p: -1 }); for (let u = 0; u < T.length; u++) for (const s of ["l", "r"]) { if (k < raw.length) { const v = raw[k++]; if (v !== null) { T[u][s] = T.length; T.push({ v, l: -1, r: -1, d: T[u].d + 1, p: u }); } } } } }
    const order = [], walk = []; { let u = T.length ? 0 : -1; while (u >= 0 || walk.length) { while (u >= 0) { walk.push(u); u = T[u].l; } u = walk.pop(); order.push(u); u = T[u].r; } }
    order.forEach((u, i) => { T[u].x = i; });
    const stack = [], left = (u) => { const a = []; while (u >= 0) { stack.push(u); a.push(u); u = T[u].l; } return a; }, answer = [null], S = [], out = []; let most = 0;
    S.push({ t: "init", i: 0, add: left(T.length ? 0 : -1), stack: [...stack], out: [] }); most = stack.length;
    for (let i = 1; i < ops.length; i++) { if (ops[i] === "next") { const u = stack.pop(), add = left(T[u].r); answer.push(T[u].v); out.push(u); S.push({ t: "next", i, u, add, stack: [...stack], out: [...out] }); most = Math.max(most, stack.length); } else { answer.push(stack.length > 0); S.push({ t: "has", i, yes: stack.length > 0, stack: [...stack], out: [...out] }); } }
    // Independent check: sort all the values and read them in order.
    { const all = T.map((q) => q.v).sort((a, b) => a - b); let k = 0; const want = ops.map((o, i) => (!i ? null : o === "next" ? all[k++] : k < all.length)); if (JSON.stringify(want) !== JSON.stringify(answer)) throw new Error("differs from sorting"); }
    const toy = ops.length <= 11 && T.length <= 8, vals = out.map((u) => T[u].v), shown = (f) => vals.slice(0, 12).map(f).join(", ") || "∅", none = { stack: [], out: [], now: -1, got: 0 }, V = (u) => num(T[u].v), VE = (u) => numE(T[u].v);
    push(0, ["Đọc cây theo thứ tự tăng, từng số một", "Read the tree in rising order, one at a time"], ["Trong cây tìm kiếm, bên trái nhỏ hơn, bên phải lớn hơn. <b>next</b> trả số nhỏ nhất chưa đọc, <b>hasNext</b> hỏi còn số nào không.", "In a search tree, left is smaller and right is larger. <b>next</b> returns the smallest unread value, <b>hasNext</b> asks if any is left."], none);
    push(0, [`next lần lượt trả ${shown(num)}`, `next returns ${shown(numE)} in turn`], ["Đó là thứ tự <b>trái, nút, phải</b>.", "That is the order <b>left, node, right</b>."], { ...none, got: ops.length });
    push(1, ["Trải cả cây ra mảng trước?", "Flatten the tree into an array first?"], ["Đúng, nhưng phải giữ <b>mọi nút</b>. Cây 100.000 nút thì mảng dài 100.000, trong khi đề chỉ cho bộ nhớ theo <b>chiều cao</b>: khoảng 17 nếu cây cân bằng.", "Right, but it keeps <b>every node</b>. A tree of 100,000 nodes needs an array of 100,000, while the memory should follow the <b>height</b>: about 17 if it is balanced."], { ...none, all: true });
    push(1, ["Duyệt nửa chừng rồi dừng lại", "Pause the walk halfway"], ["Ngăn xếp nhớ các nút <b>đã đi qua trên đường sang trái</b> mà chưa đọc. Đỉnh ngăn xếp luôn là số nhỏ nhất còn lại.", "A stack remembers the nodes <b>passed on the way left</b> and not read yet. Its top is always the smallest left."], none);
    if (toy) for (const q of S) {
      const e = { stack: q.stack, out: q.out, now: q.i, got: q.i + 1, add: q.add || [], u: q.u ?? -1 }, names = (f) => (q.add || []).map(f).join(", ");
      if (q.t === "init") push(2, ["Khởi tạo: đi hết sang trái", "Set up: go left all the way"], [`Cất ${names(V)} vào ngăn xếp. Đỉnh là số nhỏ nhất.`, `Stack ${names(VE)}. The top is the smallest.`], { ...e, lines: [0, 1, 2] });
      if (q.t === "next") push(2, [`next(): trả về ${V(q.u)}`, `next(): return ${VE(q.u)}`], q.add.length ? [`Lấy đỉnh ra. Nó có con phải, nên từ đó đi hết sang trái: cất <b>${names(V)}</b>.`, `Take the top. It has a right child, so go left from there: stack <b>${names(VE)}</b>.`] : [q.stack.length ? `Lấy đỉnh ra. Không có con phải, số kế tiếp chờ sẵn: <b>${V(q.stack.at(-1))}</b>.` : "Lấy đỉnh ra. Ngăn xếp đã rỗng.", q.stack.length ? `Take the top. No right child, and the next one is waiting: <b>${VE(q.stack.at(-1))}</b>.` : "Take the top. The stack is now empty."], { ...e, lines: [3, 4, 5, 6] });
      if (q.t === "has") push(2, [`hasNext(): ${q.yes ? "còn" : "hết"}`, `hasNext(): ${q.yes ? "yes" : "no"}`], q.yes ? ["Ngăn xếp chưa rỗng.", "The stack is not empty."] : ["Ngăn xếp rỗng: đã đọc hết.", "The stack is empty: everything has been read."], { ...e, lines: [7] });
    }
    else push(2, ["Chạy hết các lệnh", "Run all the calls"], [`${num(ops.length - 1)} lệnh.`, `${numE(ops.length - 1)} call${es(ops.length - 1)}.`], { ...none, lines: [3, 4, 5, 6, 7] });
    end([`next trả về <b>${shown(num)}</b>. Ngăn xếp dài nhất ${num(most)}.`, `next returned <b>${shown(numE)}</b>. The stack held at most ${numE(most)}.`], ["Mỗi nút vào và ra ngăn xếp một lần: trung bình <b>O(1)</b> mỗi lệnh, bộ nhớ <b>O(chiều cao)</b>.", "Each node enters and leaves the stack once: <b>O(1)</b> per call on average, memory <b>O(height)</b>."], ["Cần duyệt cây mà <b>dừng giữa chừng</b>? Thay đệ quy bằng ngăn xếp tự giữ. Bài 94 là vòng lặp gốc, bài 230 dừng ở số thứ k.", "Need a tree walk that can <b>pause</b>? Replace recursion with your own stack. Problem 94 is the plain loop, problem 230 stops at the k-th value."], { stack: [...stack], out: [...out], now: -1, got: ops.length });
    return { answer, steps, T, toy, calls: ops.slice(1), deep: Math.max(0, ...T.map((q) => q.d)), most };
  },

  draw(st, g, { T, toy, calls, deep, most, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    if (!toy) note("b", ["(cây lớn, không vẽ)", "(tree too large to draw)"]); else {
      const val = (v) => (v === true ? g.t(["có", "yes"]) : v === false ? g.t(["không", "no"]) : v);
      chips("c", calls.map((o, i) => o + "()" + (i + 1 < st.got ? " → " + val(answer[i + 1]) : "")), (v, i) => (i + 1 === st.now ? "g1#" : i + 1 < st.now ? "line" : "soft"), { size: 12.5, h: 26, min: 118 });
      const n = T.length, c = Math.min(52, (W - 20) / n), X = (u) => W / 2 + (T[u].x - (n - 1) / 2) * c, Y = (u) => y + 22 + T[u].d * 48, r = Math.min(17, c * .46);
      T.forEach((q, u) => { if (q.p >= 0) g.line("e" + u, X(q.p), Y(q.p), X(u), Y(u), { c: "line", w: 2 }); });
      T.forEach((q, u) => g.box("n" + u, X(u), Y(u), 2 * r, 2 * r, { t: q.v, size: 14.5, bold: true, r, ...look(u === st.u ? "g1#" : st.out.includes(u) ? "g2" : st.stack.includes(u) ? ((st.add || []).includes(u) ? "g3#" : "g3") : st.all ? "red" : "g0") }));
      y += 22 + deep * 48 + 26;
      const k = Math.max(3, most), w = 44, x0 = W / 2 - (k * w) / 2 + 34;
      g.text("sl", x0 - 8, y + 18, ["ngăn xếp", "stack"], { size: 13, a: "end" }); if (st.stack.length && x0 + st.stack.length * w + 58 < W) g.text("tp", x0 + st.stack.length * w + 6, y + 18, ["← đỉnh", "← top"], { size: 13, a: "start", c: "g3" });
      g.line("fl1", x0, y + 36, x0 + k * w, y + 36, { c: "soft", w: 2.4 }); g.line("fl0", x0, y, x0, y + 36, { c: "soft", w: 2.4 });
      st.stack.forEach((u, i) => g.box("s" + u, x0 + (i + .5) * w, y + 18, w - 8, 28, { t: T[u].v, size: 15, bold: true, r: 6, ...look((st.add || []).includes(u) ? "g3#" : "g3"), from: [X(u), Y(u)] }));
      y += 46;
      note("k", ["tím: đang chờ    xanh ngọc: đã đọc", "purple: waiting    teal: read"], { size: 13 });
    }
    g.text("floor", 0, y, "");
  },
};
