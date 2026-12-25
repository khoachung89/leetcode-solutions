const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3243, Shortest Distance After Road Addition Queries I. Every road has the same length, so the shortest route is the one with the fewest roads, just what breadth-first search finds. The limits are small, so running it again after each new road is perfectly fine. Viewers play, pause, step or scrub, switch language, change speed and try random cities on a line and new roads.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[1, 4], [3, 6], [0, 3], [4, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, [[2, 4], [0, 2], [0, 4]]] },
    ex1: { name: ["Đường mới không giúp gì", "A road that does not help"], input: [4, [[0, 3], [0, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(5, 8), S = new Set(), E = []; for (let q = 0; q < 30 && E.length < 4; q++) { const a = r(0, n - 3), b = r(a + 2, n - 1); if (!S.has(a + "," + b)) { S.add(a + "," + b); E.push([a, b]); } } return [n, E];
  },
  code: [
    ["kề[i] = [i + 1]          (đường có sẵn)", "next[i] = [i + 1]          (the roads already there)"],
    ["với mỗi đường mới u → v:", "for each new road u → v:"],
    ["    thêm v vào kề[u]", "    add v to next[u]"],
    ["    loang từ 0:   xa[0] = 0,   mỗi bước đi thêm một đường", "    search from 0:   dist[0] = 0,   one more road per step"],
    ["    ghi xa[n − 1]", "    write down dist[n − 1]"],
    ["trả về các số đã ghi", "return the written numbers"],
  ],

  record([n, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n <= 9 && Q.length <= 6, G = Array.from({ length: n }, (_, i) => (i < n - 1 ? [i + 1] : [])), bfs = () => { const D = Array(n).fill(-1), P = Array(n).fill(-1), S = [0]; D[0] = 0; for (let q = 0; q < S.length; q++) for (const v of G[S[q]]) if (D[v] < 0) { D[v] = D[S[q]] + 1; P[v] = S[q]; S.push(v); } const W1 = [n - 1]; while (P[W1[0]] >= 0) W1.unshift(P[W1[0]]); return [D, W1]; }, answer = [], T = []; const f0 = bfs(); Q.forEach(([a, b], i) => { G[a].push(b); const [D, W1] = bfs(); if (sm) T.push({ i, a, b, D, W1, o: i ? answer[i - 1] : n - 1 }); answer.push(D[n - 1]); }); const sh = (t) => (t.length > 8 ? num(t.length) + "…" : t.join(", ")), L = T.at(-1);
    push(0, [`Từ thành phố 0 tới ${num(n - 1)} mất mấy đường?`, `How many roads from city 0 to ${numE(n - 1)}?`], ["Ban đầu chỉ có đường <b>i → i + 1</b>. Lần lượt thêm đường mới, <b>sau mỗi lần</b> hỏi lại đường ngắn nhất.", "At first only the roads <b>i → i + 1</b> exist. New roads come one by one; <b>after each</b>, ask for the shortest route."], {});
    push(0, ["Mỗi đường mới một câu trả lời", "One answer per new road"], [`Đáp án: [${sh(answer)}].`, `The answers: [${sh(answer)}].`], { k: Q.length, W1: sm ? L.W1 : null });
    push(1, ["Chỉ thay đáp án khi đường mới dài?", "Update only when the new road is long?"], ["Đường mới có ích hay không còn <b>tùy vào các đường khác</b> nối với nó.", "Whether a road helps <b>depends on the others</b> that connect to it."], {});
    push(2, ["Đường nào cũng dài như nhau: loang theo tầng", "All roads are equal: search by layers"], [`Chưa thêm gì thì phải đi ${num(n - 1)} đường. Giới hạn chỉ 500, nên <b>loang lại từ đầu</b> mỗi lần vẫn nhanh.`, `With nothing added it takes ${numE(n - 1)} roads. Limits are just 500, so <b>searching afresh</b> each time is quick.`], { k: 0, D: sm ? f0[0] : null, W1: sm ? f0[1] : null, lines: [0] });
    T.forEach((t) => { push(2, [`Thêm đường ${t.a} → ${t.b}`, `Add the road ${t.a} → ${t.b}`], [`Nhảy qua ${num(t.b - t.a - 1)} thành phố. Giờ loang lại từ 0.`, `It skips ${numE(t.b - t.a - 1)} ${t.b - t.a === 2 ? "city" : "cities"}. Now search again from 0.`], { k: t.i + 1, nw: t.i, lines: [1, 2] }); push(2, [`Ngắn nhất: ${num(t.D[n - 1])} đường`, `Shortest: ${numE(t.D[n - 1])} road${es(t.D[n - 1])}`], [`Đi <b>${t.W1.join(" → ")}</b>. ${t.D[n - 1] < t.o ? `Trước đó là ${num(t.o)}.` : "Đường mới không giúp gì."}`, `Go <b>${t.W1.join(" → ")}</b>. ${t.D[n - 1] < t.o ? `It was ${numE(t.o)} before.` : "The new road does not help."}`], { k: t.i + 1, D: t.D, W1: t.W1, an: t.i + 1, lines: [3, 4] }); }); if (!sm) push(2, ["Mỗi truy vấn một lần loang", "One search per query"], ["Khoảng 500 × 1.000 bước là xong.", "About 500 × 1,000 steps in all."], { lines: [1, 2, 3, 4] });
    end([`Đáp án: <b>[${sh(answer)}]</b>.`, `The answers: <b>[${sh(answer)}]</b>.`], ["Mỗi truy vấn một lần loang: <b>O(q × (n + q))</b>.", "One search per query: <b>O(q × (n + q))</b>."], ["Giới hạn nhỏ? <b>Cách đơn giản nhất mà đúng</b> thường là đủ.", "Small limits? <b>The simplest correct way</b> is usually enough."], { k: Q.length, W1: sm ? L.W1 : null, D: sm ? L.D : null, an: Q.length, lines: [5] });
    return { answer, steps, n, Q, sm };
  },

  draw(st, g, { n, Q, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều thành phố để vẽ)", "(too many cities to draw)"]); else { const u = Math.min(66, (W - 44) / (n - 1)), X = (i) => W / 2 + (i - (n - 1) / 2) * u, h = 34 + 11 * (n - 1), cy = y + h, W1 = st.W1 || [], onp = (a, b) => W1.some((v, q) => q && W1[q - 1] === a && v === b), k = st.k ?? Q.length; y = cy; for (let i = 0; i < n - 1; i++) g.line("r" + i, X(i) + 16, cy, X(i + 1) - 16, cy, { c: onp(i, i + 1) ? "g2" : "soft", w: onp(i, i + 1) ? 5 : 2, arrow: true }); Q.forEach(([a, b], q) => { if (q >= k) return; const o = onp(a, b); g.line("q" + q, X(a) + 5, cy - 16, X(b) - 5, cy - 16, { c: o ? "g2" : q === st.nw ? "g1" : "g0", w: o || q === st.nw ? 4.5 : 2.5, arrow: true, bend: 11 * (b - a) }); }); for (let i = 0; i < n; i++) { g.box("n" + i, X(i), cy, 30, 30, { t: i, size: 15, bold: true, r: 15, ...look(W1.includes(i) ? "g2!" : "") }); if (st.D) g.text("d" + i, X(i), cy + 28, st.D[i], { size: 15, bold: true, c: W1.includes(i) ? "g2" : "soft" }); } y = cy + 24; if (st.D) { y += 18; note("n", ["số bên dưới: số đường tính từ thành phố 0", "below: roads travelled from city 0"], { size: 13 }); }
    if (st.k != null) { note("an", ["câu trả lời:", "answers:"], { size: 13 }); cells("a", Q.map((_, i) => (i < (st.an ?? k - (st.nw != null ? 1 : 0)) ? answer[i] : "")), (v, i) => (v === "" ? "-" : i === st.an - 1 ? "g2!" : "g0"), { idx: false, max: 40, h: 28 }); } }
    if (st.done) ans(answer.length > 8 ? ["xong", "done"] : `[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
