const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3532, Path Existence Queries in a Graph I. The values are sorted, so a gap wider than the limit stops every edge from crossing it. The groups are simply runs between wide gaps, and each query compares two labels. Viewers play, pause, step or scrub, switch language, change speed and try random sorted arrays with queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [1, 3, 4, 9, 10, 12, 18], 2, [[0, 2], [1, 3], [3, 5], [5, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [2, 5, 6, 8], 2, [[0, 1], [0, 2], [1, 3], [2, 3]]] },
    ex1: { name: ["Nối liền hết", "All connected"], input: [5, [0, 1, 2, 3, 4], 1, [[0, 4], [4, 0], [2, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [n, arr(n, () => r(0, 20)).sort((a, b) => a - b), r(1, 4), arr(r(2, 4), () => [r(0, n - 1), r(0, n - 1)])];
  },
  code: [
    ["nhóm[0] = 0", "group[0] = 0"],
    ["với i = 1 … n − 1:", "for i = 1 … n − 1:"],
    ["    nếu nums[i] − nums[i − 1] > maxDiff:   nhóm[i] = nhóm[i − 1] + 1", "    if nums[i] − nums[i − 1] > maxDiff:   group[i] = group[i − 1] + 1"],
    ["    ngược lại:   nhóm[i] = nhóm[i − 1]", "    otherwise:   group[i] = group[i − 1]"],
    ["trả lời (u, v):   nhóm[u] = nhóm[v] ?", "answer (u, v):   group[u] = group[v] ?"],
  ],

  record([n, A, d, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = [0], T = []; for (let i = 1; i < n; i++) { const gp = A[i] - A[i - 1], cut = gp > d; C.push(C[i - 1] + (cut ? 1 : 0)); if (T.length < 14) T.push({ i, gp, cut }); } const answer = Q.map(([u, v]) => C[u] === C[v]), ng = C.at(-1) + 1, yes = answer.filter((x) => x).length;
    push(0, ["Hai đỉnh nối nhau khi giá trị gần nhau", "Two nodes connect when their values are close"], [`Chênh lệch không quá <b>${num(d)}</b>. Mảng giá trị <b>đã sắp xếp</b>.`, `A difference of at most <b>${numE(d)}</b>. The values are <b>already sorted</b>.`], {});
    push(0, ["Hỏi: có đường đi giữa u và v không?", "Asked: is there a path from u to v?"], [`Có ${num(Q.length)} câu hỏi, trong đó <b>${num(yes)}</b> câu trả lời là có.`, `${numE(Q.length)} question${es(Q.length)}, and <b>${numE(yes)}</b> of the answers ${yes === 1 ? "is" : "are"} yes.`], { t: n - 1 });
    push(1, ["Dựng hết các cạnh?", "Build all the edges?"], ["Nếu mọi giá trị bằng nhau thì có tới <b>5 tỉ</b> cạnh với n = 100.000.", "If all values are equal there are <b>5 billion</b> edges for n = 100,000."], {});
    push(1, ["Không nối trực tiếp là không tới được?", "No direct edge means no path?"], ["Sai. Vẫn có thể <b>đi qua các đỉnh ở giữa</b>.", "Wrong. You may still <b>go through nodes in between</b>."], {});
    push(2, ["Chỉ cần nhìn khoảng cách kề nhau", "Only neighboring gaps matter"], ["Khoảng cách kề nhau quá rộng thì mọi cặp vượt qua nó <b>còn chênh nhiều hơn</b>. Không cạnh nào qua được.", "If a neighboring gap is too wide, any pair across it differs <b>even more</b>. No edge can cross."], { t: 0, lines: [0] });
    T.forEach((t) => push(2, t.cut ? [`Khoảng cách ${num(t.gp)}: cắt`, `Gap ${numE(t.gp)}: cut`] : [`Khoảng cách ${num(t.gp)}: nối`, `Gap ${numE(t.gp)}: joined`], t.cut ? [`${num(t.gp)} > ${num(d)}: đỉnh ${t.i} mở <b>nhóm ${C[t.i]}</b>.`, `${numE(t.gp)} > ${numE(d)}: node ${t.i} opens <b>group ${C[t.i]}</b>.`] : [`${num(t.gp)} ≤ ${num(d)}: đỉnh ${t.i} vẫn ở nhóm ${C[t.i]}.`, `${numE(t.gp)} ≤ ${numE(d)}: node ${t.i} stays in group ${C[t.i]}.`], { t: t.i, cur: t.i, lines: [1, t.cut ? 2 : 3] }));
    Q.slice(0, 6).forEach(([u, v], q) => push(2, [`Hỏi (${u}, ${v}): ${answer[q] ? "có" : "không"}`, `Query (${u}, ${v}): ${answer[q] ? "yes" : "no"}`], [`Nhóm ${C[u]} và nhóm ${C[v]}: <b>${answer[q] ? "giống nhau" : "khác nhau"}</b>.`, `Groups ${C[u]} and ${C[v]}: <b>${answer[q] ? "the same" : "different"}</b>.`], { t: n - 1, q, a: q + 1, lines: [4] }));
    end([`Có <b>${num(ng)}</b> nhóm, trả lời xong ${num(Q.length)} câu.`, `<b>${numE(ng)}</b> group${es(ng)}, ${numE(Q.length)} question${es(Q.length)} answered.`], ["Một lượt gán nhóm, mỗi câu hỏi một phép so: <b>O(n + q)</b>.", "One labelling pass and one comparison per question: <b>O(n + q)</b>."], ["Đồ thị sinh ra từ mảng <b>đã sắp xếp</b>? Thường không cần thuật toán đồ thị.", "A graph built from a <b>sorted</b> array? Often no graph algorithm is needed."], { t: n - 1, a: Q.length, lines: [4] });
    return { answer, steps, n, A, d, C, Q };
  },

  draw(st, g, { n, A, d, C, Q, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 12) note("b", ["(quá nhiều đỉnh để vẽ)", "(too many nodes to draw)"]); else { const co = ["g0", "g1", "g2", "g3", "g4"], t = st.t ?? -1, qu = st.q != null ? Q[st.q] : null, c = Math.min(62, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, big = A.at(-1) > 999, bw = Math.min(38, c - 8); y += 34; const at = y + 22; for (let i = 1; i < n; i++) { const gp = A[i] - A[i - 1], cut = gp > d, sh = t >= i; g.line("e" + i, X(i - 1) + bw / 2, at, X(i) - bw / 2, at, { c: !sh ? "line" : cut ? "red" : co[C[i] % 5], w: sh && !cut ? 5 : 2, dash: sh && cut }); g.text("gp" + i, (X(i - 1) + X(i)) / 2, at + 32, `+${gp}`, { size: big ? 9 : 13, bold: st.cur === i, c: sh && cut ? "red" : st.cur === i ? "ink" : undefined }); } A.forEach((v, i) => { g.box("a" + i, X(i), at, bw, 38, { t: v, size: big ? 9 : 16, bold: true, r: 7, ...look((i <= t ? co[C[i] % 5] : "") + (st.cur === i || (qu && qu.includes(i)) ? "!" : qu ? "-" : "")) }); g.text("i" + i, X(i), at + 50, i, { size: 13 }); if (i <= t) g.text("c" + i, X(i), at + 68, [`nhóm ${C[i]}`, `grp ${C[i]}`], { size: c < 44 ? 11.5 : 13, bold: true, c: co[C[i] % 5] }); }); if (qu && qu[0] !== qu[1]) { const [u, v] = [Math.min(...qu), Math.max(...qu)]; g.line("q", X(u), at - 20, X(v), at - 20, { c: answer[st.q] ? "g2" : "red", w: 3, bend: 20, dash: !answer[st.q], layer: 2 }); } y = at + 82; note("n", [`+: chênh lệch; giới hạn ${d}`, `+: the gap; limit ${d}`], { size: 13 });
    if (st.a) chips("z", Q.slice(0, st.a).slice(0, 10).map(([u, v], i) => [`(${u}, ${v}) ${answer[i] ? "có" : "không"}`, `(${u}, ${v}) ${answer[i] ? "yes" : "no"}`]), (_, i) => (answer[i] ? "g2" : "red") + (i === st.q ? "!" : ""), { size: 13 }); }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
