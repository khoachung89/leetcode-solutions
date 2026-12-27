const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2331, Evaluate Boolean Binary Tree. Leaves already hold true or false. An operator can only be worked out after both of its children, so visit the tree children first. Viewers play, pause, step or scrub, switch language, change speed and try random full trees with 2 to 5 leaves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 3, 0, 1, 1, 2, null, null, null, null, null, null, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3, null, null, 0, 1]] },
    ex1: { name: ["Chỉ có một lá", "Just one leaf"], input: [[0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const root = { v: r(0, 1) }, leaves = [root]; for (let k = r(1, 4); k--;) { const u = leaves.splice(r(0, leaves.length - 1), 1)[0]; u.v = r(2, 3); u.l = { v: r(0, 1) }; u.r = { v: r(0, 1) }; leaves.push(u.l, u.r); } const out = [], q = [root]; while (q.length) { const u = q.shift(); if (!u) { out.push(null); continue; } out.push(u.v); q.push(u.l || null, u.r || null); } while (out.at(-1) === null) out.pop(); return [out];
  },
  code: [
    "def evaluateTree(root):",
    "    if root.left is None:",
    "        return root.val == 1",
    "    left = evaluateTree(root.left)",
    "    right = evaluateTree(root.right)",
    "    if root.val == 2:",
    "        return left or right",
    "    return left and right",
  ],

  record([R]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const val = [R[0]], par = [-1], kid = [[]], q = [0]; let at = 1;
    while (q.length) { const u = q.shift(); for (let s = 0; s < 2 && at < R.length; s++) { const v = R[at++]; if (v === null || v === undefined) continue; kid[u].push(val.length); q.push(val.length); par.push(u); kid.push([]); val.push(v); } }
    const n = val.length, plain = Array(n); for (let i = n - 1; i >= 0; i--) plain[i] = kid[i].length ? (val[i] === 2 ? kid[i].some((k) => plain[k]) : kid[i].every((k) => plain[k])) : val[i] === 1;
    const order = [], go = (u) => { kid[u].forEach(go); order.push(u); }; go(0);
    const res = {}, V = (b) => (b ? "đúng" : "sai"), E = (b) => (b ? "true" : "false"), op = (u) => (val[u] === 2 ? "OR" : "AND"), leaves = order.filter((u) => !kid[u].length), flat = kid[0].length ? (val[0] === 2 ? leaves.some((u) => val[u]) : leaves.every((u) => val[u])) : val[0] === 1;
    push(0, ["Cây này là một biểu thức đúng, sai", "This tree is a true or false expression"], ["Lá mang 1 (đúng) hoặc 0 (sai). Nút trong là <b>OR</b> (số 2) hoặc <b>AND</b> (số 3) của hai con. Cả cây cho ra gì?", "A leaf holds 1 (true) or 0 (false). An inner node is the <b>OR</b> (number 2) or <b>AND</b> (number 3) of its two children. What does the whole tree give?"], { res: {} });
    push(0, [`Cả cây cho ra: ${V(plain[0])}`, `The whole tree gives ${E(plain[0])}`], ["Đáp án là giá trị ở <b>gốc</b>. Giờ xem vì sao.", "The answer is the value at the <b>root</b>. Now see why."], { res: { 0: plain[0] } });
    push(1, kid[0].length ? [`Gộp mọi lá bằng phép ${op(0)} ở gốc?`, `Join all leaves with the root's ${op(0)}?`] : ["Gốc cũng là lá", "The root is itself a leaf"], !kid[0].length ? ["Không có phép tính nào ở đây. Với cây lớn hơn thì gốc phải <b>chờ</b> các con.", "There is nothing to compute here. In a bigger tree the root has to <b>wait</b> for its children."] : flat !== plain[0] ? [`Sẽ ra <b>${V(flat)}</b>, mà đáp án là <b>${V(plain[0])}</b>. Các phép ở giữa cây bị bỏ qua.`, `That gives <b>${E(flat)}</b>, but the answer is <b>${E(plain[0])}</b>. The operators inside the tree were ignored.`] : [`Lần này tình cờ cũng ra ${V(flat)}, nhưng các phép ở giữa cây bị bỏ qua nên cách này không đúng.`, `It happens to give ${E(flat)} here too, but it ignores the operators inside the tree, so it is not right in general.`], { res: {}, flat: true });
    push(1, ["Con trước, cha sau", "Children first, then the parent"], ["Một nút chỉ tính được khi đã biết <b>cả hai con</b>. Mỗi con lại là một cây nhỏ hơn: tính <b>y như vậy</b>.", "A node can only be worked out once <b>both children</b> are known. Each child is a smaller tree: treat it <b>the same way</b>."], { res: {} });
    push(2, ["Bắt đầu gọi từ gốc", "Start by calling the root"], kid[0].length ? ["Gốc chưa tính được, nên gọi con trái, rồi con phải. Đi xuống tận lá.", "The root cannot be worked out yet, so it calls its left child, then its right child, all the way down to the leaves."] : ["Gốc không có con trái nên nó là lá.", "The root has no left child, so it is a leaf."], { res: {}, now: 0, lines: [0] });
    order.forEach((u) => { const k = kid[u]; res[u] = k.length ? (val[u] === 2 ? res[k[0]] || res[k[1]] : res[k[0]] && res[k[1]]) : val[u] === 1; push(2, k.length ? [`${V(res[k[0]])} ${op(u)} ${V(res[k[1]])} = ${V(res[u])}`, `${E(res[k[0]])} ${op(u)} ${E(res[k[1]])} = ${E(res[u])}`] : [`Lá ${val[u]}: ${V(res[u])}`, `Leaf ${val[u]}: ${E(res[u])}`], k.length ? (val[u] === 2 ? ["Cả hai con đã xong. OR đúng khi <b>ít nhất một</b> con đúng.", "Both children are done. OR is true when <b>at least one</b> child is true."] : ["Cả hai con đã xong. AND đúng khi <b>cả hai</b> con đều đúng.", "Both children are done. AND is true only when <b>both</b> children are true."]) : ["Không có con, trả lời ngay.", "It has no children, so it answers at once."], { res: { ...res }, now: u, lines: k.length ? (val[u] === 2 ? [3, 4, 5, 6] : [3, 4, 5, 7]) : [1, 2] }); });
    const answer = res[0]; if (answer !== plain[0]) throw new Error("recorded run differs from bottom-up evaluation");
    end([`Gốc cho ra <b>${V(answer)}</b>.`, `The root gives <b>${E(answer)}</b>.`], ["Mỗi nút tính đúng một lần: <b>O(n)</b> thời gian. Bộ nhớ là chiều cao của cây.", "Each node is worked out exactly once: <b>O(n)</b> time. The memory is the height of the tree."], ["Kết quả của cha cần kết quả của các con? Dùng <b>duyệt hậu thứ tự</b> (trái, phải, rồi tới mình).", "Does a parent need the results of its children? Use <b>post-order traversal</b> (left, right, then the node itself)."], { res: { ...res } });
    return { answer, steps, val, par, kid };
  },

  draw(st, g, { val, par, kid, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const w = (b) => g.t(b ? ["đúng", "true"] : ["sai", "false"]); y += 4;
    tree("n", par, (i) => { const c = st.res[i] === undefined ? (st.flat && !kid[i].length ? "g1" : "g0") : st.res[i] ? "g2" : "red"; return c + (i === st.now ? "!" : ""); }, { r: 20, size: 13, dy: 72, gap: 74, t: (i) => (kid[i].length ? (val[i] === 2 ? "OR" : "AND") : val[i]), sub: (i) => (st.res[i] === undefined ? "" : w(st.res[i])), e: (i) => (st.now !== undefined && par[i] === st.now ? "g1!" : "soft") });
    y += 4;
    if (st.done) ans(w(answer));
    g.text("floor", 0, y, "");
  },
};
