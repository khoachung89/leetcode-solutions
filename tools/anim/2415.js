const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2415, Reverse Odd Levels of Binary Tree. Reversing a level swaps each node with its mirror image across the middle of the tree. Walk down in mirror pairs, and on odd levels let the two values trade places. Viewers play, pause, step or scrub, switch language, change speed and try random perfect trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 5, 8, 13, 21, 34]] },
    ex1: { name: ["Chỉ có ba nút", "Just three nodes"], input: [[7, 13, 11]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr([3, 7, 15, 7, 15][r(0, 4)], () => r(0, 30))];
  },
  code: [
    ["hàng đợi = [(gốc.trái,   gốc.phải,   tầng 1)]", "queue = [(root.left,   root.right,   level 1)]"],
    ["còn cặp (a, b, tầng):   lấy ra,   a rỗng thì bỏ qua", "while a pair (a, b, level) remains:   take it,   skip if a is empty"],
    ["    tầng lẻ:   đổi giá trị của a và b", "    odd level:   swap the values of a and b"],
    ["    thêm cặp (a.trái,   b.phải,   tầng + 1)          (hai cháu ngoài)", "    add the pair (a.left,   b.right,   level + 1)          (the outer two)"],
    ["    thêm cặp (a.phải,   b.trái,   tầng + 1)          (hai cháu trong)", "    add the pair (a.right,   b.left,   level + 1)          (the inner two)"],
    ["trả về gốc", "return root"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = L.length, V = [...L], at = L.map((_, i) => i), H = Math.log2(n + 1), T = [], q = n > 1 ? [[1, 2, 1]] : []; for (let h = 0; h < q.length; h++) { const [a, b, d] = q[h]; if (a >= n) continue; const sw = d % 2 === 1; if (sw) { [V[a], V[b]] = [V[b], V[a]]; [at[a], at[b]] = [at[b], at[a]]; } if (n <= 15) T.push({ a, b, d, sw, at: [...at] }); q.push([2 * a + 1, 2 * b + 2, d + 1], [2 * a + 2, 2 * b + 1, d + 1]); } const answer = V, sm = n <= 15, id = L.map((_, i) => i), odd = Math.floor(H / 2);
    push(0, ["Đảo ngược các tầng lẻ", "Reverse the odd levels"], ["Gốc là tầng 0. Hình dạng cây giữ nguyên, chỉ <b>giá trị ở tầng 1, 3, 5…</b> bị đảo thứ tự.", "The root is level 0. The shape stays; only the <b>values on levels 1, 3, 5…</b> reverse their order."], { at: id, lv: true });
    push(0, n === 1 ? ["Một nút thì không đổi gì", "A single node stays as it is"] : [`Có ${num(odd)} tầng bị đảo`, `${numE(odd)} level${es(odd)} reversed`], ["Các tầng chẵn giữ nguyên.", "Even levels stay as they are."], { at, lv: true });
    push(1, ["Gom cả tầng vào một danh sách?", "Collect a whole level in a list?"], ["Được, nhưng tầng cuối chứa <b>một nửa số nút</b>, nên phải cất rất nhiều.", "It works, but the last level holds <b>half of all nodes</b>, a lot to store."], { at: id, lv: true });
    push(2, ["Đảo tầng là soi gương", "Reversing is mirroring"], ["Nút thứ k từ trái đổi với nút thứ k từ phải: chúng là <b>ảnh gương</b> của nhau. Cứ đi xuống theo từng cặp gương.", "The k-th node from the left trades with the k-th from the right: <b>mirror images</b>. Walk down in mirror pairs."], { at: id, mid: true, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.sw ? [`Tầng ${t.d} lẻ: đổi ${num(L[t.at[t.b]])} và ${num(L[t.at[t.a]])}`, `Level ${t.d} is odd: swap ${numE(L[t.at[t.b]])} and ${numE(L[t.at[t.a]])}`] : [`Tầng ${t.d} chẵn: giữ nguyên`, `Level ${t.d} is even: leave it`], 2 * t.a + 1 < n ? ["Cháu ngoài ghép với cháu ngoài, <b>cháu trong với cháu trong</b>.", "Outer children pair up, and so do the <b>inner ones</b>."] : ["Đây là tầng cuối, không còn cặp nào bên dưới.", "This is the last level; no pairs below."], { at: t.at, p: [t.a, t.b], sw: t.sw, mid: true, lines: t.sw ? [1, 2, 3, 4] : [1, 3, 4] })); else push(2, ["Đi theo từng cặp gương", "Walk the mirror pairs"], ["Chỉ đổi giá trị ở tầng lẻ.", "Swap values on odd levels only."], { lines: [1, 2, 3, 4] });
    end(["Mọi tầng lẻ đã đảo.", "Every odd level is reversed."], ["Mỗi nút thuộc đúng một cặp: <b>O(n)</b>.", "Each node belongs to one pair: <b>O(n)</b>."], ["Cây đối xứng hay soi gương? Đi <b>hai nút cùng lúc</b>.", "Symmetry in a tree? Walk <b>two nodes at a time</b>."], { at, lv: true, lines: [5] });
    return { answer, steps, V0: L, n, sm, answer };
  },

  draw(st, g, { V0, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const H = Math.log2(n + 1), w = Math.min(W - 8, 420), r = Math.min(17, w / 2 ** (H - 1) / 2 - 1.5), dy = 50, y0 = y + r + 4, dp = (i) => Math.floor(Math.log2(i + 1)), X = (i) => { const d = dp(i), k = i + 1 - 2 ** d; return W / 2 - w / 2 + ((k + 0.5) * w) / 2 ** d; }, Y = (i) => y0 + dp(i) * dy; if (st.mid && n > 1) g.line("mid", W / 2, y0 + r + 3, W / 2, Y(n - 1) + r, { c: "soft", w: 1.4, dash: true }); for (let i = 1; i < n; i++) { const p = (i - 1) >> 1; g.line("e" + i, X(p), Y(p), X(i), Y(i), { c: "line", w: 1.8 }); } const P = st.p || []; for (let i = 0; i < n; i++) { const o = st.at[i], odd = dp(i) % 2 === 1, on = P.includes(i); g.box("n" + o, X(i), Y(i), 2 * r, 2 * r, { t: String(V0[o]), size: Math.min(15, r + 0.5), bold: true, r, c: on ? (st.sw ? "g1" : "g0") : odd ? (st.at[i] !== i ? "g2" : "g3") : "soft", fill: odd || on ? "tint" : "pane", on }); } if (P.length && st.sw) g.line("sw", X(P[0]) + r + 2, Y(P[0]), X(P[1]) - r - 2, Y(P[1]), { c: "g1", w: 2, dash: true, layer: 0 }); y = Y(n - 1) + r + 8; note("lg", ["tím: tầng lẻ, xanh lá: đã đổi chỗ", "purple: odd levels, green: already moved"], { size: 12.5 }); }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
