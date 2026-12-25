const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1339, Maximum Product of Splitted Binary Tree. Cutting above a node leaves its subtree on one side and the rest on the other. So once every subtree sum is known, each cut is one multiplication. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 9, 3, null, 1, 4, 8, null, null, null, null, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6]] },
    ex1: { name: ["Một hàng dọc", "A single line"], input: [[1, null, 2, null, 3, null, 4, null, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 9), out = [r(1, 9)]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(r(1, 9)); k++; open++; } } } return [out];
  },
  code: [
    ["đi từ dưới lên:     tổng[nút] = giá trị + tổng[con trái] + tổng[con phải]", "from the bottom up:     sum[node] = value + sum[left child] + sum[right child]"],
    ["cả = tổng[gốc],     lớn nhất = 0", "all = sum[root],     best = 0"],
    ["mỗi nút trừ gốc          (cắt cạnh ngay trên nó):", "each node but the root          (cut the edge just above it):"],
    ["    lớn nhất = max(lớn nhất, tổng[nút] · (cả − tổng[nút]))", "    best = max(best, sum[node] · (all − sum[node]))"],
    ["trả về lớn nhất mod 1000000007          (chỉ chia lấy dư ở cuối)", "return best mod 1000000007          (take the remainder only at the end)"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, S = N.map((t) => t.v); for (let i = n - 1; i > 0; i--) S[N[i].p] += S[i]; const all = S[0]; let b = -1, bi = 1; for (let i = 1; i < n; i++) { const p = S[i] * (all - S[i]); if (p > b) { b = p; bi = i; } } const answer = b % 1000000007, sm = n <= 11 && D <= 6 && all < 1000, sub = (u) => { const o = [u]; for (let i = 0; i < o.length; i++) { if (N[o[i]].l >= 0) o.push(N[o[i]].l); if (N[o[i]].r >= 0) o.push(N[o[i]].r); } return o; };
    push(0, ["Cắt một cạnh, nhân hai tổng", "Cut one edge, multiply the two sums"], ["Cắt đúng một cạnh thì cây thành hai phần. Lấy <b>tổng phần này nhân tổng phần kia</b>, làm sao cho lớn nhất?", "Cutting one edge splits the tree in two. Multiply <b>one part's sum by the other's</b>. How large can it get?"], { k: -1 });
    push(0, [`Lớn nhất ${num(b)}`, `${numE(b)} at most`], [`${num(S[bi])} · ${num(all - S[bi])} = ${num(b)}.${b > 1000000006 ? ` Trả về phần dư ${num(answer)}.` : ""}`, `${numE(S[bi])} · ${numE(all - S[bi])} = ${numE(b)}.${b > 1000000006 ? ` Return the remainder ${numE(answer)}.` : ""}`], { k: -1, cu: bi, sb: sm ? sub(bi) : [] });
    push(1, ["Cắt thử từng cạnh rồi cộng lại cả cây?", "Cut each edge and add up the whole tree again?"], [`${num(n - 1)} cạnh, mỗi lần lại đi qua ${num(n)} nút. Với 50.000 nút là <b>2,5 tỉ</b> bước.`, `${numE(n - 1)} edge${es(n - 1)}, each time visiting ${numE(n)} nodes. With 50,000 nodes that is <b>2.5 billion</b> steps.`], { k: -1 });
    push(2, ["Cắt trên một nút thì phần dưới là cây con của nó", "Cut above a node: below is its subtree"], ["Phần còn lại = <b>cả cây − cây con</b>. Vậy chỉ cần biết tổng của mọi cây con.", "The rest = <b>whole tree − subtree</b>. So we only need every subtree's sum."], { k: -1, cu: bi, sb: sm ? sub(bi) : [], lines: [0] });
    if (sm) for (let d = D - 1; d >= 0; d--) { const lv = N.map((t, i) => i).filter((i) => N[i].d === d), ex = lv.find((i) => N[i].l >= 0 || N[i].r >= 0); push(2, d ? [`Tổng cây con, tầng ${d + 1}`, `Subtree sums, level ${d + 1}`] : [`Cả cây: ${all}`, `The whole tree: ${all}`], ex == null ? ["Lá thì tổng là chính nó.", "A leaf's sum is its own value."] : [`Ví dụ nút ${N[ex].v}: ${[N[ex].v, ...[N[ex].l, N[ex].r].filter((x) => x >= 0).map((x) => S[x])].join(" + ")} = <b>${S[ex]}</b>.`, `For node ${N[ex].v}: ${[N[ex].v, ...[N[ex].l, N[ex].r].filter((x) => x >= 0).map((x) => S[x])].join(" + ")} = <b>${S[ex]}</b>.`], { k: d, lines: d ? [0] : [0, 1] }); }
    if (sm) { let m = -1; for (let i = 1; i < n; i++) { const p = S[i] * (all - S[i]), up = p > m; if (up) m = p; push(2, [`${S[i]} · ${all - S[i]} = ${p}`, `${S[i]} · ${all - S[i]} = ${p}`], up ? [`Cắt ngay trên nút ${N[i].v}. <b>Tốt nhất</b> từ đầu tới giờ.`, `Cut just above node ${N[i].v}. The <b>best</b> so far.`] : [`Cắt ngay trên nút ${N[i].v}. Không hơn ${m}.`, `Cut just above node ${N[i].v}. No better than ${m}.`], { k: 0, cu: i, sb: sub(i), m, pr: [S[i], all - S[i]], lines: [2, 3] }); } } else push(2, ["Mỗi cạnh một phép nhân", "One multiplication per edge"], ["So các tích thật, chỉ lấy dư ở cuối.", "Compare the true products and take the remainder last."], { k: 0, lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Một lượt tính tổng, một lượt nhân: <b>O(n)</b>.", "One pass for sums, one for products: <b>O(n)</b>."], ["So sánh <b>số thật</b> rồi mới lấy dư. Số lớn lấy dư xong có thể thành nhỏ.", "Compare <b>true values</b> before taking remainders. A large number may become small."], { k: 0, cu: bi, sb: sm ? sub(bi) : [], lines: [4] });
    return { answer, steps, N: sm ? N : [], rk, S: sm ? S : [], n, D, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, S, n, D, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(54, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(16, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 58, sb = new Set(st.sb || []), bad = st.cu != null; N.forEach((t, i) => { if (t.p >= 0) { const cu = st.cu === i, x1 = X(rk[t.p]), y1 = Y(t.d - 1), x2 = X(rk[i]), y2 = Y(t.d); g.line("e" + i, x1, y1, x2, y2, { c: cu ? "red" : !bad ? "soft" : sb.has(i) ? "g1" : "g0", w: cu ? 3 : 2.2, dash: cu }); } }); N.forEach((t, i) => { const sh = st.k >= 0 && t.d >= st.k, nw = !bad && t.d === st.k; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: 15.5, bold: true, r, c: bad && sb.has(i) ? "g1" : "g0", fill: "tint", on: st.cu === i || nw }); if (sh) { const q = String(S[i]); g.box("s" + i, X(rk[i]), Y(t.d) + r + 11, q.length * 7.6 + 9, 18, { t: q, size: 12.5, bold: true, r: 5, c: st.cu === i ? "g1" : nw ? "g3" : "soft", fill: "solid", layer: 2 }); } }); y = Y(D - 1) + r + 26; if (st.k >= 0 && !bad) note("lg", ["nhãn dưới nút: tổng cây con", "label: subtree sum"], { size: 13 }); if (st.pr) chips("p", [`${st.pr[0]} · ${st.pr[1]} = ${st.pr[0] * st.pr[1]}`, g.t(["tốt nhất ", "best "]) + st.m], (v, i) => (i ? "g2" : "g3"), { size: 14.5, h: 28 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
