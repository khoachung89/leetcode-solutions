const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3080, Mark Elements on Array by Performing Queries. The order of the smallest unmarked elements never changes, marking only removes some. So sort the places once and let one pointer move forward through all queries, skipping what is marked already. Viewers play, pause, step or scrub, switch language, change speed and try random a short array with a few queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 3, 1, 5, 2, 3], [[4, 1], [3, 2], [5, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2, 1, 2, 3, 1], [[1, 2], [3, 3], [4, 2]]] },
    ex1: { name: ["Mọi số bằng nhau", "All numbers equal"], input: [[4, 4, 4, 4], [[3, 1], [1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [arr(n, () => r(1, 9)), arr(r(2, 4), () => [r(0, n - 1), r(0, 3)])];
  },
  code: [
    ["thứ tự = các vị trí sắp theo (giá trị,   vị trí)", "order = places sorted by (value,   place)"],
    ["còn lại = tổng cả mảng,     con trỏ = 0", "rest = sum of the array,     pointer = 0"],
    ["với mỗi truy vấn (vị trí, k):", "for each query (place, k):"],
    ["    vị trí chưa đánh dấu:   đánh dấu nó,   trừ khỏi còn lại", "    place not marked:   mark it,   subtract it from rest"],
    ["    tiến con trỏ qua thứ tự:   ô đã đánh dấu thì bỏ qua,   ô mới thì đánh dấu,   tới khi đủ k", "    move the pointer along order:   skip marked ones,   mark new ones,   until k are done"],
    ["    ghi lại số còn lại", "    output rest"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, O = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), M = new Uint8Array(n), sm = n <= 9 && Q.length <= 6 && A.every((v) => v < 100), T = [], answer = []; let s = A.reduce((a, b) => a + b, 0), p = 0; const S0 = s; for (let z = 0; z < Q.length; z++) { const [x, k] = Q[z], p0 = p, D = [], K = []; let h = k, dir = false, s0 = s; if (!M[x]) { M[x] = 1; s -= A[x]; dir = true; } const s1 = s; while (h > 0 && p < n) { const i = O[p++]; if (!M[i]) { M[i] = 1; s -= A[i]; h--; if (sm) D.push(i); } else if (sm) K.push(i); } answer.push(s); if (sm) { T.push({ z, x, k, dir, ph: 0, M: [...M].map((v, i) => (D.includes(i) ? 0 : v)), D: dir ? [x] : [], p: p0, s: s1, s0, out: answer.slice(0, z) }); T.push({ z, x, k, ph: 1, M: [...M], D, K, p, s, s0: s1, out: [...answer] }); } }
    push(0, ["Đánh dấu một ô, rồi k ô nhỏ nhất", "Mark one place, then the k smallest"], ["Mỗi truy vấn gồm (vị trí, k). Sau mỗi lần, cho biết <b>tổng các số chưa đánh dấu</b>.", "Each query is (place, k). After each one report <b>the sum of the unmarked numbers</b>."], {});
    push(0, [`Sau truy vấn cuối còn ${num(s)}`, `After the last query: ${numE(s)}`], ["Đáp án có một số cho mỗi truy vấn.", "The answer has one number per query."], sm ? { M: [...M], out: answer } : {});
    push(1, ["Mỗi truy vấn lại tìm số nhỏ nhất?", "Search for the smallest every time?"], ["Quét mảng nhiều lần: <b>O(n · k)</b> cho một truy vấn.", "Scanning again and again: <b>O(n · k)</b> per query."], {});
    push(2, ["Sắp xếp một lần là đủ", "One sort is enough"], ["Thứ tự nhỏ tới lớn <b>không bao giờ đổi</b>, chỉ có ô bị đánh dấu đi. Dùng một con trỏ <b>chỉ tiến</b>.", "The order from small to large <b>never changes</b>, places only get marked. One pointer <b>only moves forward</b>."], { M: Array(sm ? n : 0).fill(0), O: true, p: 0, s: S0, out: [], lines: [0, 1] });
    T.forEach((t) => push(2, t.ph ? (t.D.length ? [`Truy vấn ${t.z + 1}: thêm ${t.D.length} ô nhỏ nhất`, `Query ${t.z + 1}: the ${t.D.length} smallest`] : [`Truy vấn ${t.z + 1}: không thêm ô nào`, `Query ${t.z + 1}: no more places`]) : [`Truy vấn ${t.z + 1}: vị trí ${t.x}, giá trị ${A[t.x]}`, `Query ${t.z + 1}: place ${t.x}, value ${A[t.x]}`], t.ph ? [`${t.K.length ? `Bỏ qua ${t.K.length} ô đã đánh dấu. ` : ""}${t.D.length ? `${t.s0} − ${t.D.map((i) => A[i]).join(" − ")} = <b>${t.s}</b>.` : `Còn lại <b>${t.s}</b>.`}`, `${t.K.length ? `Skip ${t.K.length} marked already. ` : ""}${t.D.length ? `${t.s0} − ${t.D.map((i) => A[i]).join(" − ")} = <b>${t.s}</b>.` : `<b>${t.s}</b> is left.`}`] : t.dir ? [`Đánh dấu nó: ${t.s0} − ${A[t.x]} = <b>${t.s}</b>.`, `Mark it: ${t.s0} − ${A[t.x]} = <b>${t.s}</b>.`] : ["Nó <b>đã được đánh dấu</b> từ trước.", "It <b>is marked already</b>."], { ...t, O: true, lines: t.ph ? [4, 5] : [2, 3] })); if (!sm) push(2, ["Con trỏ chỉ đi tới", "The pointer only goes forward"], ["Tổng số bước không quá n.", "At most n moves in total."], { lines: [2, 3, 4, 5] });
    end(sm ? [`Đáp án: <b>${answer.join(", ")}</b>.`, `The answer: <b>${answer.join(", ")}</b>.`] : [`Có <b>${num(Q.length)}</b> câu trả lời.`, `There are <b>${numE(Q.length)}</b> answers.`], ["Sắp một lần, con trỏ đi tối đa n bước: <b>O(n log n + m)</b>.", "One sort, at most n pointer moves: <b>O(n log n + m)</b>."], ["“Nhỏ nhất còn lại” mà không ai thêm vào? <b>Sắp xếp + một con trỏ</b>, khỏi cần heap.", "“Smallest left” and nothing is ever added? <b>Sort plus a pointer</b>, no heap needed."], sm ? { M: [...M], O: true, p, s, out: answer, lines: [5] } : { lines: [5] });
    return { answer, steps, A, Q, n, sm, OR: sm ? O : [], last: num(s), lastE: numE(s) };
  },

  draw(st, g, { A, Q, n, sm, OR, last, lastE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const mk = (i) => st.M && st.M[i], nw = (i) => st.D && st.D.includes(i), X = cells("a", A, (_, i) => (nw(i) ? "g1!" : mk(i) ? "g1-" : ""), { max: 42, h: 34 }); if (st.O) { note("on", ["sắp từ nhỏ tới lớn (giá trị, bên dưới là vị trí):", "from small to large (value, place below):"], { size: 12.5 }); const y0 = y + 15; OR.forEach((i, q) => { g.box("o" + q, X.X(q), y0, X.c - 3, 28, { t: A[i], size: 15, bold: true, r: 5, ...look(nw(i) ? "g1!" : st.K && st.K.includes(i) ? "red~" : mk(i) ? "g1-" : "g0") }); g.text("oi" + q, X.X(q), y0 + 22, i, { size: 11, c: "soft" }); }); y = y0 + 32; const px = st.p < n ? X.X(st.p) - (X.c + 3) / 2 : X.X(n - 1) + (X.c + 3) / 2; g.line("pt", px, y0 - 16, px, y0 + 16, { c: "red", w: 3, layer: 2 }); } note("qn", ["truy vấn (vị trí, k):", "queries (place, k):"], { size: 13 }); chips("q", Q.map(([a, b]) => `${a}, ${b}`), (_, i) => (i === st.z ? "g3!" : st.z != null && i < st.z ? "g3-" : "g3"), { size: 13, h: 24, min: 40 }); if (st.s != null || st.out) chips("z", [...(st.s != null ? [[`còn lại: ${st.s}`, `rest: ${st.s}`]] : []), ...(st.out && st.out.length ? [[`đáp án: ${st.out.join(", ")}`, `answer: ${st.out.join(", ")}`]] : [])], (_, i) => (st.s != null && !i ? "g4" : "g2"), { size: 13 }); }
    if (st.done) ans(sm ? [`[${answer.join(", ")}]`, `[${answer.join(", ")}]`] : [`lần cuối: ${last}`, `last: ${lastE}`]);
    g.text("floor", 0, y, "");
  },
};
