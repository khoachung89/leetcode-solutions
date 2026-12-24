const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3864, Minimum Cost to Partition a Binary String. Pieces can only be cut exactly in half, so all possible pieces form one fixed halving tree, and each piece simply takes the cheaper of staying whole or adding up its two halves. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a divide and conquer tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["10010000", 1, 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1010", 2, 1] },
    odd: { name: ["Độ dài lẻ", "Odd length"], input: ["110", 1, 1] },
  },
  random() {
    const n = [6, 8, 8, 12][Math.floor(Math.random() * 4)];
    return [Array.from({ length: n }, () => +(Math.random() < .35)).join(""), 1 + Math.floor(Math.random() * 3), 1 + Math.floor(Math.random() * 12)];
  },
  code: [
    ["ones[i] = số chữ số 1 trong s[0:i]", "ones[i] = number of 1s in s[0:i]"],
    "def best(lo, length):",
    "    x = ones[lo + length] - ones[lo]",
    ["    keep = flatCost nếu x == 0", "    keep = flatCost if x == 0"],
    ["           ngược lại length * x * encCost", "           else length * x * encCost"],
    ["    if length lẻ: return keep", "    if length is odd: return keep"],
    ["    return min(keep, best(nửa trái) + best(nửa phải))", "    return min(keep, best(left half) + best(right half))"],
    "return best(0, n)",
  ],

  record([s, enc, flat]) {
    const n = s.length, steps = [], pic = n <= 12, ones = [0], num = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ","); for (const c of s) ones.push(ones.at(-1) + (c === "1")); const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    const nodes = [], mk = (lo, len, lv) => { const x = ones[lo + len] - ones[lo], e = { id: nodes.length, lo, len, lv, x, keep: x ? len * x * enc : flat }; nodes.push(e); if (len % 2 === 0) { e.a = mk(lo, len / 2, lv + 1); e.b = mk(lo + len / 2, len / 2, lv + 1); e.two = e.a.best + e.b.best; e.lazy2 = e.a.keep + e.b.keep; } e.best = e.two === undefined ? e.keep : Math.min(e.keep, e.two); e.cut = e.two < e.keep; e.lazy = e.two !== undefined && e.lazy2 < e.keep ? e.a.lazy + e.b.lazy : e.keep; return e; }, root = mk(0, n, 0), answer = root.best;
    const leaves = (e, f) => f(e) ? [...leaves(e.a, f), ...leaves(e.b, f)] : [[e.lo, e.len, e.keep]], fin = leaves(root, (e) => e.cut), lazy = leaves(root, (e) => e.a && e.lazy2 < e.keep), sub = (e) => s.slice(e.lo, e.lo + e.len), show = (f, E) => f.length > 6 ? E ? `${f.length} pieces` : `${f.length} đoạn` : f.map((p) => s.slice(p[0], p[0] + p[1])).join(" | ");
    if (n <= 12) { const all = (lo, len) => { const x = [...s.slice(lo, lo + len)].filter((c) => c === "1").length, own = [x ? len * x * enc : flat]; return len % 2 ? own : [...own, ...all(lo, len / 2).flatMap((p) => all(lo + len / 2, len / 2).map((q) => p + q))]; }; if (Math.min(...all(0, n)) !== answer) throw new Error("the halving tree differs from trying every cut"); }
    const bad = root.lazy !== answer, end = { seg: fin };

    push(0, ["Giữ nguyên hay cắt đôi?", "Keep it whole or halve it?"], [`Đoạn <b>không có số 1</b> tốn ${num(flat)}. Đoạn có số 1 tốn <b>độ dài × số lượng 1 × ${num(enc)}</b>. Đoạn dài chẵn được cắt thành hai nửa bằng nhau, và cắt tiếp nữa.`, `A piece with <b>no 1</b> costs ${numE(flat)}. A piece with 1s costs <b>length × number of 1s × ${numE(enc)}</b>. A piece of even length may be cut into equal halves, again and again.`]);
    push(0, ["Tổng chi phí nhỏ nhất", "The least total cost"], [`Tốt nhất ở đây là <b>${show(fin)}</b>, tổng <b>${num(answer)}</b>. Để nguyên cả chuỗi thì tốn ${num(root.keep)}.`, `The best here is <b>${show(fin, 1)}</b>, costing <b>${numE(answer)}</b>. The whole string uncut costs ${numE(root.keep)}.`], end);
    push(1, ["Cắt khi thấy lợi ngay?", "Cut only when it pays at once?"], bad ? [`Chỉ cắt khi hai nửa <b>rẻ hơn ngay lập tức</b> thì dừng ở ${num(root.lazy)}. Nhưng có lúc cắt lần đầu thấy lỗ, <b>cắt tiếp</b> mới lời: chỉ tốn <b>${num(answer)}</b>.`, `Cutting only when the halves are <b>cheaper right away</b> stops at ${numE(root.lazy)}. But sometimes the first cut looks bad and only <b>the next one</b> pays: just <b>${numE(answer)}</b>.`] : [`Chỉ cắt khi hai nửa rẻ hơn ngay lập tức. Ở đây tình cờ ra đúng ${num(answer)}, nhưng có lúc cắt lần đầu thấy lỗ, cắt tiếp mới lời.`, `Cut only when the halves are cheaper right away. Here that happens to give ${numE(answer)}, but sometimes the first cut looks bad and only the next one pays.`], { seg: lazy, bad });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], ["Mỗi đoạn cắt hay không cắt: số cách tăng cực nhanh. Chuỗi dài 64 đã có hơn <b>200 tỉ</b> cách.", "Each piece is cut or not, so the ways explode. A string of length 64 already has over <b>200 billion</b>."]);
    push(2, ["Chỉ có một cây chia đôi", "There is only one halving tree"], ["Luôn cắt <b>đúng giữa</b>, nên các đoạn có thể xuất hiện đã cố định thành một cây. Hai nửa <b>không ảnh hưởng nhau</b>, nên mỗi đoạn chỉ cần biết giá tốt nhất của nó.", "Cuts are always <b>in the middle</b>, so the possible pieces form one fixed tree. The halves <b>do not affect each other</b>, so each piece only needs its own best price."], { tree: true, done: [], lines: [0, 1] });
    if (pic) { const small = nodes.filter((e) => !e.a), done = small.map((e) => e.id); push(2, ["Bắt đầu từ các đoạn nhỏ nhất", "Start with the smallest pieces"], [`Đoạn dài ${small[0].len} không cắt được nữa. Có số 1 thì tốn ${small[0].len > 1 ? `${small[0].len} × số lượng 1 × ${enc}` : enc}, không có thì tốn ${flat}.`, `A piece of length ${small[0].len} cannot be cut. With 1s it costs ${small[0].len > 1 ? `${small[0].len} × number of 1s × ${enc}` : enc}, without them ${flat}.`], { tree: true, done: [...done], fresh: done, lines: [2, 3, 4, 5] });
      for (const e of nodes.filter((e) => e.a).sort((p, q) => q.lv - p.lv || p.lo - q.lo)) { done.push(e.id); push(2, e.cut ? [`${sub(e)}: cắt, còn ${e.best}`, `${sub(e)}: cut, down to ${e.best}`] : [`${sub(e)}: giữ nguyên, ${e.best}`, `${sub(e)}: keep whole, ${e.best}`], [`Giữ nguyên: ${e.x ? `${e.len} × ${e.x} × ${enc} = ${e.keep}` : `không có số 1, tốn ${flat}`}. Cắt đôi: ${e.a.best} + ${e.b.best} = ${e.two}. Lấy số nhỏ hơn: <b>${e.best}</b>.`, `Whole: ${e.x ? `${e.len} × ${e.x} × ${enc} = ${e.keep}` : `no 1s, so ${flat}`}. Halved: ${e.a.best} + ${e.b.best} = ${e.two}. Take the smaller: <b>${e.best}</b>.`], { tree: true, done: [...done], cur: e.id, lines: [2, e.x ? 4 : 3, 6] }); } }
    push(3, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], [`Đi từ trên xuống theo các chỗ đã chọn cắt: <b>${show(fin)}</b>.`, `Follow the chosen cuts from the top down: <b>${show(fin, 1)}</b>.`], { ...end, tree: true, done: nodes.map((e) => e.id), lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Cây có nhiều nhất 2n − 1 đoạn, mỗi đoạn một phép so: <b>O(n)</b>. Đếm sẵn số lượng 1 cộng dồn để biết giá ngay. Bộ nhớ O(n).", "The tree has at most 2n − 1 pieces with one comparison each: <b>O(n)</b>. Running counts of 1s give each price at once. Memory is O(n)."], { ...end, tree: true, done: nodes.map((e) => e.id) });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi hai phần không ảnh hưởng nhau, hãy <b>giải từng phần cho xong</b> rồi mới so “giữ” với “cắt”. Đừng quyết định chỉ vì bước đầu thấy lỗ.", "When two parts do not affect each other, <b>solve each fully</b> before comparing “keep” with “cut”. Do not decide just because the first step looks bad."], { ...end, tree: true, done: nodes.map((e) => e.id) });
    return { s, n, enc, flat, nodes: pic ? nodes.map(({ id, lo, len, lv, best, cut, a, b }) => ({ id, lo, len, lv, best, cut, kids: a ? [a.id, b.id] : [] })) : [], pic, answer, steps };
  },

  draw(st, g, { s, n, nodes, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`chuỗi dài ${n}`, `a string of length ${n}`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const a = Math.min(side ? 74 : 48, (W - 6) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * a, mid = (lo, len) => (X(lo) + X(lo + len - 1)) / 2, L = Math.max(...nodes.map((e) => e.lv)), y0 = 92, dy = 44, small = { size: side ? 14 : 12.5, c: "soft" };
    (st.seg || []).forEach(([lo, len, c], z) => { const col = st.bad ? "red" : "g2"; g.box("sg" + lo + "-" + len, mid(lo, len), 26, len * a - 3, 42, { c: col, fill: "tint", r: 8, layer: 0 }); if (!st.tree) g.text("sc" + lo + "-" + len, mid(lo, len), 62, c, { size: Math.min(16, len * a * .5), bold: true, c: col }); });
    [...s].forEach((ch, i) => g.box("s" + i, X(i), 26, a - 9, 30, { t: ch, size: Math.min(18, a * .6), bold: ch === "1", r: 6, c: ch === "1" ? "g3" : "g0", fill: ch === "1" ? "solid" : "pane" }));
    if (st.tree) nodes.forEach((e) => { const x = mid(e.lo, e.len), y = y0 + e.lv * dy, on = st.done.includes(e.id), cur = st.cur === e.id, kid = st.cur !== undefined && nodes[st.cur].kids.includes(e.id), pick = st.seg?.some((q) => q[0] === e.lo && q[1] === e.len), c = pick ? "g2" : cur ? "g1" : on ? e.cut ? "g1" : "g0" : "line"; e.kids.forEach((k) => { const q = nodes[k]; g.line("k" + k, x, y + 14, mid(q.lo, q.len), y + dy - 14, { c: on && e.cut ? "g1" : "line", w: on && e.cut ? 3 : 1.5, layer: 0 }); }); const w = Math.max(a - 7, Math.min(e.len * a - 8, side ? 150 : 110)); g.box("t" + e.id, x, y, w, 28, { t: on ? e.best : "?", size: Math.min(16, w * 1.6 / String(on ? e.best : "?").length), bold: on, r: 7, c, fill: pick || cur ? "solid" : on && (kid || st.fresh?.includes(e.id)) ? "tint" : on && e.cut ? "tint" : "pane" }); });
    g.text("cap", W / 2, st.tree ? 64 : 100, st.tree ? ["trong ô: giá tốt nhất; cam: nên cắt", "in boxes: best price; orange: better cut"] : st.seg ? ["bên dưới: giá của từng đoạn", "below: the price of each piece"] : ["chuỗi ban đầu", "the starting string"], small);
    g.text("floor", 0, y0 + L * dy + 22, "");
  },
};
