const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1008, Construct Binary Search Tree from Preorder Traversal. Read the values in order and keep the nodes that may still get a right child. A smaller value goes left; a larger one climbs, throwing nodes out, and hangs right of the last one thrown. Viewers play, pause, step or scrub, switch language, change speed and try random preorders of small search trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 3, 1, 6, 4, 12, 10]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 5, 1, 7, 10, 12]] },
    ex1: { name: ["Tăng dần", "Going up"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = new Set(); while (s.size < 1 || (s.size < 9 && r(0, 7))) s.add(r(1, 30)); const v = [...s].sort((a, b) => a - b), f = (a) => { if (!a.length) return []; const k = r(0, a.length - 1); return [a[k], ...f(a.slice(0, k)), ...f(a.slice(k + 1))]; }; return [f(v)];
  },
  code: [
    ["gốc = số đầu tiên,     chồng = [gốc]", "root = first number,     stack = [root]"],
    ["với mỗi số v tiếp theo:", "for each next number v:"],
    ["    v < nút trên cùng:     v là con trái của nó", "    v < top node:     v is its left child"],
    ["    v lớn hơn:     lấy ra mọi nút nhỏ hơn v,     v là con phải của nút lấy ra cuối cùng", "    v is larger:     take out all nodes below v,     v is the right child of the last one taken"],
    ["    đặt v lên chồng", "    put v on the stack"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, p = [-1], sd = [""], l = Array(n).fill(-1), g1 = Array(n).fill(-1), d = [0], st = [0], S = [{ st: [0], pop: [] }]; for (let i = 1; i < n; i++) { const pop = []; let q = st.at(-1); while (st.length && A[st.at(-1)] < A[i]) { q = st.pop(); pop.push(q); } p[i] = q; d[i] = d[q] + 1; if (pop.length) { g1[q] = i; sd[i] = "r"; } else { l[q] = i; sd[i] = "l"; } st.push(i); S.push({ st: [...st], pop }); } const o = [], qq = [0]; while (qq.length) { const u = qq.shift(); if (u < 0) { o.push(null); continue; } o.push(A[u]); qq.push(l[u], g1[u]); } while (o.at(-1) === null) o.pop(); const answer = o, rk = A.map((v) => A.filter((x) => x < v).length), D = Math.max(...d) + 1, sm = n <= 11 && D <= 6; let wk = 0; d.forEach((x) => { wk += x; });
    push(0, ["Dựng lại cây tìm kiếm từ dãy gốc, trái, phải", "Rebuild a search tree from its preorder"], ["Dãy ghi mỗi nút <b>trước</b> hai nhánh của nó. Trong cây, bên trái nhỏ hơn, bên phải lớn hơn. Chỉ có đúng một cây như vậy.", "The list names each node <b>before</b> its two branches. In the tree, left is smaller and right is larger. Exactly one tree fits."], { k: 0 });
    push(0, [`Gốc là ${num(A[0])}`, `The root is ${numE(A[0])}`], [sm && o.length <= 13 ? `Kết quả theo tầng: ${o.map((x) => (x === null ? "null" : x)).join(", ")}.` : "Số đầu tiên luôn là gốc.", sm && o.length <= 13 ? `The result by levels: ${o.map((x) => (x === null ? "null" : x)).join(", ")}.` : "The first number is always the root."], { k: n });
    push(1, ["Chèn từng số từ gốc xuống?", "Insert each number from the root down?"], [`Đúng, và ở đây tốn ${num(wk)} bước. Nhưng cây nghiêng một bên thì mỗi số đi hết cả cây: <b>O(n²)</b>.`, `It works, with ${numE(wk)} step${es(wk)} here. But in a leaning tree every number walks all the way: <b>O(n²)</b>.`], { k: 0 });
    push(2, ["Số mới ở ngay gần số vừa đặt", "A new number lands near the last one"], ["Nhỏ hơn số vừa đặt: <b>con trái</b> của nó. Lớn hơn: phải <b>leo lên</b>. Giữ một chồng các nút còn có thể nhận con phải.", "Smaller than the last one: its <b>left child</b>. Larger: <b>climb up</b>. Keep a stack of nodes that may still get a right child."], { k: 0, s: [], lines: [0, 1] });
    if (sm) S.forEach((s, i) => push(2, !i ? [`${A[0]} là gốc`, `${A[0]} is the root`] : [`${A[i]}: con ${sd[i] === "l" ? "trái" : "phải"} của ${A[p[i]]}`, `${A[i]}: ${sd[i] === "l" ? "left" : "right"} child of ${A[p[i]]}`], !i ? ["Đặt nó lên chồng.", "Put it on the stack."] : s.pop.length ? [`Lấy ra ${s.pop.map((q) => A[q]).join(", ")} (nhỏ hơn ${A[i]}). Nút lấy ra cuối cùng là cha. Các nút này <b>không nhận con nữa</b>.`, `Take out ${s.pop.map((q) => A[q]).join(", ")} (below ${A[i]}). The last one taken is the parent. These <b>get no more children</b>.`] : [`Nhỏ hơn nút trên cùng ${A[p[i]]}, nên xuống bên trái.`, `Smaller than the top node ${A[p[i]]}, so go down left.`], { k: i + 1, u: i, s: s.st, pop: s.pop, lines: !i ? [0] : s.pop.length ? [1, 3, 4] : [1, 2, 4] })); else push(2, ["Đọc hết dãy", "Read the whole list"], [`${num(n)} số.`, `${numE(n)} numbers.`], { k: 0, lines: [1, 2, 3, 4] });
    end([sm && o.length <= 13 ? `<b>[${o.map((x) => (x === null ? "null" : x)).join(", ")}]</b>` : "Đã dựng xong cây.", sm && o.length <= 13 ? `<b>[${o.map((x) => (x === null ? "null" : x)).join(", ")}]</b>` : "The tree is rebuilt."], ["Mỗi nút vào và ra chồng một lần: <b>O(n)</b>.", "Each node goes in and out once: <b>O(n)</b>."], ["Đi lên thay vì đi lại từ gốc: <b>chồng giữ sẵn đường về</b>.", "Climb instead of restarting at the root: <b>the stack remembers the way back</b>."], { k: n });
    return { answer, steps, A: sm ? A : [], p, d, rk, D, n, sm, rt: String(A[0]), answer };
  },

  draw(st, g, { A, p, d, rk, D, n, sm, rt }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const w = new Set(st.s || []), pp = new Set(st.pop || []); cells("pr", A.map(String), (v, i) => (st.u === i ? "g1!" : i < st.k ? "soft" : ""), { idx: false, max: 40, h: 30, size: 15 }); y += 2; const cw = Math.min(54, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (q) => y0 + q * 52; A.forEach((v, i) => { if (p[i] >= 0 && i < st.k) g.line("e" + i, X(rk[p[i]]), Y(d[p[i]]), X(rk[i]), Y(d[i]), { c: st.u === i ? "g1" : "soft", w: st.u === i ? 3 : 1.7 }); }); A.forEach((v, i) => { if (i < st.k) g.box("n" + i, X(rk[i]), Y(d[i]), 2 * r, 2 * r, { t: String(v), size: Math.max(11, Math.min(15.5, r)), bold: true, r, c: st.u === i ? "g1" : w.has(i) ? "g3" : pp.has(i) ? "red" : st.s ? "soft" : "g2", fill: "tint", on: st.u === i || (pp.has(i) && st.pop.at(-1) === i) }); }); y = Y(D - 1) + r + 10; if (st.s) { note("sl", ["chồng (đáy ở bên trái)", "stack (bottom on the left)"], { size: 12.5, bold: true, c: "g3" }); chips("sk", st.s.length ? st.s.map((i) => String(A[i])) : ["–"], (v, i) => (st.s.length ? "g3" + (st.s[i] === st.u ? "!" : "") : "line"), { size: 14.5, h: 28, min: 34 }); } }
    if (st.done) ans([`gốc ${rt}, ${n} nút`, `root ${rt}, ${n} node${n === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
