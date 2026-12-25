const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3331, Find Subtree Sizes After Changes. While you stand at a node, its ancestors are exactly the nodes still open in the walk. Keep one stack of open nodes per letter, and the nearest ancestor with the same letter is simply its top. Viewers play, pause, step or scrub, switch language, change speed and try random small lettered trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 0, 0, 1, 1, 2, 3], "abcacab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, 0, 4, 0, 1], "abbba"] },
    ex1: { name: ["Toàn cùng một chữ", "All one letter"], input: [[-1, 0, 1, 2], "aaaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [Array.from({ length: n }, (_, i) => (i ? r(Math.max(0, i - 3), i - 1) : -1)), arr(n, () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["đi cây từ gốc,   mỗi chữ cái giữ một chồng các đỉnh đang mở", "walk the tree from the root,   one stack of open nodes per letter"],
    ["vào đỉnh v:", "on entering node v:"],
    ["    chồng của chữ[v] có gì:   cha mới[v] = đỉnh trên cùng", "    its letter's stack is not empty:   new parent[v] = the top"],
    ["    đặt v lên chồng đó", "    put v on that stack"],
    ["rời đỉnh v:   lấy v ra khỏi chồng", "on leaving node v:   take v off the stack"],
    ["duyệt ngược thứ tự đã vào:   cỡ[cha mới[v]] += cỡ[v]", "in reverse order of entering:   size[new parent[v]] += size[v]"],
    ["trả về cỡ", "return size"],
  ],

  record([P, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, K = P.map(() => []); P.forEach((p, i) => { if (p >= 0) K[p].push(i); }); const np = [...P], ST = {}, O = [], T = [], sm = n <= 9; const path = [], sk = [[0, 0]]; while (sk.length) { const [u, q] = sk.pop(), c = s[u], z = ST[c] ||= []; if (!q) { O.push(u); const a = z.at(-1); if (a !== undefined) np[u] = a; if (sm) T.push({ u, a: a ?? -1, path: [...path], c, stk: [...z], k: O.length }); z.push(u); path.push(u); } if (q < K[u].length) { sk.push([u, q + 1]); sk.push([K[u][q], 0]); } else { z.pop(); path.pop(); } }
    const answer = Array(n).fill(1), Z = []; for (let i = n - 1; i > 0; i--) { const v = O[i]; answer[np[v]] += answer[v]; if (sm) Z.push({ v, p: np[v], S: [...answer], k: n - i }); } const sh = (t) => t.length > 9 ? num(t.length) + "…" : t.join(", "), mv = np.filter((p, i) => p !== P[i]).length;
    push(0, ["Gắn lại mỗi đỉnh vào tổ tiên cùng chữ", "Reattach each node to an ancestor with its letter"], ["Chọn tổ tiên <b>gần nhất</b> có cùng chữ, không có thì giữ nguyên. Mọi đỉnh đổi <b>cùng lúc</b>.", "Choose the <b>nearest</b> one with the same letter; if none, stay. All nodes move <b>at once</b>."], {});
    push(0, ["Cây mới và cỡ từng cây con", "The new tree and its subtree sizes"], [`${num(mv)} đỉnh đổi cha. Cần cỡ cây con của mọi đỉnh.`, `${numE(mv)} node${es(mv)} change${mv === 1 ? "s" : ""} parent. We want every node's subtree size.`], { nw: true, S: answer });
    push(1, ["Từ mỗi đỉnh leo dần lên?", "Climb up from each node?"], ["Cây có thể là một đường thẳng dài: leo tốn <b>O(n²)</b>.", "The tree may be one long line, so climbing costs <b>O(n²)</b>."], {});
    push(2, ["Đang đứng ở đâu, đường mở là tổ tiên", "Where you stand, the open path is the ancestors"], ["Khi đi cây, các đỉnh <b>đã vào mà chưa rời</b> chính là tổ tiên. Xếp chúng thành chồng theo từng chữ.", "In the walk, nodes <b>entered but not left</b> are the ancestors. Stack them up per letter."], { ar: 0, lines: [0] });
    T.forEach((t) => push(2, t.a >= 0 ? [`Đỉnh ${t.u} (${t.c}): cha mới là ${t.a}`, `Node ${t.u} (${t.c}): new parent ${t.a}`] : [`Đỉnh ${t.u} (${t.c}): ${t.u ? "giữ nguyên" : "gốc"}`, `Node ${t.u} (${t.c}): ${t.u ? "stays" : "the root"}`], t.a >= 0 ? [t.a === P[t.u] ? `Trên cùng của chồng “${t.c}” là ${t.a}, vốn đã là cha.` : `Trên cùng của chồng “${t.c}” là <b>${t.a}</b>.`, t.a === P[t.u] ? `The top of stack “${t.c}” is ${t.a}, already its parent.` : `The top of stack “${t.c}” is <b>${t.a}</b>.`] : [`Chồng “${t.c}” đang trống. ${t.u ? "Không có tổ tiên nào cùng chữ." : "Gốc không có cha."}`, `Stack “${t.c}” is empty. ${t.u ? "No ancestor has this letter." : "The root has no parent."}`], { ...t, ar: t.k, lines: t.a >= 0 ? [1, 2, 3] : [1, 3] }));
    if (sm) { push(2, ["Cây mới, mỗi đỉnh cỡ 1", "The new tree, every size 1"], ["Cha mới luôn là <b>tổ tiên cũ</b>, nên cộng theo thứ tự vào <b>đảo ngược</b> là an toàn.", "A new parent is always <b>an old ancestor</b>, so adding in <b>reverse</b> entering order is safe."], { nw: true, S: Array(n).fill(1), lines: [5] }); Z.forEach((t) => push(2, [`Cộng cỡ ${num(t.S[t.v])} của ${t.v} vào ${t.p}`, `Add size ${numE(t.S[t.v])} of ${t.v} to ${t.p}`], [`Cỡ của đỉnh ${t.p} giờ là <b>${num(t.S[t.p])}</b>.`, `The size of node ${t.p} is now <b>${numE(t.S[t.p])}</b>.`], { nw: true, S: t.S, v: t.v, p: t.p, lines: [5] })); } else push(2, ["Đi cây một lượt", "Walk the tree once"], ["Tìm cha mới rồi cộng cỡ ngược lại.", "Find new parents, then add sizes in reverse."], { lines: [1, 2, 3, 4, 5] });
    end([`Cỡ các cây con: <b>[${sh(answer)}]</b>.`, `Subtree sizes: <b>[${sh(answer)}]</b>.`], ["Mỗi đỉnh vào và ra chồng một lần: <b>O(n)</b>.", "Each node enters and leaves a stack once: <b>O(n)</b>."], ["Hỏi về tổ tiên gần nhất? Giữ <b>chồng các đỉnh đang mở</b> trong lúc đi cây.", "Asked about the nearest ancestor? Keep <b>stacks of open nodes</b> during the walk."], { nw: true, S: answer, lines: [6] });
    return { answer, steps, P, s, np, O, n, sm };
  },

  draw(st, g, { P, s, np, O, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const co = { a: "g0", b: "g1", c: "g3" }, cl = (i) => co[s[i]] || "g4", path = st.path ? new Set(st.path) : null; note("tt", st.nw ? ["cây mới:", "the new tree:"] : ["cây ban đầu:", "the original tree:"], { size: 13 }); const G = tree(st.nw ? "n" : "o", st.nw ? np : P, (i) => cl(i) + (i === st.u ? "#" : path && path.has(i) ? "!" : i === st.v || i === st.p ? "!" : path ? "-" : ""), { t: (i) => s[i], r: 15, dy: 52, gap: 56, e: (i) => (st.nw ? (np[i] !== P[i] ? "g2!" : i === st.v ? "ink!" : "") : path && (i === st.u || path.has(i)) ? "ink!" : "") }); (st.nw ? np : P).forEach((_, i) => g.text("i" + i, G.X(i) + 21, G.Y(i) - 9, i, { size: 12 }));
    if (st.ar) O.slice(0, st.ar).forEach((v) => { if (np[v] >= 0 && np[v] !== P[v]) { const a = np[v], x1 = G.X(v), y1 = G.Y(v), x2 = G.X(a), y2 = G.Y(a), sg = x1 <= x2 ? -1 : 1, q = v === st.u; g.line("a" + v, x1 + sg * 15, y1 - 4, x2 + sg * 14, y2 + 7, { c: "g2", w: q ? 4 : 2.5, dash: true, arrow: true, bend: -sg * 14 }); } });
    if (st.c) { note("cn", [`chồng “${st.c}” lúc vào đỉnh ${st.u}:`, `stack “${st.c}” on entering node ${st.u}:`], { size: 13 }); chips("z", st.stk.length ? st.stk : [["trống", "empty"]], (_, i) => (st.stk.length ? cl(st.stk[0]) + (i === st.stk.length - 1 ? "!" : "") : "-"), { size: 15, min: 34 }); }
    if (st.S) { note("sn", ["cỡ cây con của mỗi đỉnh:", "subtree size of each node:"], { size: 13 }); cells("s", st.S, (_, i) => (i === st.p ? "g2!" : i === st.v ? "ink!" : "g2"), { max: 36, h: 30 }); } }
    if (st.done) ans(answer.length > 9 ? ["xong", "done"] : `[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
