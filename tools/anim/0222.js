const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 222, Count Complete Tree Nodes. Compare how deep the leftmost path goes in the two subtrees. Equal means the left one is full, unequal means the right one is, and a full tree is counted by formula, so half of the tree is settled at each step. Viewers play, pause, step or scrub, switch language, change speed and try random complete trees of 1 to 15 nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6]] },
    ex1: { name: ["Tầng cuối đầy", "A full last level"], input: [[1, 2, 3, 4, 5, 6, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 15), () => r(1, 9))];
  },
  code: [
    ["đếm = 0,     nút = gốc", "count = 0,     node = root"],
    ["khi còn nút:", "while there is a node:"],
    ["    T = độ sâu đi toàn sang trái từ con TRÁI,     P = từ con PHẢI", "    L = depth going only left from the LEFT child,     R = from the RIGHT child"],
    ["    T = P:     cây con trái đầy:     đếm += 2ᵀ,     sang phải", "    L = R:     the left subtree is full:     count += 2ᴸ,     go right"],
    ["    T > P:     cây con phải đầy:     đếm += 2ᴾ,     sang trái", "    L > R:     the right subtree is full:     count += 2ᴿ,     go left"],
    ["trả về đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ch = (i) => { const o = []; while (i < n) { o.push(i); i = 2 * i + 1; } return o; }, sb = (i) => { const o = [], q = [i]; while (q.length) { const v = q.pop(); if (v >= n) continue; o.push(v); q.push(2 * v + 1, 2 * v + 2); } return o; }, S = [], sm = n <= 15 && n > 0; let v = 0, c = 0, rd = 0; const C = []; while (v < n) { const lp = ch(2 * v + 1), rp = ch(2 * v + 2), eq = lp.length === rp.length, a = 2 ** (eq ? lp.length : rp.length), nw = sm ? [v, ...sb(eq ? 2 * v + 1 : 2 * v + 2)] : []; rd += lp.length + rp.length + 1; c += a; S.push({ v, lp: sm ? lp : [], rp: sm ? rp : [], T: lp.length, P: rp.length, eq, a, nw, bf: [...C], c }); C.push(...nw); v = eq ? 2 * v + 2 : 2 * v + 1; } const answer = c; if (c !== n) throw new Error("count"); const sp = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"], up = (k) => String(k).split("").map((d) => sp[+d]).join("");
    push(0, ["Cây hoàn chỉnh có bao nhiêu nút?", "How many nodes in a complete tree?"], ["Mọi tầng đều đầy, trừ <b>tầng cuối</b> được lấp dần từ trái sang. Đếm nhanh hơn việc đi qua từng nút.", "Every level is full except <b>the last</b>, which fills up from the left. Count faster than visiting every node."], {});
    push(0, [`Có ${num(n)} nút`, `There ${n === 1 ? "is" : "are"} ${numE(n)} node${es(n)}`], n ? ["Chỉ có tầng cuối là chưa biết.", "Only the last level is uncertain."] : ["Cây rỗng.", "The tree is empty."], { C: sm ? A.map((_, i) => i) : [] });
    push(1, ["Đi qua từng nút mà đếm?", "Visit every node and count?"], ["Đúng cho mọi cây, nhưng tốn <b>O(n)</b> và bỏ phí điều đã biết: một cây <b>đầy</b> có h tầng thì có đúng <b>2ʰ − 1</b> nút, khỏi cần đếm.", "Right for any tree, but <b>O(n)</b>, and it ignores what we know: a <b>full</b> tree with h levels has exactly <b>2ʰ − 1</b> nodes, no counting needed."], {});
    push(2, ["Luôn có một cây con đầy", "One subtree is always full"], ["Tầng cuối dừng ở <b>một</b> trong hai cây con, nên cây con kia chắc chắn đầy. Biết bên nào bằng cách so <b>độ sâu khi đi toàn sang trái</b>.", "The last level ends in <b>one</b> of the two subtrees, so the other is full. Which one shows from comparing <b>the depth going only left</b>."], { lines: [0] });
    if (sm) S.forEach((s) => { push(2, [`Ở nút ${s.v + 1}: trái ${s.T} tầng, phải ${s.P} tầng`, `At node ${s.v + 1}: left ${s.T} level${es(s.T)}, right ${s.P}`], s.eq ? (s.T ? ["Bằng nhau: tầng cuối đã <b>lan sang phải</b>, nên cây con trái đầy.", "Equal: the last level <b>reaches into the right</b> side, so the left subtree is full."] : ["Nút này không có con.", "This node has no children."]) : ["Bên trái sâu hơn: tầng cuối <b>dừng ở bên trái</b>, nên cây con phải đầy.", "The left is deeper: the last level <b>ends on the left</b>, so the right subtree is full."], { C: s.bf, v: s.v, lp: s.lp, rp: s.rp, ct: s.c - s.a, lines: [1, 2] }); push(2, [`Đếm ngay ${s.a} nút, tổng ${s.c}`, `Count ${s.a} node${es(s.a)} at once, ${s.c} so far`], [`Cây con ${s.eq ? "trái" : "phải"} có 2${up(s.eq ? s.T : s.P)} − 1 = ${s.a - 1} nút, thêm nút này là <b>2${up(s.eq ? s.T : s.P)} = ${s.a}</b>. Đi tiếp sang ${s.eq ? "phải" : "trái"}.`, `The ${s.eq ? "left" : "right"} subtree has 2${up(s.eq ? s.T : s.P)} − 1 = ${s.a - 1} node${es(s.a - 1)}, plus this one: <b>2${up(s.eq ? s.T : s.P)} = ${s.a}</b>. Go on to the ${s.eq ? "right" : "left"}.`], { C: s.bf, nw: s.nw, ct: s.c, lines: [1, s.eq ? 3 : 4] }); }); else push(2, n ? ["Mỗi bước xong một nửa cây", "Half the tree at each step"] : ["Không có nút nào", "No nodes at all"], [`${num(S.length)} bước.`, `${numE(S.length)} step${es(S.length)}.`], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(n)}</b> nút.`, `<b>${numE(n)}</b> node${es(n)}.`], [n > 7 ? `Chỉ xem đường đi dọc theo cây: <b>O(log² n)</b>.` : "Mỗi tầng đo độ sâu một lần: <b>O(log² n)</b>.", "One depth measurement per level: <b>O(log² n)</b>."], ["Cấu trúc có <b>phần đã biết chắc</b>? Tính phần đó bằng công thức, chỉ đi tiếp vào phần chưa rõ.", "Does part of the structure <b>have to be regular</b>? Count that by formula and walk only into the rest."], { C: sm ? A.map((_, i) => i) : [], ct: n, lines: [5] });
    return { answer, steps, n, sm, as: num(n), answer };
  },

  draw(st, g, { n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", n ? ["(cây quá lớn để vẽ)", "(tree too large to draw)"] : ["(cây rỗng)", "(empty tree)"]); else { const D = Math.floor(Math.log2(n)) + 1, last = 2 ** (D - 1), ww = Math.min(W - 6, Math.max(70, last * 62)), dp = (i) => Math.floor(Math.log2(i + 1)), X = (i) => { const d = dp(i), k = i + 1 - 2 ** d; return (W - ww) / 2 + ((k + 0.5) / 2 ** d) * ww; }, r = Math.min(17, ww / last / 2 - 2), dy = 56, y0 = y + r + 4, Y = (i) => y0 + dp(i) * dy, C = new Set(st.C || []), nw = new Set(st.nw || []), lp = new Set(st.lp || []), rp = new Set(st.rp || []); for (let i = 1; i < n; i++) { const p = (i - 1) >> 1, c = lp.has(i) ? "g0" : rp.has(i) ? "g1" : nw.has(i) && nw.has(p) ? "g2" : "soft"; g.line("e" + i, X(p), Y(p), X(i), Y(i), { c, w: lp.has(i) || rp.has(i) ? 4 : 1.8 }); } for (let i = 0; i < n; i++) { const c = nw.has(i) || C.has(i) ? "g2" : i === st.v ? "g3" : lp.has(i) ? "g0" : rp.has(i) ? "g1" : "soft"; g.box("n" + i, X(i), Y(i), 2 * r, 2 * r, { t: String(i + 1), size: Math.max(11, Math.min(15, r)), bold: true, r, c, fill: nw.has(i) || i === st.v ? "solid" : "tint", on: lp.has(i) || rp.has(i) }); } y = y0 + (D - 1) * dy + r + 8; note("ct", st.ct != null ? [`đã đếm: ${st.ct}`, `counted: ${st.ct}`] : [" ", " "], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
