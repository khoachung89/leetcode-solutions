const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 894, All Possible Full Binary Trees. Take off the root and two smaller trees of the same kind remain. So try every way to share the other nodes, both sides odd, and join every left tree with every right one. Viewers play, pause, step or scrub, switch language, change speed and try random small numbers of nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["Số chẵn", "An even number"], input: [4] },
    ex2: { name: ["Chín nút", "Nine nodes"], input: [9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 11)];
  },
  code: [
    ["cây(1) = một nút đơn,     n chẵn thì không có cây nào", "trees(1) = a single node,     none if n is even"],
    ["với mỗi cỡ k = 3, 5, …, n:", "for each size k = 3, 5, …, n:"],
    ["    với mỗi số nút lẻ bên trái t = 1, 3, …, k − 2:", "    for each odd left size t = 1, 3, …, k − 2:"],
    ["        ghép mọi cây(t) với mọi cây(k − 1 − t) dưới một gốc mới", "        join every trees(t) with every trees(k − 1 − t) under a new root"],
    ["trả về cây(n)", "return trees(n)"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = { 1: [{ l: null, r: null, s: 1, t: 0 }] }; for (let k = 3; k <= n; k += 2) { M[k] = []; for (let t = 1; t < k - 1; t += 2) for (const l of M[t]) for (const r of M[k - 1 - t]) M[k].push({ l, r, s: k, t }); } const F = n % 2 ? M[n] : [], ser = (T) => { const o = [], q = [T]; for (let i = 0; i < q.length; i++) { const x = q[i]; o.push(x ? 0 : null); if (x) q.push(x.l, x.r); } while (o.at(-1) === null) o.pop(); return o; }, answer = F.map(ser), m = answer.length, lay = (T) => { const N = []; let c = 0; const go = (x, d, p, sd) => { if (!x) return -1; const id = N.length; N.push([0, d, p, sd]); const s = sd < 0 ? [1, 2] : [sd, sd]; go(x.l, d + 1, id, sd < 0 ? 1 : sd); N[id][0] = c++; go(x.r, d + 1, id, sd < 0 ? 2 : sd); return id; }; go(T, 0, -1, -1); return N; }, G = {}, sm = n <= 9; for (let k = 1; k <= Math.min(n, 9); k += 2) G[k] = M[k].map((T) => ({ t: T.t, N: lay(T) })); const hf = Math.floor((n - 1) / 2);
    push(0, [`Mọi cây đầy đủ có ${num(n)} nút`, `All full trees with ${numE(n)} node${es(n)}`], ["Đầy đủ ở đây nghĩa là mỗi nút có <b>0 hoặc đúng 2 con</b>. Mọi nút mang giá trị 0. Liệt kê mọi hình dạng.", "Full means every node has <b>0 or exactly 2 children</b>. All values are 0. List every shape."], sm && n % 2 ? { k: n, one: 1 } : {});
    push(0, m ? [`Có ${num(m)} cây`, `There ${m === 1 ? "is 1 tree" : `are ${numE(m)} trees`}`] : ["Không có cây nào", "There are none"], [m ? "Thứ tự nào cũng được." : "Mỗi lần gắn con là thêm 2 nút, nên số nút luôn lẻ.", m ? "Any order will do." : "Children come two at a time, so the number of nodes is always odd."], sm && m ? { k: n } : {});
    push(1, ["Sinh mọi cây rồi lọc?", "Make all trees and filter?"], ["Số hình dạng cây tăng cực nhanh, mà <b>hầu hết đều bị loại</b>. 19 nút đã có hơn 1,7 tỉ hình dạng.", "The number of tree shapes explodes, and <b>nearly all get thrown away</b>. With 19 nodes there are over 1.7 billion."], sm && n % 2 ? { k: n, one: 1 } : {});
    push(2, ["Bỏ gốc ra thì còn gì?", "What remains without the root?"], ["Còn <b>hai cây đầy đủ nhỏ hơn</b>, mỗi cây có số nút lẻ. Vậy chia số nút còn lại cho hai bên theo mọi cách, rồi ghép <b>mỗi cây trái với mỗi cây phải</b>.", "<b>Two smaller full trees</b>, each with an odd number of nodes. So share the other nodes in every way and join <b>each left tree with each right one</b>."], sm && n % 2 ? { k: n, one: 1 } : {});
    if (sm && n % 2) { push(2, ["1 nút: một cây", "1 node: one tree"], ["Đây là viên gạch nhỏ nhất.", "The smallest building block."], { k: 1, lines: [0] }); for (let k = 3; k < n; k += 2) push(2, [`${k} nút: ${M[k].length} cây`, `${k} nodes: ${M[k].length} tree${es(M[k].length)}`], [`Các cách chia: ${Array.from({ length: (k - 1) / 2 }, (_, i) => `${2 * i + 1} + ${k - 2 - 2 * i}`).join(", ")}. Nhớ lại để dùng tiếp.`, `The splits: ${Array.from({ length: (k - 1) / 2 }, (_, i) => `${2 * i + 1} + ${k - 2 - 2 * i}`).join(", ")}. Keep them for later.`], { k, lines: [1, 2, 3] }); if (n > 1) for (let t = 1; t < n - 1; t += 2) { const a = M[t].length, b = M[n - 1 - t].length; push(2, [`${n} nút, chia ${t} + ${n - 1 - t}: ${a * b} cây`, `${n} nodes, split ${t} + ${n - 1 - t}: ${a * b} tree${es(a * b)}`], [`${a} cây bên trái × ${b} cây bên phải = <b>${a * b}</b>.`, `${a} on the left × ${b} on the right = <b>${a * b}</b>.`], { k: n, u: t, lines: [1, 2, 3] }); } } else push(2, n % 2 ? ["Xây từ cỡ nhỏ lên", "Build from small sizes up"] : ["Số chẵn: xong luôn", "Even: done at once"], [n % 2 ? `Cỡ 1, 3, 5, … tới ${num(n)}.` : "Trả về danh sách rỗng.", n % 2 ? `Sizes 1, 3, 5, … up to ${numE(n)}.` : "Return an empty list."], { lines: n % 2 ? [1, 2, 3] : [0] });
    end([m ? `Có <b>${num(m)}</b> cây.` : "Không có cây nào: <b>[]</b>.", m ? `There ${m === 1 ? "is" : "are"} <b>${numE(m)}</b> tree${es(m)}.` : "None: <b>[]</b>."], ["Tỉ lệ với số cây sinh ra, vì mỗi cây chỉ cần <b>thêm một gốc</b> và dùng lại hai cây con.", "In line with the number of trees made: each needs just <b>one new root</b> and reuses two subtrees."], ["Liệt kê cây? <b>Bỏ gốc, chia hai bên, ghép mọi cặp</b>, và nhớ kết quả theo cỡ.", "Listing trees? <b>Remove the root, split, join all pairs</b>, and remember results by size."], sm && m ? { k: n } : {});
    return { answer, steps, G: sm ? G : {}, n, sm, m, out: num(m), outE: numE(m), answer };
  },

  draw(st, g, { G, n, sm, m, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!st.k) note("bb", !sm && n % 2 ? [`(${out} cây, quá nhiều để vẽ)`, `(${outE} trees, too many to draw)`] : ["(không có cây nào)", "(no trees)"]); else { const T = st.one ? G[st.k].slice(0, 1) : G[st.k], k = st.k, big = T.length === 1, u = big ? Math.min(34, (W - 40) / k) : k === 5 ? 22 : k === 7 ? 13 : 9, r = big ? 13 : k === 5 ? 9 : k === 7 ? 6 : 4.2, dy = big ? 40 : k === 5 ? 34 : k === 7 ? 25 : 17, D = (t) => Math.max(...t.N.map((q) => q[1])), H = Math.max(...T.map(D)) * dy + 2 * r, w = k * u + (big ? 0 : 14), pr = Math.max(1, Math.min(T.length, Math.floor(W / w))), rows = Math.ceil(T.length / pr), y0 = y + 6; T.forEach((t, i) => { const rr = Math.floor(i / pr), c = i % pr, inR = Math.min(pr, T.length - rr * pr), cx = W / 2 + (c - (inR - 1) / 2) * w, top = y0 + rr * (H + 20) + r, X = (q) => cx + (q[0] - (k - 1) / 2) * u, Y = (q) => top + q[1] * dy, on = st.u == null || st.u === t.t, past = st.u != null && t.t < st.u, C = (q) => (!on && !past ? "line" : q[3] < 0 ? "soft" : q[3] === 1 ? "g0" : "g1"); if (st.u != null && on) g.box("fr" + i, cx, top - r + H / 2, w - 4, H + 12, { r: 8, c: "g2", fill: "pane", layer: 0 }); t.N.forEach((q, j) => { if (q[2] >= 0) { const p = t.N[q[2]]; g.line("e" + i + "_" + j, X(p), Y(p), X(q), Y(q), { c: C(q), w: big ? 2.2 : 1.6, layer: 0 }); } }); t.N.forEach((q, j) => g.box("n" + i + "_" + j, X(q), Y(q), 2 * r, 2 * r, { t: r >= 9 ? "0" : "", size: r >= 13 ? 14 : 11, bold: true, r, c: C(q), fill: q[3] < 0 ? "tint" : r < 7 && (on || past) ? "solid" : "tint", layer: 1 })); }); y = y0 + rows * (H + 20) - 4; if (k > 1) note("lg", ["xanh: cây con trái, cam: cây con phải", "blue: left subtree, orange: right subtree"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} cây`, `${outE} tree${m === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
