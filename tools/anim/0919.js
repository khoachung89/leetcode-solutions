const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 919, Complete Binary Tree Inserter. A complete tree is just a list read level by level. The next free seat is the end of that list, and its parent sits at half that position. Viewers play, pause, step or scrub, switch language, change speed and try random a small complete tree and a few inserts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["CBTInserter", "insert", "insert", "insert", "get_root"], [[[5, 3, 8, 1, 4]], [7], [9], [2], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["CBTInserter", "insert", "insert", "get_root"], [[[1, 2]], [3], [4], []]] },
    ex1: { name: ["Tầng cuối đã kín", "Last level is full"], input: [["CBTInserter", "insert", "get_root"], [[[1, 2, 3, 4, 5, 6, 7]], [8], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const o = ["CBTInserter"], a = [[arr(r(1, 8), () => r(0, 30))]]; for (let q = r(1, 5); q--;) if (r(0, 3)) { o.push("insert"); a.push([r(0, 30)]); } else { o.push("get_root"); a.push([]); } return [o, a];
  },
  code: [
    ["khởi tạo:     xếp mọi nút vào một dãy theo từng tầng", "start:     put all nodes into a list, level by level"],
    ["insert(v):     i = độ dài dãy", "insert(v):     i = length of the list"],
    ["    cha = dãy[(i − 1) chia 2,     bỏ phần lẻ]", "    parent = list[(i − 1) / 2,     rounded down]"],
    ["    i lẻ thì làm con trái,     i chẵn thì làm con phải", "    i odd: left child,     i even: right child"],
    ["    thêm vào cuối dãy,     trả về giá trị của cha", "    append to the list,     return the parent's value"],
    ["get_root():     trả về dãy[0]", "get_root():     return list[0]"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = [...args[0][0]], n0 = L.length, answer = [null], S = []; for (let q = 1; q < ops.length; q++) { if (ops[q] === "insert") { const i = L.length, p = (i - 1) >> 1; L.push(args[q][0]); answer.push(L[p]); S.push({ t: 0, i, p, v: args[q][0], n: L.length }); } else { answer.push([...L]); S.push({ t: 1, n: L.length }); } } const sm = L.length <= 15 && S.length <= 12, I = S.filter((s) => !s.t);
    push(0, ["Thêm nút mà cây vẫn đầy đủ", "Add nodes and keep the tree complete"], ["Cây đầy đủ: các tầng kín, tầng cuối dồn trái. <b>insert</b> gắn nút mới vào <b>chỗ trống kế tiếp</b> và trả về giá trị của nút cha.", "Complete: levels are full, the last packed left. <b>insert</b> puts a new node into the <b>next free place</b> and returns its parent's value."], { n: n0 });
    push(0, I.length && I.length <= 6 ? [`insert trả về: ${I.map((s) => L[s.p]).join(", ")}`, `insert returns: ${I.map((s) => L[s.p]).join(", ")}`] : [`${num(S.length)} lệnh`, `${numE(S.length)} call${es(S.length)}`], [`Cây từ ${num(n0)} nút thành ${num(L.length)} nút.`, `The tree goes from ${numE(n0)} to ${numE(L.length)} node${es(L.length)}.`], { n: L.length });
    push(1, ["Mỗi lần thêm lại đi tìm từ gốc?", "Search from the root every time?"], ["Phải đi từng tầng qua gần hết cây mới thấy chỗ trống. Cây 1.000 nút, thêm 10.000 lần thì <b>hàng chục triệu</b> bước.", "It means walking almost the whole tree level by level. With 1,000 nodes and 10,000 inserts, <b>tens of millions</b> of steps."], { n: n0 });
    push(2, ["Đánh số từng tầng, cây thành một dãy", "Number the levels: the tree is a list"], ["Nút số i có con ở <b>2i + 1</b> và <b>2i + 2</b>. Vậy cha của nút số i ở <b>(i − 1) chia 2</b>. Chỗ trống kế tiếp luôn là <b>cuối dãy</b>.", "Node i has children at <b>2i + 1</b> and <b>2i + 2</b>, so the parent of i is at <b>(i − 1) / 2</b>, rounded down. The next free place is always <b>the end of the list</b>."], { n: n0, l: 1, lines: [0] });
    if (sm) S.forEach((s) => push(2, s.t ? ["get_root() trả về cả cây", "get_root() returns the tree"] : [`insert(${s.v}) → ${L[s.p]}`, `insert(${s.v}) → ${L[s.p]}`], s.t ? ["Gốc luôn là nút số 0.", "The root is always number 0."] : [`Số thứ tự mới là ${s.i}. Cha: (${s.i} − 1) chia 2 = <b>${s.p}</b>, là nút ${L[s.p]}. ${s.i} ${s.i % 2 ? "lẻ nên là con trái" : "chẵn nên là con phải"}.`, `Its number is ${s.i}. Parent: (${s.i} − 1) / 2 → <b>${s.p}</b>, node ${L[s.p]}. ${s.i} is ${s.i % 2 ? "odd, so the left child" : "even, so the right child"}.`], { n: s.n, l: 1, u: s.t ? 0 : s.i, p: s.t ? undefined : s.p, lines: s.t ? [5] : [1, 2, 3, 4] })); else push(2, ["Mỗi lệnh chỉ một phép chia", "One division per call"], [`${num(S.length)} lệnh.`, `${numE(S.length)} call${es(S.length)}.`], { n: n0, l: 1, lines: [1, 2, 3, 4, 5] });
    end([`Xong ${num(S.length)} lệnh, cây có <b>${num(L.length)}</b> nút.`, `${numE(S.length)} call${es(S.length)} done, the tree has <b>${numE(L.length)}</b> node${es(L.length)}.`], ["Khởi tạo O(n), mỗi lệnh <b>O(1)</b>.", "Start O(n), every call <b>O(1)</b>."], ["Cây đầy đủ thì <b>vị trí tính được bằng phép chia</b>, giống hệt heap trong mảng.", "In a complete tree <b>positions follow from a division</b>, just like a heap in an array."], { n: L.length, l: 1 });
    return { answer, steps, L: sm ? L : [], sm, tx: I.length && I.length <= 6 ? I.map((s) => L[s.p]).join(", ") : "✓", answer };
  },

  draw(st, g, { L, sm, tx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const dp = (i) => Math.floor(Math.log2(i + 1)), D = dp(L.length - 1) + 1, w = Math.min(W - 12, 2 ** (D - 1) * 66), r = Math.min(17, w / 2 ** D - 1.5), y0 = y + r + 4, X = (i) => { const d = dp(i); return W / 2 - w / 2 + ((i + 1 - 2 ** d + 0.5) * w) / 2 ** d; }, Y = (i) => y0 + dp(i) * 58; for (let i = 0; i < st.n; i++) { const nw = st.u === i && st.p != null; if (i) g.line("e" + i, X((i - 1) >> 1), Y((i - 1) >> 1), X(i), Y(i), { c: nw ? "g1" : "soft", w: nw ? 3.4 : 1.8, layer: 0 }); g.box("n" + i, X(i), Y(i), 2 * r, 2 * r, { t: String(L[i]), size: Math.max(11, Math.min(15.5, r)), bold: true, r, c: nw ? "g1" : st.p === i ? "g2" : "g0", fill: "tint", on: nw || st.p === i || (st.u === i && st.p == null) }); } y = y0 + (D - 1) * 58 + r + 14; if (st.l) { const c = cells("a", L.slice(0, st.n).concat(Array(L.length - st.n).fill("")), (v, i) => (i >= st.n ? "line" : st.u === i && st.p != null ? "g1!" : st.p === i ? "g2!" : "g0"), { max: 42, h: 32 }); } }
    if (st.done) ans([tx, tx]);
    g.text("floor", 0, y, "");
  },
};
