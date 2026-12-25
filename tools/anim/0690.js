const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 690, Employee Importance. The flat list hides a tree. First build a table from number to person, then walk from the given person through all subordinates, adding each value once. Viewers play, pause, step or scrub, switch language, change speed and try random small companies of up to ten people.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 3, [2, 7]], [2, 4, []], [1, 6, [5, 4]], [7, -1, [9]], [9, 8, []], [4, 2, []]], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 5, [2, 3]], [2, 3, []], [3, 3, []]], 1] },
    ex1: { name: ["Một chuỗi dài", "One long chain"], input: [[[4, -10, []], [3, 20, [4]], [2, 0, [3]], [1, 1, [2]]], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 10), id = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]; for (let i = 11; i > 0; i--) { const j = r(0, i); [id[i], id[j]] = [id[j], id[i]]; } const E = arr(n, () => 0).map((_, i) => [id[i], r(-9, 20), []]); for (let i = 1; i < n; i++) if (r(0, 5)) E[r(0, i - 1)][2].push(id[i]); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [E[i], E[j]] = [E[j], E[i]]; } return [E, id[r(0, n - 1)]];
  },
  code: [
    ["bảng: mã số → nhân viên", "table: number → employee"],
    ["chồng = [mã số đã cho],     tổng = 0", "stack = [given number],     total = 0"],
    ["khi chồng còn người:", "while the stack is not empty:"],
    ["    lấy một người ra,     tổng += điểm của người đó", "    take one out,     total += their value"],
    ["    cho mọi cấp dưới trực tiếp vào chồng", "    put all direct subordinates on the stack"],
    ["trả về tổng", "return total"],
  ],

  record([E, q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const B = {}, par = {}; E.forEach((e, i) => { B[e[0]] = i; }); E.forEach((e, i) => e[2].forEach((c) => { par[B[c]] = i; })); const n = E.length, S = [], st = [B[q]], sg = (v) => num(v), sE = (v) => numE(v); let answer = 0; while (st.length) { const u = st.pop(); answer += E[u][1]; for (let i = E[u][2].length - 1; i >= 0; i--) st.push(B[E[u][2][i]]); S.push({ u, t: answer, s: [...st], nw: E[u][2] }); } const pos = Array(n), px = { k: 0 }; const go = (u, d) => { const c = E[u][2].map((x) => B[x]); if (!c.length) { pos[u] = [px.k++, d]; return pos[u][0]; } const xs = c.map((x) => go(x, d + 1)); pos[u] = [(xs[0] + xs.at(-1)) / 2, d]; return pos[u][0]; }; const sm = n <= 13; if (sm) E.forEach((_, i) => { if (par[i] == null) go(i, 0); }); const u0 = B[q], dr = E[u0][1] + E[u0][2].reduce((a, c) => a + E[B[c]][1], 0), k = S.length, ord = S.map((s) => s.u);
    push(0, [`Tổng điểm của người ${q} và mọi cấp dưới`, `Value of person ${q} and all below`], ["Mỗi người có mã số (trong vòng tròn), số điểm và danh sách cấp dưới trực tiếp. Cộng điểm của người đã cho với <b>mọi người ở dưới</b>, dù sâu tới đâu.", "Each person has a number (in the circle), a value and a list of direct subordinates. Add the given person's value to that of <b>everybody below</b>, however deep."], { v: [] });
    push(0, [`Tổng là ${sg(answer)}`, `The total is ${sE(answer)}`], [`${num(k)} người trong nhóm này.`, `${numE(k)} ${k === 1 ? "person" : "people"} in this group.`], { v: ord, all: 1 });
    push(1, ["Chỉ cộng cấp dưới trực tiếp?", "Just add the direct subordinates?"], [`${dr !== answer ? `Ra ${sg(dr)}, thiếu những người ở sâu hơn. ` : ""}Dữ liệu là một <b>danh sách phẳng</b>, cấp dưới chỉ ghi mã số. Mỗi lần tìm lại dò cả danh sách thì tốn <b>n²</b> bước.`, `${dr !== answer ? `That gives ${sE(dr)} and misses those deeper down. ` : ""}The data is a <b>flat list</b> with subordinates given by number only. Scanning the list for each of them takes <b>n²</b> steps.`], { v: dr !== answer ? [u0, ...E[u0][2].map((c) => B[c])] : [], all: 1, bad: 1 });
    push(2, ["Lập bảng tra, rồi đi khắp cây", "Make a table, then walk the tree"], ["Bảng <b>mã số → nhân viên</b> cho phép tới thẳng từng người. Mỗi người có nhiều nhất một cấp trên, nên đây là một <b>cây</b>: không ai bị gặp hai lần.", "A table <b>number → person</b> takes us straight to anyone. Everybody has at most one boss, so this is a <b>tree</b>: nobody is met twice."], { v: [], lines: [0, 1] });
    if (sm) S.forEach((t, i) => push(2, [`Người ${E[t.u][0]}: cộng ${sg(E[t.u][1])}`, `Person ${E[t.u][0]}: add ${sE(E[t.u][1])}`], [`${t.nw.length ? `Cho ${t.nw.join(", ")} vào chồng.` : "Không có cấp dưới."} Tổng <b>${sg(t.t)}</b>.`, `${t.nw.length ? `Put ${t.nw.join(", ")} on the stack.` : "No subordinates."} Total <b>${sE(t.t)}</b>.`], { v: ord.slice(0, i + 1), u: t.u, s: t.s, tot: t.t, lines: t.nw.length ? [2, 3, 4] : [2, 3] })); else push(2, ["Đi khắp cây", "Walk the tree"], [`${num(k)} người.`, `${numE(k)} people.`], { v: ord, lines: [2, 3, 4] });
    end([`Tổng: <b>${sg(answer)}</b>.`, `The total: <b>${sE(answer)}</b>.`], ["Lập bảng rồi thăm mỗi người một lần: <b>O(n)</b>.", "Build the table, visit everybody once: <b>O(n)</b>."], ["Dữ liệu phẳng chứa mã số: <b>lập bảng tra trước</b>, rồi mới đi theo quan hệ.", "Flat data with numbers: <b>build a look-up table first</b>, then follow the links."], { v: ord, all: 1, tot: answer });
    return { answer, steps, N: sm ? E.map((e, i) => [e[0], sg(e[1]), par[i] == null ? -1 : par[i]]) : [], pos, W1: px.k, u0, sm, as: num(answer), answer };
  },

  draw(st, g, { N, pos, W1, u0, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều người để vẽ)", "(too many people to draw)"]); else { const cw = Math.min(74, (W - 24) / W1), x0 = (W - 14 - W1 * cw) / 2, D = Math.max(...pos.map((p) => p[1])) + 1, dy = D > 5 ? 50 : 62, r = 16, X = (i) => x0 + (pos[i][0] + 0.5) * cw, Y = (i) => y + 26 + pos[i][1] * dy, v = new Set(st.v), s = new Set((st.s || [])); const yb = y + 26 + (D - 1) * dy; N.forEach(([, , p], i) => { if (p >= 0) { const on = v.has(i) && v.has(p); g.line("e" + i, X(p), Y(p), X(i), Y(i), { c: on ? (st.bad ? "red" : "g2") : "soft", w: on ? 3.6 : 1.8, layer: 0 }); } }); N.forEach(([id, val], i) => { const on = v.has(i), cur = st.u === i && !st.done, c = cur ? "g1" : on ? (st.bad ? "red" : "g2") : s.has(i) ? "g3" : i === u0 ? "g1" : "g0"; g.box("n" + i, X(i), Y(i), 2 * r, 2 * r, { t: String(id), size: 14.5, bold: true, r, c, fill: cur ? "solid" : on || s.has(i) || i === u0 ? "tint" : "pane", on: i === u0 || cur, layer: 1 }); g.text("p" + i, X(i) + r + 3, Y(i) - 9, val, { size: 12.5, bold: true, a: "start", c }); }); y = yb + r + 12; note("lg", ["số nhỏ bên cạnh: điểm", "small number beside: value"], { size: 12, c: "soft" }); note("sk", st.s ? [`trong chồng: ${st.s.length ? st.s.map((i) => N[i][0]).join(", ") : "trống"}`, `on the stack: ${st.s.length ? st.s.map((i) => N[i][0]).join(", ") : "empty"}`] : [" ", " "], { size: 13, bold: true, c: "g3" }); note("tt", st.tot != null ? [`tổng: ${String(st.tot).replace("-", "−")}`, `total: ${String(st.tot).replace("-", "−")}`] : [" ", " "], { size: 14.5, bold: true }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
