const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1202, Smallest String With Swaps. Positions joined by swaps, even through others, can trade letters freely. So find the connected groups and put each group's letters in sorted order into its own positions. Viewers play, pause, step or scrub, switch language, change speed and try random letters and allowed swaps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["febcad", [[0, 3], [3, 4], [1, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["dcab", [[0, 3], [1, 2], [0, 2]]] },
    ex1: { name: ["Không có cặp nào", "No pairs"], input: ["zyx", []] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [Array.from({ length: n }, () => "abcdef"[r(0, 5)]).join(""), arr(r(0, 6), () => [r(0, n - 1), r(0, n - 1)])];
  },
  code: [
    ["mỗi vị trí là một nhóm riêng", "every position starts as its own group"],
    ["với mỗi cặp (a, b):     gộp nhóm của a và nhóm của b", "for each pair (a, b):     merge the groups of a and b"],
    ["với mỗi nhóm:", "for each group:"],
    ["    sắp xếp các chữ trong nhóm", "    sort the letters of the group"],
    ["    đặt lần lượt vào các vị trí của nhóm,     từ trái sang phải", "    put them into the group's positions,     from left to right"],
  ],

  record([s, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, P = Array.from({ length: n }, (_, i) => i), F = (x) => { while (P[x] !== x) { P[x] = P[P[x]]; x = P[x]; } return x; }, T = [], snap = () => P.map((_, i) => F(i)); E.forEach(([a, b], e) => { const x = F(a), y = F(b); if (x !== y) P[Math.max(x, y)] = Math.min(x, y); if (e < 12) T.push({ e, a, b, m: x !== y, R: snap() }); }); const R = snap(), gs = {}; R.forEach((q, i) => (gs[q] = gs[q] || []).push(i)); const GL = Object.values(gs), pos = Array.from({ length: n }, (_, i) => i), res = [...s], ST = []; GL.forEach((I) => { const o = [...I].sort((a, b) => (s[a] < s[b] ? -1 : s[a] > s[b] ? 1 : a - b)); o.forEach((from, z) => { pos[from] = I[z]; res[I[z]] = s[from]; }); if (I.length > 1) ST.push({ I, pos: [...pos], from: I.map((i) => s[i]).join(""), to: o.map((i) => s[i]).join("") }); }); const answer = res.join(""), sm = n <= 10 && E.length <= 10, gr = [...s]; E.forEach(([a, b]) => { const i = Math.min(a, b), j = Math.max(a, b); if (gr[j] < gr[i]) [gr[i], gr[j]] = [gr[j], gr[i]]; }); const g1 = gr.join(""), id = Array.from({ length: n }, (_, i) => i), q = (x) => (x.length > 14 ? x.slice(0, 13) + "…" : x);
    push(0, ["Đổi chỗ để được chuỗi nhỏ nhất", "Swap to get the smallest string"], ["Mỗi cung là một cặp vị trí được phép đổi chữ cho nhau, <b>bao nhiêu lần cũng được</b>. Chuỗi nhỏ nhất theo từ điển?", "Each arc is a pair of positions that may swap letters, <b>any number of times</b>. What is the first string in dictionary order?"], { R: id, pos: id, e: E.length, o: 1 });
    push(0, [`Nhỏ nhất: ${q(answer)}`, `The smallest: ${q(answer)}`], [answer === s ? "Không đổi gì mà vẫn nhỏ nhất." : `Từ ${q(s)}.`, answer === s ? "It is already the smallest." : `Starting from ${q(s)}.`], { R: id, pos: sm ? pos : id, e: E.length, o: 1 });
    push(1, ["Thấy cặp nào đổi có lợi thì đổi?", "Swap a pair whenever it helps?"], g1 !== answer ? [`Một lượt như vậy ra <b>${q(g1)}</b>, chưa phải nhỏ nhất. Có chữ phải đi <b>qua vị trí trung gian</b>.`, `One such round gives <b>${q(g1)}</b>, not the smallest. Some letters must travel <b>through another position</b>.`] : ["Không chắc đủ: có chữ phải đi <b>qua vị trí trung gian</b> mới tới chỗ tốt, và phải làm bao nhiêu lượt?", "Not surely enough: some letters must travel <b>through another position</b>, and how many rounds would it take?"], { R: id, pos: id, e: E.length, o: 1 });
    push(2, ["Nối được với nhau là đổi được với nhau", "Connected means interchangeable"], ["a đổi được với b, b đổi được với c thì <b>a, b, c xếp thế nào cũng được</b>. Vậy tìm các nhóm nối với nhau.", "If a swaps with b and b with c, then <b>a, b, c can take any order</b>. So find the connected groups."], { R: id, pos: id, e: 0, lines: [0] });
    if (sm) { T.forEach((t) => push(2, [`Cặp (${t.a}, ${t.b})`, `Pair (${t.a}, ${t.b})`], t.a === t.b ? ["Một vị trí với chính nó, không có gì để gộp.", "A position with itself, nothing to merge."] : t.m ? ["Gộp hai nhóm thành một.", "Two groups become one."] : ["Đã cùng nhóm rồi.", "Already in the same group."], { R: t.R, pos: id, e: t.e + 1, ce: t.e, lines: [1] })); let pv = id; ST.forEach((t) => { push(2, [`Nhóm {${t.I.join(", ")}}: ${t.from} → ${t.to}`, `Group {${t.I.join(", ")}}: ${t.from} → ${t.to}`], [t.from === t.to ? "Các chữ đã đúng thứ tự." : "Chữ nhỏ nhất vào <b>vị trí trái nhất</b> của nhóm.", t.from === t.to ? "The letters are in order already." : "The smallest letter goes to the group's <b>leftmost position</b>."], { R, pos: t.pos, e: E.length, h: t.I, lines: [2, 3, 4] }); pv = t.pos; }); if (!ST.length) push(2, ["Mỗi vị trí đứng một mình", "Every position is alone"], ["Không chữ nào đi đâu được.", "No letter can go anywhere."], { R, pos: id, e: E.length, lines: [2, 3, 4] }); } else push(2, [`Có ${num(GL.length)} nhóm`, `${numE(GL.length)} group${es(GL.length)}`], ["Sắp xếp chữ trong từng nhóm.", "Sort the letters in each."], { R: id, pos: id, e: 0, lines: [1, 2, 3, 4] });
    end([`<b>${q(answer)}</b>`, `<b>${q(answer)}</b>`], ["Gộp nhóm gần như <b>O(số cặp)</b>, sắp xếp <b>O(n log n)</b>.", "Merging is almost <b>O(pairs)</b>, sorting <b>O(n log n)</b>."], ["Phép đổi chỗ là <b>cạnh của đồ thị</b>. Trong một nhóm nối liền, mọi cách xếp đều đạt được.", "Swaps are <b>edges of a graph</b>. Within a connected group, every order can be reached."], { R: sm ? R : id, pos: sm ? pos : id, e: E.length });
    return { answer, steps, s: sm ? s : "", E: sm ? E : [], n, sm, ok: sm ? GL.filter((I) => I.length > 1).map((I) => I[0]) : [], tx: q(answer), answer };
  },

  draw(st, g, { s, E, n, sm, ok, tx }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(the string is too long to draw)"]); else { const u = Math.min(50, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 78, C = ["g1", "g3", "g2", "g4", "g0"], cn = {}; st.R.forEach((q) => { cn[q] = (cn[q] || 0) + 1; }); const col = (i) => { const q = st.R[i]; return cn[q] > 1 ? C[Math.max(0, ok.indexOf(q)) % 5] : "soft"; }; E.forEach(([a, b], e) => { if (a === b) return; const l = Math.min(a, b), h = Math.max(a, b), on = e < st.e; g.line("e" + e, X(l), y0 - 21, X(h), y0 - 21, { c: !on || st.o ? "soft" : col(l), w: st.ce === e ? 4 : on ? 2.2 : 1.4, bend: Math.min(50, 16 + (h - l) * 9), dash: !on }); }); for (let i = 0; i < n; i++) { const hot = st.h && st.h.includes(i); g.box("p" + i, X(i), y0, u - 5, 38, { t: "", r: 8, c: st.o ? "line" : col(i), fill: "tint", on: !!hot || (st.ce != null && E[st.ce].includes(i)), layer: 0 }); g.text("i" + i, X(i), y0 + 30, String(i), { size: 12.5, c: "soft" }); } [...s].forEach((c, i) => g.box("l" + i, X(st.pos[i]), y0, Math.min(29, u - 13), 27, { t: c, size: 16.5, bold: true, r: 6, c: "ink", fill: "pane", layer: 2 })); y = y0 + 44; }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
