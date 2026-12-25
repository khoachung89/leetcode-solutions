const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2265, Count Nodes Equal to Average of Subtree. An average only needs a sum and a count, and both come up from the two children. So finish the children first, then add the node itself and compare. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 3, 4, 2, null, 3, null, null, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 8, 5, 0, 1, null, 6]] },
    ex1: { name: ["Cây là một đường thẳng", "The tree is a chain"], input: [[5, null, 5, null, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), v = arr(n, () => r(0, 9)), out = [v[0]]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(v[k++]); open++; } } } return [out];
  },
  code: [
    ["dfs(nút) trả về   (tổng, số nút)   của cây con;     nút rỗng: (0, 0)", "dfs(node) returns   (sum, count)   of its subtree;     empty node: (0, 0)"],
    ["    hỏi hai con trước:   (tổng trái, số trái),   (tổng phải, số phải)", "    ask both children first:   (left sum, left count),   (right sum, right count)"],
    ["    tổng = trái + phải + giá trị,     số = trái + phải + 1", "    sum = left + right + value,     count = left + right + 1"],
    ["    tổng / số làm tròn xuống = giá trị:     đếm += 1", "    sum / count rounded down = value:     answer += 1"],
    ["trả về đếm", "return answer"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, po = [], s2 = [0]; while (s2.length) { const u = s2.pop(); po.push(u); if (N[u].l >= 0) s2.push(N[u].l); if (N[u].r >= 0) s2.push(N[u].r); } po.reverse(); const S = Array(n).fill(0), C = Array(n).fill(0), ok = Array(n).fill(false); let a0 = 0; const T = []; po.forEach((u, z) => { S[u] = N[u].v; C[u] = 1; for (const k of [N[u].l, N[u].r]) if (k >= 0) { S[u] += S[k]; C[u] += C[k]; } ok[u] = Math.floor(S[u] / C[u]) === N[u].v; if (ok[u]) a0++; T.push([u, a0]); }); const answer = a0, sm = n <= 14 && D <= 6, wk = C.reduce((a, b) => a + b, 0);
    push(0, ["Nút bằng trung bình cây con của nó", "Nodes equal to their subtree average"], ["Trung bình tính trên <b>chính nút đó và mọi nút bên dưới</b>, làm tròn xuống. Có mấy nút như vậy?", "The average covers <b>the node and everything below it</b>, rounded down. How many nodes match?"], { k: 0 });
    push(0, [`Có ${num(answer)} nút`, `${numE(answer)} node${es(answer)}`], ["Lá nào cũng tính, vì trung bình của nó là <b>chính nó</b>.", "Every leaf counts, as its average is <b>itself</b>."], { k: n });
    push(1, ["Mỗi nút cộng lại cả cây con?", "Add up the whole subtree for each node?"], [`Phải thăm ${num(wk)} lượt nút cho ${num(n)} nút. Cây là đường thẳng 1.000 nút thì khoảng <b>500.000</b> lượt.`, `That is ${numE(wk)} visit${es(wk)} for ${numE(n)} node${es(n)}. A chain of 1,000 nodes takes about <b>500,000</b>.`], { k: 0 });
    push(2, ["Hai con báo lên tổng và số nút", "Children report sum and count"], ["Nút cha chỉ việc <b>cộng thêm chính mình</b>. Vì vậy phải xong hai con trước.", "The parent just <b>adds itself</b>. So both children must finish first."], { k: 0, lines: [0] });
    if (sm) T.forEach(([u, a], z) => push(2, [`Nút ${N[u].v}: ${S[u]} / ${C[u]} ${S[u] % C[u] ? "→" : "="} ${Math.floor(S[u] / C[u])}`, `Node ${N[u].v}: ${S[u]} / ${C[u]} ${S[u] % C[u] ? "→" : "="} ${Math.floor(S[u] / C[u])}`], ok[u] ? [`Đúng bằng ${N[u].v}: <b>đếm</b>. Tổng cộng ${a}.`, `Exactly ${N[u].v}: <b>count it</b>. That makes ${a}.`] : [`Khác ${N[u].v}: không đếm. Vẫn ${a}.`, `Not ${N[u].v}: do not count it. Still ${a}.`], { k: z + 1, u, lines: ok[u] ? [1, 2, 3] : [1, 2] })); else push(2, ["Đi từ dưới lên", "Work from the bottom up"], ["Mỗi nút chỉ xử lý một lần.", "Each node is handled once."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> nút.`, `<b>${numE(answer)}</b> node${es(answer)}.`], ["Mỗi nút một lần: <b>O(n)</b>.", "Each node once: <b>O(n)</b>."], ["Cần biết về cả cây con? <b>Để con báo lên</b>, cha chỉ gộp lại.", "Need facts about a whole subtree? <b>Let children report</b> and combine."], { k: n, lines: [4] });
    return { answer, steps, N: sm ? N : [], rk, po, S, C, ok, n, D, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, po, S, C, ok, n, D, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(52, (W - 16) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(10, Math.min(15, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 54, dn = new Set(po.slice(0, st.k)); N.forEach((t, i) => { if (t.p >= 0) { const up = st.u === t.p && dn.has(i), x1 = X(rk[t.p]), y1 = Y(t.d - 1), x2 = X(rk[i]), y2 = Y(t.d), L = Math.hypot(x2 - x1, y2 - y1), k = (r + 3) / L; if (up) g.line("e" + i, x2, y2, x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, { c: "g1", w: 3.2, arrow: true }); else g.line("e" + i, x1, y1, x2, y2, { c: "soft", w: 1.8 }); } }); N.forEach((t, i) => { const d = dn.has(i), cur = st.u === i; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.min(15, r + 2), bold: true, r, c: d ? (ok[i] ? "g2" : "red") : "g0", fill: "tint", on: cur }); if (d) g.box("s" + i, X(rk[i]), Y(t.d) + r + 11, Math.max(26, `${S[i]}/${C[i]}`.length * 7 + 6), 17, { t: `${S[i]}/${C[i]}`, size: 12, bold: true, r: 4, c: cur ? "g1" : "g3", fill: "solid", layer: 2 }); }); y = Y(D - 1) + r + 28; note("lg", ["dưới mỗi nút: tổng / số nút", "below each node: sum / count"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} nút`, `${outE} node${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
