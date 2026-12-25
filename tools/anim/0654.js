const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 654, Maximum Binary Tree. Read the numbers once and keep the right edge of the tree on a stack. A new number pushes the smaller ones off, the last of them becomes its left child, and it hangs to the right of the next larger one. Viewers play, pause, step or scrub, switch language, change speed and try random up to nine different numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 5, 1, 9, 3, 6, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 1, 6, 0, 5]] },
    ex1: { name: ["Dãy đi xuống", "A falling row"], input: [[8, 6, 5, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [[...new Set(arr(r(1, 9), () => r(0, 30)))]];
  },
  code: [
    ["chồng = [] (sườn phải của cây, giảm dần)", "stack = [] (right edge of the tree, going down)"],
    ["với từng số x:", "for each number x:"],
    ["    đỉnh chồng < x:     lấy ra,     nhớ nút lấy ra cuối cùng", "    top of the stack < x:     pop it,     remember the last one popped"],
    ["    con trái của x = nút lấy ra cuối cùng", "    left child of x = last one popped"],
    ["    chồng còn nút:     x là con phải của đỉnh", "    stack not empty:     x is the right child of the top"],
    ["    đặt x lên chồng", "    push x"],
    ["trả về nút ở đáy chồng", "return the bottom of the stack"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, l = Array(n).fill(-1), rr = Array(n).fill(-1), K = [], S = [], sm = n <= 12, dep = () => { const d = Array(n).fill(-1), q = K.length ? [[K[0], 0]] : []; while (q.length) { const [u, z] = q.pop(); if (u < 0) continue; d[u] = z; q.push([l[u], z + 1], [rr[u], z + 1]); } return d; }; for (let i = 0; i < n; i++) { const out = []; while (K.length && A[K.at(-1)] < A[i]) out.push(K.pop()); l[i] = out.length ? out.at(-1) : -1; const top = K.length ? K.at(-1) : -1; if (top >= 0) rr[top] = i; K.push(i); if (sm) S.push({ i, out, top, d: dep(), l: [...l], r: [...rr], K: [...K] }); } const answer = [], Q = [K[0]]; while (Q.length) { const u = Q.shift(); if (u < 0) { answer.push(null); continue; } answer.push(A[u]); Q.push(l[u], rr[u]); } while (answer.at(-1) === null) answer.pop(); let cmp = 0; { const q = [[0, n - 1]]; while (q.length) { const [a, b] = q.pop(); if (a > b) continue; cmp += b - a; let m = a; for (let i = a; i <= b; i++) if (A[i] > A[m]) m = i; if (l[m] >= 0 !== m > a || rr[m] >= 0 !== m < b) throw new Error("wrong tree"); q.push([a, m - 1], [m + 1, b]); } } const mx = A.indexOf(Math.max(...A));
    push(0, ["Số lớn nhất làm gốc, rồi cứ thế", "The largest is the root, and so on"], ["Số lớn nhất của dãy là gốc. Đoạn <b>bên trái</b> nó dựng thành cây con trái, đoạn <b>bên phải</b> thành cây con phải, cùng quy tắc.", "The largest number is the root. The part <b>left</b> of it becomes the left subtree and the part <b>right</b> of it the right subtree, by the same rule."], { k: -1 });
    push(0, [`Gốc là ${num(A[mx])}`, `The root is ${numE(A[mx])}`], ["Đọc cây từ trái sang phải thì được đúng dãy ban đầu, và cha luôn lớn hơn con.", "Reading the tree from left to right gives back the row, and a parent is always larger than its children."], { k: n - 1, fi: 1 });
    push(1, ["Làm đúng theo lời đề?", "Do exactly what it says?"], [`Mỗi đoạn lại dò tìm số lớn nhất: ở đây <b>${num(cmp)}</b> lần so. Với dãy đã sắp thứ tự, mỗi lần chỉ bớt một số nên tốn tới <b>n²</b>.`, `Each part is searched for its largest number: <b>${numE(cmp)}</b> comparison${es(cmp)} here. On a sorted row every search removes just one number, up to <b>n²</b>.`], { k: -1 });
    push(2, ["Dựng dần từ trái sang phải", "Grow it from left to right"], ["Số mới luôn nằm ở <b>tận cùng bên phải</b>, nên chỉ sườn phải của cây thay đổi. Giữ sườn đó trong một chồng, từ trên xuống <b>nhỏ dần</b>. Số nhỏ hơn số mới phải chui xuống bên trái nó.", "A new number is always the <b>rightmost</b>, so only the right edge of the tree changes. Keep that edge on a stack, <b>getting smaller</b> downwards. Numbers smaller than the new one must go under it on the left."], { k: -1, lines: [0] });
    if (sm) S.forEach((t, k) => push(2, [`Thêm ${num(A[t.i])}`, `Add ${numE(A[t.i])}`], [`${t.out.length ? `Lấy ${t.out.map((j) => num(A[j])).join(", ")} ra khỏi chồng. <b>${num(A[t.out.at(-1)])}</b> thành con trái.` : "Không số nào phải lấy ra."} ${t.top >= 0 ? `Gắn vào bên phải của ${num(A[t.top])}.` : t.i ? "Chồng trống: thành gốc mới." : "Là nút đầu tiên."}`, `${t.out.length ? `Pop ${t.out.map((j) => numE(A[j])).join(", ")}. <b>${numE(A[t.out.at(-1)])}</b> becomes the left child.` : "Nothing is popped."} ${t.top >= 0 ? `Hang it right of ${numE(A[t.top])}.` : t.i ? "The stack is empty: a new root." : "It is the first node."}`], { k, lines: [1, ...(t.out.length ? [2, 3] : []), ...(t.top >= 0 ? [4] : []), 5] })); else push(2, ["Thêm từng số", "Add number by number"], [`${num(n)} số.`, `${numE(n)} numbers.`], { k: -1, lines: [1, 2, 3, 4, 5] });
    end([`Gốc: <b>${num(A[mx])}</b>.`, `The root: <b>${numE(A[mx])}</b>.`], ["Mỗi số vào chồng một lần, ra nhiều nhất một lần: <b>O(n)</b>.", "Every number is pushed once and popped at most once: <b>O(n)</b>."], ["Cần “số lớn hơn gần nhất” ở hai bên: dùng <b>chồng giảm dần</b>.", "For “the nearest larger number” on both sides use a <b>decreasing stack</b>."], { k: n - 1, fi: 1 });
    return { answer, steps, nm: sm ? A.map((v) => num(v)) : [], S: sm ? S : [], D: sm ? Math.max(...S.map((s) => Math.max(...s.d))) + 1 : 1, n, sm, as: num(A[mx]), answer };
  },

  draw(st, g, { nm, S, D, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const cw = Math.min(48, (W - 12) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, t = S[st.k], r = Math.min(17, cw / 2 - 1), t0 = y + 18, dy = Math.min(50, 260 / Math.max(1, D)), y0 = t0 + 54, Y = (i) => y0 + t.d[i] * dy, long = Math.max(...nm.map((s) => s.length)); nm.forEach((v, i) => g.box("a" + i, X(i), t0, cw - 5, 28, { t: v, size: Math.max(11, Math.min(16, (cw - 7) / (long * 0.56))), bold: true, r: 6, c: !st.fi && i === st.k ? "g1" : i <= st.k ? "g0" : "line", fill: i <= st.k ? "tint" : "pane", on: !st.fi && i === st.k })); if (t) { const sp = new Set(st.fi ? [] : t.K), out = new Set(st.fi ? [] : t.out); for (let i = 0; i < n; i++) for (const [c, s] of [[t.l[i], "l"], [t.r[i], "r"]]) if (c >= 0) g.line("e" + c, X(i), Y(i), X(c), Y(c), { c: !st.fi && s === "r" && sp.has(i) && sp.has(c) ? "g2" : !st.fi && i === t.i ? "g1" : "soft", w: !st.fi && ((sp.has(i) && sp.has(c)) || i === t.i) ? 4 : 1.8, layer: 0 }); nm.forEach((v, i) => { if (t.d[i] < 0) return; const cur = !st.fi && i === t.i; g.box("n" + i, X(i), Y(i), 2 * r, 2 * r, { t: v, size: Math.max(11, Math.min(15.5, (2 * r - 6) / (Math.max(2, long) * 0.56))), bold: true, r, c: cur ? "g1" : sp.has(i) ? "g2" : out.has(i) ? "g3" : "g0", fill: cur ? "solid" : "tint", on: sp.has(i), layer: 1 }); }); } y = y0 + (D - 1) * dy + r + 12; note("lg", t && !st.fi ? ["xanh lá đậm: sườn phải (chồng)", "thick green: right edge (the stack)"] : [" ", " "], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`gốc ${as}`, `root ${as.replace(/\./g, ",")}`]);
    g.text("floor", 0, y, "");
  },
};
