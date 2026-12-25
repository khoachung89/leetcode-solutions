const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4108, Minimum Cost to Make Red Nodes Connected. Recolouring a node costs the size of its subtree, and the red nodes must end up connected. Each node carries two prices, all blue or red on top, and every node is tried as the topmost red one. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, "RBRBRRB", [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, "BRRR", [[0, 1], [0, 2], [0, 3]]] },
    ex1: { name: ["Chuỗi thẳng", "A chain"], input: [4, "RBRR", [[0, 1], [1, 2], [2, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8), e = []; for (let i = 1; i < n; i++) e.push([r(Math.max(0, i - 4), i - 1), i]); return [n, arr(n, () => "RB"[r(0, 1)]).join(""), e];
  },
  code: [
    ["cỡ[u] = số đỉnh trong nhánh của u", "size[u] = number of nodes in the branch of u"],
    ["xanh[u] = tổng cỡ của các đỉnh đỏ trong nhánh", "blue[u] = total size of the red nodes in the branch"],
    ["đỏ[u] = (u đang xanh ? cỡ[u] : 0)", "red[u] = (u is blue now ? size[u] : 0)"],
    ["      + tổng min(đỏ[v], xanh[v]) trên các con v", "      + sum of min(red[v], blue[v]) over children v"],
    ["đáp án = xanh[gốc]                 # không còn đỉnh đỏ", "answer = blue[root]               # no red node left"],
    ["với mỗi u làm đỉnh đỏ cao nhất:", "for each u as the topmost red node:"],
    ["    đáp án = min(đáp án, đỏ[u] + xanh[gốc] − xanh[u])", "    answer = min(answer, red[u] + blue[root] − blue[u])"],
  ],

  record([n, C, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const adj = Array.from({ length: n }, () => []); E.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); }); const P = Array(n).fill(-1), ord = [0], K = adj.map(() => []); for (let q = 0; q < ord.length; q++) for (const v of adj[ord[q]]) if (v !== P[ord[q]]) { P[v] = ord[q]; K[ord[q]].push(v); ord.push(v); }
    const Z = Array(n).fill(1), B = [], R = []; for (let q = n - 1; q >= 0; q--) { const u = ord[q]; let b = 0, r = 0; for (const v of K[u]) { Z[u] += Z[v]; b += B[v]; r += Math.min(R[v], B[v]); } B[u] = b + (C[u] === "R" ? Z[u] : 0); R[u] = r + (C[u] === "B" ? Z[u] : 0); }
    let answer = B[0], top = -1; const tries = ord.map((u) => { const c = R[u] + B[0] - B[u]; if (c < answer) { answer = c; top = u; } return { u, c, best: answer }; }), paint = (u) => { const s = Array(n).fill("B"); const go = (x) => { s[x] = "R"; for (const v of K[x]) if (R[v] <= B[v]) go(v); }; if (u >= 0) go(u); return s.join(""); };
    const F = paint(top), reds = [...C].filter((c) => c === "R").length, all = R[0], W1 = [`Tốn ít nhất <b>${num(answer)}</b>.`, `The least cost is <b>${numE(answer)}</b>.`], par = [...C].reduce((a, c, i) => a + (c === "R" && !(P[i] >= 0 && C[P[i]] === "R") ? 1 : 0), 0);
    push(0, ["Cây có đỉnh đỏ và đỉnh xanh", "A tree of red and blue nodes"], ["Đổi màu một đỉnh tốn bằng <b>số đỉnh trong nhánh của nó</b> (số ghi trong vòng).", "Recolouring a node costs <b>the number of nodes in its branch</b> (the number inside)."], { c: C });
    push(0, ["Các đỉnh đỏ phải liền nhau", "The red nodes must be connected"], [`Lúc đầu có ${par} cụm đỏ rời nhau. ${W1[0]}`, `At first there ${par === 1 ? "is 1 red cluster" : `are ${par} separate red clusters`}. ${W1[1]}`], { c: F, diff: true });
    push(1, ["Tô hết thành xanh?", "Paint everything blue?"], B[0] > answer ? [`Được phép, nhưng tốn <b>${num(B[0])}</b>. Chỉ cần ${num(answer)}.`, `Allowed, but it costs <b>${numE(B[0])}</b>. Only ${numE(answer)} is needed.`] : ["Ở đây đó cũng là cách rẻ nhất, nhưng thường thì <b>giữ lại vài đỉnh đỏ</b> sẽ rẻ hơn.", "Here that is already cheapest, but usually <b>keeping some red nodes</b> costs less."], { c: "B".repeat(n), diff: true, bad: B[0] > answer });
    push(1, ["Thử mọi cách tô?", "Try every colouring?"], ["n đỉnh có <b>2ⁿ</b> cách tô.", "n nodes have <b>2ⁿ</b> colourings."], { c: C });
    push(2, ["Cụm đỏ luôn có một đỉnh cao nhất", "A red cluster has one topmost node"], ["Từ đỉnh cao nhất đi xuống, mỗi con hoặc <b>theo màu đỏ</b>, hoặc bị cắt và <b>cả nhánh nó phải xanh</b>.", "Going down from the topmost node, each child either <b>stays red</b> or is cut off, and then <b>its whole branch turns blue</b>."], { c: F, lines: [0] });
    push(2, ["Mỗi đỉnh ghi hai giá", "Two prices per node"], ["<b>xanh</b>: cả nhánh thành xanh. <b>đỏ</b>: đỉnh này đỏ, phần đỏ trong nhánh dính liền với nó.", "<b>blue</b>: the whole branch turns blue. <b>red</b>: this node is red and the red part of the branch hangs on it."], { c: C, k: 0, lines: [1, 2, 3] });
    [...ord].reverse().forEach((u, q) => { const c = K[u]; push(2, [`Đỉnh ${u}: xanh ${B[u]}, đỏ ${R[u]}`, `Node ${u}: blue ${B[u]}, red ${R[u]}`], [`${C[u] === "R" ? `Đang đỏ: muốn xanh phải trả ${Z[u]}.` : `Đang xanh: muốn đỏ phải trả ${Z[u]}.`}${c.length ? ` Thêm từ các con: xanh cộng ${c.map((v) => B[v]).join(" + ")}, đỏ cộng ${c.map((v) => Math.min(R[v], B[v])).join(" + ")} (lấy giá rẻ hơn của mỗi con).` : ""}`, `${C[u] === "R" ? `Red now: turning blue costs ${Z[u]}.` : `Blue now: turning red costs ${Z[u]}.`}${c.length ? ` From the children: blue adds ${c.map((v) => B[v]).join(" + ")}, red adds ${c.map((v) => Math.min(R[v], B[v])).join(" + ")} (the cheaper price of each child).` : ""}`], { c: C, k: q + 1, u, lines: [1, 2, 3] }); });
    push(2, ["Không giữ đỉnh đỏ nào", "Keep no red node"], [`Giá xanh của gốc: <b>${B[0]}</b>.`, `The blue price of the root: <b>${B[0]}</b>.`], { c: "B".repeat(n), diff: true, k: n, best: B[0], lines: [4] });
    tries.slice(0, 12).forEach((t) => push(2, [`Đỉnh đỏ cao nhất là ${t.u}: ${t.c}`, `Topmost red node ${t.u}: ${t.c}`], [`Đỏ ${R[t.u]} cho nhánh này, còn bên ngoài phải xanh: ${B[0]} − ${B[t.u]}. Cộng lại <b>${t.c}</b>.`, `Red ${R[t.u]} for this branch, and everything outside turns blue: ${B[0]} − ${B[t.u]}. Together <b>${t.c}</b>.`], { c: paint(t.u), diff: true, k: n, u: t.u, best: t.best, lines: [5, 6] }));
    end(W1, ["Mỗi đỉnh được xét vài lần: <b>O(n)</b>.", "Each node is visited a few times: <b>O(n)</b>."], ["Cụm liền nhau trên cây luôn có <b>một đỉnh cao nhất</b>. Thử từng đỉnh ở vai đó là bao hết mọi trường hợp.", "A connected cluster in a tree has <b>one topmost node</b>. Trying each node in that role covers every case."], { c: F, diff: true, lines: [4, 6] });
    return { answer, steps, P, Z, B, R, C, rank: [...ord].reverse() };
  },

  draw(st, g, { P, Z, B, R, C, rank, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const ch = (i) => st.diff && st.c[i] !== C[i], known = (i) => st.k !== undefined && rank.indexOf(i) < st.k;
    y = 4; tree("n", P, (i) => (st.c[i] === "R" ? "red" : "g0") + (i === st.u || ch(i) ? "!" : ""), { t: (i) => Z[i], r: 17, gap: 74, dy: 68, sub: (i) => (known(i) ? `${B[i]} | ${R[i]}` : ""), e: () => "" });
    note("lg", known(rank[0]) || st.k !== undefined ? ["bên dưới: giá xanh | giá đỏ", "below: blue price | red price"] : ["trong vòng: phí đổi màu của đỉnh", "inside: the cost of recolouring"]);
    if (st.diff) { const d = [...st.c].map((_, i) => i).filter(ch); chips("d", [d.length ? [`đổi màu: ${d.map((i) => Z[i]).join(" + ")} = ${d.reduce((a, i) => a + Z[i], 0)}`, `recolour: ${d.map((i) => Z[i]).join(" + ")} = ${d.reduce((a, i) => a + Z[i], 0)}`] : ["không phải đổi gì", "nothing to change"], ...(st.best !== undefined ? [[`rẻ nhất ${st.best}`, `cheapest ${st.best}`]] : [])], (v, i) => (i ? "g2" : st.bad ? "red" : "g1")); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
