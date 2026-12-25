const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1038, Binary Search Tree to Greater Sum Tree. Walk a search tree right, node, left and the values come from large to small. One running total then holds exactly the sum each node needs. Viewers play, pause, step or scrub, switch language, change speed and try random small binary search trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 9, 1, 4, 8, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 1, 6, 0, 2, 5, 7, null, null, null, 3, null, null, null, 8]] },
    ex1: { name: ["Nghiêng một bên", "Leaning one way"], input: [[1, null, 2, null, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = new Set(); for (let i = r(1, 9); i--;) s.add(r(0, 20)); const T = {}; let root = null; for (const v of s) { T[v] = [null, null]; if (root === null) { root = v; continue; } let c = root; for (;;) { const k = v < c ? 0 : 1; if (T[c][k] === null) { T[c][k] = v; break; } c = T[c][k]; } } const o = [], q = [root]; while (q.length) { const v = q.shift(); o.push(v); if (v !== null) q.push(...T[v]); } while (o.at(-1) === null) o.pop(); return [o];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["đi(nút):", "walk(node):"],
    ["    đi(con phải)          (mọi số lớn hơn)", "    walk(right child)          (all larger numbers)"],
    ["    tổng = tổng + giá trị nút,     ghi tổng vào nút", "    total = total + node value,     write the total into the node"],
    ["    đi(con trái)          (mọi số nhỏ hơn)", "    walk(left child)          (all smaller numbers)"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0], ix = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); ix.push(i); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, od = [...io].reverse(), G = Array(n); let s = 0; od.forEach((i) => { s += N[i].v; G[i] = s; }); const answer = L.map((v) => v); ix.forEach((p, i) => { answer[p] = G[i]; }); while (answer.at(-1) === null) answer.pop(); const sm = n <= 10 && D <= 5;
    push(0, ["Cộng thêm mọi số lớn hơn", "Add every larger number"], ["Cây tìm kiếm: bên trái nhỏ hơn, bên phải lớn hơn. Đổi mỗi nút thành <b>tổng của nó và mọi giá trị lớn hơn</b> trong cây.", "A search tree: smaller on the left, larger on the right. Turn each node into <b>the sum of itself and all larger values</b> in the tree."], { k: 0 });
    push(0, [`Gốc ${num(N[0].v)} thành ${num(G[0])}`, `The root ${numE(N[0].v)} becomes ${numE(G[0])}`], ["Hình của cây không đổi, chỉ đổi giá trị.", "The shape stays, only the values change."], { k: n, nw: 1 });
    push(1, ["Với mỗi nút, quét cả cây?", "Scan the whole tree for each node?"], [`${num(n)} nút, mỗi nút xem ${num(n)} giá trị: ${num(n * n)} lần đọc. Lại dễ <b>đọc nhầm giá trị đã sửa</b>.`, `${numE(n)} node${es(n)} looking at ${numE(n)} value${es(n)} each: ${numE(n * n)} read${es(n * n)}. And it is easy to <b>read a value already changed</b>.`], { k: 0 });
    push(2, ["Đi từ số lớn tới số nhỏ", "Go from large to small"], ["Duyệt <b>phải, nút, trái</b> thì các giá trị ra theo thứ tự giảm dần. Khi đó tổng cần tìm chính là <b>tổng chạy</b>.", "Walking <b>right, node, left</b> visits the values in falling order. The sum we need is then just <b>the running total</b>."], { k: 0, od: 1, lines: [0, 1] });
    if (sm) od.forEach((i, k) => push(2, [`Nút ${N[i].v}: ${k ? G[od[k - 1]] : 0} + ${N[i].v} = ${G[i]}`, `Node ${N[i].v}: ${k ? G[od[k - 1]] : 0} + ${N[i].v} = ${G[i]}`], k ? [N[i].r >= 0 ? "Nhánh phải đã xong, giờ tới nút này." : "Không có con phải, lấy luôn nút này.", N[i].r >= 0 ? "Its right branch is done, now the node itself." : "No right child, so take the node at once."] : ["Đi mãi về bên phải để gặp số lớn nhất.", "Keep going right to reach the largest number."], { k: k + 1, u: i, od: 1, lines: k ? [2, 3, 4] : [2, 3] })); else push(2, ["Cộng dồn theo thứ tự đó", "Add up in that order"], [`${num(n)} nút.`, `${numE(n)} nodes.`], { k: 0, lines: [2, 3, 4] });
    end([sm && answer.length <= 12 ? `<b>[${answer.map((x) => (x === null ? "null" : x)).join(", ")}]</b>` : "Mọi nút đã có tổng mới.", sm && answer.length <= 12 ? `<b>[${answer.map((x) => (x === null ? "null" : x)).join(", ")}]</b>` : "Every node has its new sum."], ["Mỗi nút thăm một lần: <b>O(n)</b>.", "Each node is visited once: <b>O(n)</b>."], ["Trên cây tìm kiếm, <b>trái-nút-phải là tăng dần</b>, đảo lại là giảm dần.", "In a search tree <b>left-node-right is rising order</b>; reversed, it is falling."], { k: n, nw: 1 });
    return { answer, steps, N: sm ? N : [], rk, G, od: sm ? od : [], n, D, sm, rt: String(G[0]), answer };
  },

  draw(st, g, { N, rk, G, od, n, D, sm, rt }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(54, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 62, dn = new Set(od.slice(0, st.k)); N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: "soft", w: 1.7 }); }); N.forEach((t, i) => { const v = dn.has(i), u = st.u === i, a = String(st.nw ? G[i] : t.v); g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: a, size: Math.max(11, Math.min(16, (2 * r - 6) / a.length * 1.6)), bold: true, r, c: u ? "g1" : v ? "g2" : "g0", fill: "tint", on: u }); if (v && !st.nw) g.box("s" + i, X(rk[i]), Y(t.d) + r + 10, Math.min(cw, 10 + String(G[i]).length * 7.5), 16, { t: String(G[i]), size: 12.5, bold: true, r: 4, c: "line", ink: u ? "g1" : "g2", fill: "pane" }); }); y = Y(D - 1) + r + (st.nw ? 12 : 26); if (st.od) { const rs = [od.map((i) => String(N[i].v)), od.map((i, k) => (k < st.k ? String(G[i]) : ""))]; table("tb", rs, (v, a, k) => (k === st.k - 1 ? (a ? "g2!" : "g1!") : k < st.k ? (a ? "g2" : "") : "line"), { side: [["giá trị", "value"], ["tổng", "total"]], sw: 52, max: 38, h: 28, size: 14.5 }); } }
    if (st.done) ans([`gốc mới: ${rt}`, `new root: ${rt}`]);
    g.text("floor", 0, y, "");
  },
};
