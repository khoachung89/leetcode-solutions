const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3528, Unit Conversion I. Units are nodes and rules are edges with a multiplier. There is exactly one road from unit 0 to each unit, so the graph is a tree, and each value is its parent's value times the edge. Viewers play, pause, step or scrub, switch language, change speed and try random conversion trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 2], [0, 2, 3], [1, 3, 4], [1, 4, 5], [2, 5, 2], [4, 6, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1, 2], [1, 2, 3]]] },
    ex1: { name: ["Số rất lớn", "Huge factors"], input: [[[0, 1, 1000000000], [1, 2, 1000000000], [2, 3, 1000000000]]] },
    ex2: { name: ["Quy tắc lộn xộn", "Rules out of order"], input: [[[2, 1, 7], [0, 2, 5], [1, 3, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 7); return [arr(n - 1, () => 0).map((_, i) => [r(Math.max(0, i - 2), i), i + 1, r(2, 9)])];
  },
  code: [
    ["đáp án[0] = 1,   hàng đợi = [0]", "ans[0] = 1,   queue = [0]"],
    ["khi hàng đợi còn:", "while the queue is not empty:"],
    ["    lấy u ra", "    take u out"],
    ["    với mỗi quy tắc 1 u = f · v:", "    for each rule 1 u = f · v:"],
    ["        đáp án[v] = đáp án[u] · f   mod (10⁹ + 7)", "        ans[v] = ans[u] · f   mod (10⁹ + 7)"],
    ["        thêm v vào hàng đợi", "        put v in the queue"],
  ],

  record([E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length + 1, ad = Array.from({ length: n }, () => []), MD = 1000000007n; E.forEach(([a, b, f]) => ad[a].push([b, f])); const answer = Array(n).fill(0), pa = Array(n).fill(-1), fc = Array(n).fill(1), Q = [0]; answer[0] = 1; for (let h = 0; h < Q.length; h++) for (const [v, f] of ad[Q[h]]) { answer[v] = Number(BigInt(answer[Q[h]]) * BigInt(f) % MD); pa[v] = Q[h]; fc[v] = f; Q.push(v); } const rk = Array(n).fill(0); Q.forEach((v, i) => (rk[v] = i)); const sm = n <= 9, big = E.some((e) => e[2] > 9999), fa = Q.at(-1), wy = []; for (let u = fa; u >= 0; u = pa[u]) wy.push(u); wy.reverse(); const pr = wy.slice(1).map((u) => num(fc[u])).join(" · "), pe = wy.slice(1).map((u) => numE(fc[u])).join(" · "), [s0, t0, f0] = E[0];
    push(0, ["Đổi 1 đơn vị loại 0 ra mọi loại khác", "Convert 1 unit of type 0 into every type"], [`Ví dụ quy tắc đầu: 1 đơn vị loại ${s0} bằng <b>${num(f0)}</b> đơn vị loại ${t0}.`, `For example the first rule: 1 unit of type ${s0} is <b>${numE(f0)}</b> of type ${t0}.`], {});
    push(0, ["Kết quả của từng loại", "The result for each type"], ["Số dưới mỗi nút: bao nhiêu đơn vị loại đó bằng <b>1 đơn vị loại 0</b>.", "Below each node: how many of that unit make <b>one unit of type 0</b>."], { k: n });
    push(1, ["Dò quy tắc theo thứ tự cho sẵn?", "Apply rules in the given order?"], ["Quy tắc có thể <b>xáo trộn</b>: gặp 1 u = f · v khi chưa biết giá trị của u.", "Rules may be <b>shuffled</b>: you may meet 1 u = f · v before knowing u's value."], {});
    push(1, ["Nhân thẳng các hệ số?", "Just multiply the factors?"], ["Tích hai số gần 10⁹ vượt 32 bit, trong JavaScript còn <b>mất chính xác</b>. Lấy dư sau mỗi lần nhân.", "Two numbers near 10⁹ overflow 32 bits, and JavaScript even <b>loses precision</b>. Reduce after every product."], {});
    push(2, ["Loại 0 bằng chính nó: 1", "Type 0 is itself: 1"], ["Mỗi loại chỉ có <b>một đường</b> đi từ 0, nên đây là một cái cây.", "Each type has <b>one single road</b> from 0, so this is a tree."], { k: 1, u: 0, lines: [0] });
    if (sm) Q.slice(1).forEach((v, i) => { const u = pa[v], raw = BigInt(answer[u]) * BigInt(fc[v]); push(2, [`Loại ${v} = ${num(answer[u])} · ${num(fc[v])}`, `Type ${v} = ${numE(answer[u])} · ${numE(fc[v])}`], raw >= MD ? [`Lấy dư cho 10⁹ + 7 còn <b>${num(answer[v])}</b>.`, `Modulo 10⁹ + 7 leaves <b>${numE(answer[v])}</b>.`] : [`Lấy giá trị của cha (loại ${u}) nhân hệ số trên cạnh, được <b>${num(answer[v])}</b>.`, `The parent's value (type ${u}) times the edge gives <b>${numE(answer[v])}</b>.`], { k: i + 2, u, v, lines: [3, 4, 5] }); });
    if (sm && wy.length > 2) push(2, [`Nhìn lại đường tới loại ${fa}`, `Look back at the road to type ${fa}`], [`Đáp án là <b>tích các hệ số</b> trên đường: ${pr}.`, `The answer is the <b>product of the factors</b> on the road: ${pe}.`], { k: n, wy, lines: [4] });
    end([sm ? `[${answer.map((v) => num(v)).join("; ")}]` : `Đã tính xong ${num(n)} loại.`, sm ? `[${answer.map((v) => numE(v)).join("; ")}]` : `All ${numE(n)} types are done.`], ["Mỗi quy tắc dùng một lần: <b>O(n)</b>.", "Each rule is used once: <b>O(n)</b>."], ["Có <b>đúng một đường</b> từ gốc tới mỗi đỉnh? Tính con từ cha.", "<b>Exactly one road</b> from the root to each node? Compute children from parents."], { k: n, lines: [1, 4] });
    return { answer, steps, n, pa, fc, rk, big };
  },

  draw(st, g, { n, pa, fc, rk, big, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 9) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const k = st.k || 0, on = (i) => rk[i] < k, wy = new Set(st.wy || []), T = tree("t", pa, (i) => (i === st.v ? "g2!" : wy.has(i) ? "g1!" : i === st.u ? "g3!" : on(i) ? "g0" : ""), { r: 16, gap: 62, dy: 80, e: (i) => (i === st.v ? "g2!" : wy.has(i) && i ? "g1!" : on(i) ? "g0" : ""), sub: (i) => (on(i) ? String(answer[i]) : "") }); pa.forEach((p, i) => { if (p < 0) return; const t = "×" + fc[i], x = T.X(p) + (T.X(i) - T.X(p)) * .6, v = T.Y(p) + (T.Y(i) - T.Y(p)) * .63; g.box("f" + i, x, v, t.length * 8 + 8, 19, { t, size: 14, bold: true, r: 5, layer: 2, edge: 0, ink: i === st.v ? "g2" : wy.has(i) ? "g1" : undefined }); }); y += 6; note("n", ["trong nút: loại; bên dưới: đáp án; ×: hệ số", "in the node: type; below: answer; ×: factor"], { size: 13 }); }
    if (st.done) ans(n > 9 || big ? ["xong", "done"] : [`[${answer.join(", ")}]`, `[${answer.join(", ")}]`]);
    g.text("floor", 0, y, "");
  },
};
