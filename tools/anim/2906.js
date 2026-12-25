const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2906, Construct Product Matrix. Everything except this cell is what comes before it times what comes after it, reading row by row. Two passes with only multiplications give it, and no division is needed, which would fail modulo 12345. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 3, 1], [4, 5, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [3, 4]]] },
    ex1: { name: ["Tích chia hết cho 12345", "Products divisible by 12345"], input: [[[12345], [2], [1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 3), n = r(2, 4); return [arr(m, () => arr(n, () => r(1, 9)))];
  },
  code: [
    ["sau = 1", "after = 1"],
    ["đi từ ô cuối về ô đầu:   kq[ô] = sau,     sau = sau × ô mod 12345", "from the last cell to the first:   res[cell] = after,     after = after × cell mod 12345"],
    ["trước = 1", "before = 1"],
    ["đi từ ô đầu tới ô cuối:   kq[ô] = kq[ô] × trước mod 12345,     trước = trước × ô mod 12345", "from the first cell to the last:   res[cell] = res[cell] × before mod 12345,     before = before × cell mod 12345"],
    ["trả về kq", "return res"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 12345, m = G.length, n = G[0].length, F = G.flat(), N = F.length, sm = N <= 12 && m <= 4 && n <= 5 && F.every((v) => v < 100000), S = Array(N).fill(1), P = Array(N).fill(1); for (let i = N - 2; i >= 0; i--) S[i] = S[i + 1] * (F[i + 1] % M) % M; for (let i = 1; i < N; i++) P[i] = P[i - 1] * (F[i - 1] % M) % M; const Q = F.map((_, i) => S[i] * P[i] % M), gr = (L) => Array.from({ length: m }, (_, i) => L.slice(i * n, i * n + n)), answer = gr(Q), o = (x) => (sm ? x : {});
    push(0, ["Mỗi ô: tích của mọi ô khác", "Each cell: product of all others"], ["Lấy phần dư khi chia cho <b>12.345</b>.", "Taken modulo <b>12,345</b>."], {});
    push(0, ["Lưới kết quả", "The resulting grid"], [`Ô đầu tiên là <b>${num(Q[0])}</b>.`, `The first cell is <b>${numE(Q[0])}</b>.`], o({ R: answer }));
    push(1, ["Lấy tích tất cả rồi chia?", "Multiply everything, then divide?"], ["12.345 = 3 × 5 × 823 <b>không phải số nguyên tố</b>: nhiều số không chia được, và tích có thể bằng 0.", "12,345 = 3 × 5 × 823 is <b>not prime</b>: many numbers cannot be divided out, and the product may be 0."], {});
    push(2, ["Đọc lưới thành một dãy dài", "Read the grid as one long row"], ["Mọi ô khác = (các ô <b>đứng trước</b>) × (các ô <b>đứng sau</b>).", "All others = (cells <b>before</b> it) × (cells <b>after</b> it)."], o({ i: Math.floor(N / 2), lines: [0] }));
    push(2, ["Lượt 1: từ cuối về đầu", "Pass 1: from last to first"], ["Mỗi ô nhận tích các ô <b>đứng sau</b> nó.", "Each cell gets the product of the cells <b>after</b> it."], o({ S: gr(S), lines: [0, 1] }));
    if (sm) { const D = Array(N).fill(""); for (let i = 0; i < N; i++) { D[i] = Q[i]; push(2, [`Lượt 2, ô ${F[i]}: nhân với ${P[i]}`, `Pass 2, cell ${F[i]}: times ${P[i]}`], [`Trước nó ${P[i]}, sau nó ${S[i]}: ${P[i]} × ${S[i]}${P[i] * S[i] >= M ? " mod 12.345" : ""} = <b>${num(Q[i])}</b>.`, `Before it ${P[i]}, after it ${S[i]}: ${P[i]} × ${S[i]}${P[i] * S[i] >= M ? " mod 12,345" : ""} = <b>${numE(Q[i])}</b>.`], { S: gr(S), R: gr([...D]), i, p: P[i], lines: [2, 3] }); } } else push(2, ["Lượt 2: từ đầu tới cuối", "Pass 2: from first to last"], ["Nhân thêm tích các ô đứng trước.", "Multiply in the product of the cells before."], { lines: [2, 3] });
    end(["Mọi ô đã có tích của các ô còn lại.", "Every cell holds the product of the others."], ["Hai lượt đi qua lưới: <b>O(m × n)</b>.", "Two passes over the grid: <b>O(m × n)</b>."], ["\"Tất cả trừ tôi\" = <b>trước tôi × sau tôi</b>. Không cần phép chia.", "\"All except me\" = <b>before me × after me</b>. No division needed."], o({ R: answer, lines: [4] }));
    return { answer, steps, G, sm, n };
  },

  draw(st, g, { G, sm, n }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const o = { max: 52, h: 28, size: 15 }, id = (i, j) => i * n + j, on = st.i != null; note("gn", ["lưới ban đầu:", "the grid:"], { size: 13 }); table("t", G, (_, i, j) => (on ? (id(i, j) === st.i ? "g3!" : id(i, j) < st.i ? "g0" : "g1") : ""), o); if (st.S) { note("sn", ["tích các ô đứng sau:", "product of the cells after:"], { size: 13 }); table("s", st.S, (_, i, j) => (on ? (id(i, j) === st.i ? "g1!" : "-") : "g1"), o); } if (st.R) { note("rn", ["kết quả:", "result:"], { size: 13 }); table("r", st.R, (v, i, j) => (v === "" ? "~" : on && id(i, j) === st.i ? "g2#" : "g2"), o); } if (on) chips("z", [["xanh: đứng trước", "blue: before"], ["cam: đứng sau", "orange: after"]], (_, i) => (i ? "g1" : "g0"), { size: 13 }); }
    if (st.done && !sm) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
