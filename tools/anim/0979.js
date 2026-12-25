const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 979, Distribute Coins in Binary Tree. Do not follow single coins, count what crosses each edge. A subtree with too many coins must send the surplus up, one with too few must receive the rest. Viewers play, pause, step or scrub, switch language, change speed and try random small trees with as many coins as nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 3, 3, 0, 1, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 3, 0]] },
    ex1: { name: ["Xu dồn dưới đáy", "All coins at the bottom"], input: [[0, 0, null, 0, null, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), out = [0], ix = [0]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { ix.push(out.length); out.push(0); k++; open++; } } } for (let i = 0; i < n; i++) out[ix[r(0, n - 1)]]++; return [out];
  },
  code: [
    ["số lần = 0", "moves = 0"],
    ["thừa(nút):     không có nút thì trả về 0", "extra(node):     no node, return 0"],
    ["    t = thừa(con trái),     p = thừa(con phải)", "    l = extra(left),     r = extra(right)"],
    ["    số lần += |t| + |p|", "    moves += |l| + |r|"],
    ["    trả về số xu ở nút − 1 + t + p", "    return coins here − 1 + l + r"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, od = [], s2 = [0]; while (s2.length) { const u = s2.pop(); od.push(u); if (N[u].l >= 0) s2.push(N[u].l); if (N[u].r >= 0) s2.push(N[u].r); } od.reverse(); const ex = N.map(() => 0), cu = []; let answer = 0; od.forEach((u) => { const t = N[u], a = t.l < 0 ? 0 : ex[t.l], b = t.r < 0 ? 0 : ex[t.r]; ex[u] = t.v - 1 + a + b; if (u) answer += Math.abs(ex[u]); cu.push(answer); }); const sh = N.reduce((s, t) => s + (t.v ? 0 : 1), 0), sm = n <= 12 && D <= 6;
    push(0, ["Chia đều xu trên cây", "Even out the coins on a tree"], [`Có ${num(n)} nút và đúng ${num(n)} xu. Mỗi lần chuyển đưa <b>một xu qua một cạnh</b>. Cần ít nhất bao nhiêu lần để nút nào cũng có 1 xu?`, `${numE(n)} node${es(n)} and exactly ${numE(n)} coin${es(n)}. One move takes <b>one coin over one edge</b>. How few moves give every node 1 coin?`], { k: 0 });
    push(0, [`Ít nhất: ${num(answer)} lần`, `At least: ${numE(answer)} move${es(answer)}`], ["Số trên cạnh là số xu phải đi qua cạnh đó.", "The number on an edge is how many coins must cross it."], { k: n, all: 1 });
    push(1, ["Mỗi nút trống tốn một lần?", "One move per empty node?"], [`Có ${num(sh)} nút trống, nhưng cần <b>${num(answer)}</b> lần${answer > sh ? ": xu có thể phải đi qua nhiều cạnh" : ""}. Còn dò đường cho từng xu thì rất rối.`, `There ${sh === 1 ? "is 1 empty node" : `are ${numE(sh)} empty nodes`}, but it takes <b>${numE(answer)}</b> move${es(answer)}${answer > sh ? ": a coin may cross several edges" : ""}. Following each coin gets messy.`], { k: 0, e0: 1 });
    push(2, ["Nhìn từng cạnh, đừng nhìn từng xu", "Watch the edges, not the coins"], ["Cắt một cạnh. Cây con bên dưới <b>thừa</b> bao nhiêu xu thì bấy nhiêu xu phải đi lên, <b>thiếu</b> bao nhiêu thì bấy nhiêu phải đi xuống.", "Cut one edge. If the subtree below has <b>coins to spare</b>, just that many must go up; if it is <b>short</b>, that many must come down."], { k: 0, lines: [0] });
    if (sm) od.forEach((u, k) => { const e = ex[u], a = Math.abs(e), t = N[u], ks = [t.l, t.r].filter((x) => x >= 0).map((x) => ex[x]), fx = [t.v, "− 1", ...ks.map((x) => (x < 0 ? "− " + -x : "+ " + x))].join(" ") + " = " + String(e).replace("-", "−"); push(2, !u ? ["Tới gốc: vừa đủ", "At the root: just right"] : e > 0 ? [`Thừa ${a}: đi lên ${a} xu`, `${a} to spare: ${a} go up`] : e < 0 ? [`Thiếu ${a}: đi xuống ${a} xu`, `${a} short: ${a} come down`] : ["Vừa đủ: không xu nào qua cạnh", "Just right: nothing crosses"], [`Số xu − 1${ks.length ? " + phần của các con" : ""}: <b>${fx}</b>.${u ? "" : " Cả cây không thừa không thiếu."}`, `Coins − 1${ks.length ? " + what the children report" : ""}: <b>${fx}</b>.${u ? "" : " The whole tree is balanced."}`], { k: k + 1, u, s: cu[k], lines: ks.length ? [2, 3, 4] : [1, 4] }); }); else push(2, ["Tính từ lá lên gốc", "Work from the leaves up"], [`${num(n)} nút.`, `${numE(n)} nodes.`], { k: 0, lines: [1, 2, 3, 4] });
    end([`Ít nhất <b>${num(answer)}</b> lần chuyển.`, `At least <b>${numE(answer)}</b> move${es(answer)}.`], ["Mỗi nút tính một lần: <b>O(n)</b>.", "Each node is worked out once: <b>O(n)</b>."], ["Chuyển đồ trên cây? Đếm <b>lượng đi qua mỗi cạnh</b> bằng phần thừa thiếu của cây con.", "Moving things on a tree? Count <b>the flow over each edge</b> from the subtree's surplus."], { k: n, all: 1 });
    return { answer, steps, N: sm ? N : [], rk, ex, od, n, D, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, ex, od, n, D, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(60, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(18, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 66, dn = new Set(od.slice(0, st.k)); N.forEach((t, i) => { if (t.p < 0) return; const x1 = X(rk[t.p]), y1 = Y(t.d - 1), x2 = X(rk[i]), y2 = Y(t.d), L = Math.hypot(x2 - x1, y2 - y1), e = ex[i], a = (r + 3) / L, f = (q) => [x1 + (x2 - x1) * q, y1 + (y2 - y1) * q], A = f(a), B = f(1 - a), on = dn.has(i); if (!on || !e) g.line("e" + i, x1, y1, x2, y2, { c: on ? "line" : "soft", w: on ? 2 : 1.6, dash: on, layer: 0 }); else { const [P, Q] = e > 0 ? [B, A] : [A, B]; g.line("f" + i, P[0], P[1], Q[0], Q[1], { c: e > 0 ? "g1" : "g0", w: st.u === i ? 4 : 2.8, arrow: true, layer: 0 }); g.box("m" + i, (x1 + x2) / 2, (y1 + y2) / 2, 19, 18, { t: String(Math.abs(e)), size: 13, bold: true, r: 9, c: e > 0 ? "g1" : "g0", fill: "tint", layer: 1 }); } }); N.forEach((t, i) => g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.max(12, r - 1), bold: true, r, c: st.e0 && !t.v ? "red" : t.v > 1 ? "g4" : t.v ? "soft" : "line", fill: t.v ? "tint" : "pane", on: st.u === i || (st.e0 && !t.v) })); y = Y(D - 1) + r + 10; if (st.s != null) note("s", [`số lần: ${st.s}`, `moves: ${st.s}`], { size: 15, bold: true, c: "g2" }); else if (!st.done) note("s", ["số trong nút: số xu", "number in a node: its coins"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} lần`, `${outE} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
