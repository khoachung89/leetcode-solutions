const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3599, Partition Array to Minimize XOR. XOR can shrink as a block grows, so binary search with greedy cuts fails. Try every last cut instead: a table over parts and prefixes, with prefix XORs giving any block at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 5, 1, 2, 4], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 3, 2], 3] },
    ex1: { name: ["Một đoạn duy nhất", "A single block"], input: [[4, 4, 4, 4], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6); return [arr(n, () => r(1, 15)), r(1, Math.min(3, n))];
  },
  code: [
    ["px[i] = XOR của i số đầu", "px[i] = XOR of the first i numbers"],
    ["dp[1][i] = px[i]", "dp[1][i] = px[i]"],
    ["với j = 2 … k,   với i = j … n:", "for j = 2 … k,   for i = j … n:"],
    ["    thử mọi chỗ cắt cuối p:   giá = max(dp[j − 1][p],   px[i] ⊕ px[p])", "    try every last cut p:   cost = max(dp[j − 1][p],   px[i] ⊕ px[p])"],
    ["    dp[j][i] = giá nhỏ nhất", "    dp[j][i] = the smallest cost"],
    ["return dp[k][n]", "return dp[k][n]"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, px = [0]; A.forEach((v, i) => px.push(px[i] ^ v)); const D = [px.map((v, i) => (i ? v : null))], C = [px.map(() => 0)], T = []; for (let j = 2; j <= k; j++) { const o = D[j - 2], w = Array(n + 1).fill(null), c = Array(n + 1).fill(0); for (let i = j; i <= n; i++) { let b = Infinity, bp = 0; for (let p = j - 1; p < i; p++) { const v = Math.max(o[p], px[i] ^ px[p]); if (v < b) { b = v; bp = p; } } w[i] = b; c[i] = bp; if (T.length < 16) T.push({ j, i, p: bp, v: b, a: o[bp], s: px[i] ^ px[bp], nt: i - j + 1 }); } D.push(w); C.push(c); } const answer = D[k - 1][n], cut = []; for (let j = k, i = n; j >= 1; j--) { const p = j === 1 ? 0 : C[j - 1][i]; cut.unshift([p, i, px[i] ^ px[p]]); i = p; }
    push(0, [`Cắt mảng thành ${num(k)} đoạn liền nhau`, `Cut the array into ${numE(k)} block${es(k)}`], ["Giá trị một đoạn là <b>XOR</b> các số của nó. Muốn giá trị lớn nhất <b>nhỏ nhất có thể</b>.", "A block is worth the <b>XOR</b> of its numbers. Make the largest worth <b>as small as possible</b>."], {});
    push(0, [`Tốt nhất: ${num(answer)}`, `The best: ${numE(answer)}`], [`Các đoạn có XOR ${cut.map((q) => num(q[2])).join(", ")}.`, `The blocks have XOR ${cut.map((q) => numE(q[2])).join(", ")}.`], { cut });
    push(1, ["Tìm nhị phân rồi kéo đoạn dài nhất?", "Binary search and stretch each block?"], ["Cách đó dùng cho tổng. Với XOR, thêm một số có thể làm giá trị <b>giảm đi</b>, nên tham lam sai.", "That works for sums. With XOR, adding a number may <b>lower</b> the worth, so greedy fails."], {});
    push(1, ["Thử mọi cách cắt?", "Try every set of cuts?"], ["Số cách <b>bùng nổ</b>. Nhưng n chỉ tới 250, đủ nhỏ để lập bảng.", "They <b>explode</b>. But n is at most 250, small enough for a table."], {});
    push(2, ["XOR từ đầu cho ngay XOR mọi đoạn", "Prefix XORs give every block"], ["Đoạn từ p tới i có XOR là <b>px[i] ⊕ px[p]</b>: phần chung tự triệt tiêu. Hàng một đoạn chính là px.", "The block from p to i has XOR <b>px[i] ⊕ px[p]</b>: the shared part cancels. The one-block row is px itself."], { up: [1, n], lines: [0, 1] });
    T.forEach((t) => push(2, [`${t.j} đoạn cho ${t.i} số đầu: ${num(t.v)}`, `${t.j} blocks for the first ${t.i}: ${numE(t.v)}`], [`${t.nt > 1 ? `Thử ${t.nt} chỗ cắt, tốt nhất là p = ${t.p}` : `Chỉ cắt được ở p = ${t.p}`}: max(${num(t.a)}, ${num(t.s)}) = <b>${num(t.v)}</b>.`, `${t.nt > 1 ? `Of ${t.nt} cuts, the best is p = ${t.p}` : `Only p = ${t.p} works`}: max(${numE(t.a)}, ${numE(t.s)}) = <b>${numE(t.v)}</b>.`], { up: [t.j, t.i], p: t.p, seg: t.s, lines: [2, 3, 4] }));
    end([`XOR lớn nhất nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest largest XOR: <b>${numE(answer)}</b>.`], ["Bảng k · n, mỗi ô thử n chỗ cắt: <b>O(k · n²)</b>.", "A k · n table, n cuts per cell: <b>O(k · n²)</b>."], ["Trước khi tham lam, hỏi: đoạn dài hơn có <b>luôn nặng hơn</b> không? XOR thì không.", "Before being greedy ask: is a longer block <b>always worth more</b>? Not with XOR."], { up: [k, n], cut, lines: [5] });
    return { answer, steps, A, k, n, D };
  },

  draw(st, g, { A, k, n, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 10) note("b", ["(mảng quá dài để vẽ)", "(too long to draw)"]); else { const sw = st.up ? 52 : 0, c = Math.min(46, (W - sw - 8) / (n + 1)), x0 = (W + sw) / 2, X = (i) => x0 + (i - n / 2) * c, big = Math.max(...A) > 999, y1 = y + 20, co = ["g0", "g1", "g2", "g3", "g4"], bk = (i) => (st.cut || []).findIndex(([a, b]) => i >= a && i < b); A.forEach((v, i) => { const q = bk(i); g.box("a" + i, (X(i) + X(i + 1)) / 2, y1, c - 5, 36, { t: v, size: big ? 8 : 17, bold: true, r: 6, ...look(q >= 0 ? co[q % 5] : st.p != null ? (i >= st.up[1] ? "-" : i >= st.p ? "g1!" : "g0") : "") }); }); y = y1 + 24;
    if (st.cut) { st.cut.forEach(([a, b, v], q) => { g.line("u" + q, X(a) + 4, y, X(b) - 4, y, { c: co[q % 5], w: 3.5 }); g.text("ut" + q, (X(a) + X(b)) / 2, y + 14, v, { size: 14, bold: true, c: co[q % 5] }); }); y += 28; } else if (st.p != null) { g.line("ul", X(st.p) + 4, y, X(st.up[1]) - 4, y, { c: "g1", w: 3.5 }); g.text("ult", (X(st.p) + X(st.up[1])) / 2, y + 14, `XOR ${st.seg}`, { size: 13, bold: true, c: "g1" }); y += 28; }
    if (st.up) { const [uj, ui] = st.up; for (let i = 0; i <= n; i++) g.text("h" + i, X(i), y + 6, i, { size: 12 }); y += 16; for (let j = 1; j <= k; j++) { const yy = y + 15; g.text("s" + j, X(0) - c / 2 - 26, yy, [`${j} đoạn`, `${j} part${j > 1 ? "s" : ""}`], { size: 13, c: "ink" }); for (let i = 0; i <= n; i++) { const v = D[j - 1][i], sh = v != null && (j < uj || (j === uj && i <= ui)); g.box(`t${j}_${i}`, X(i), yy, c - 5, 28, { t: sh ? v : "", size: big ? 8 : 15, bold: true, r: 5, ...look(j === uj && i === ui && uj > 1 ? "g2!" : j === uj - 1 && i === st.p ? "g0!" : v == null ? "-" : sh ? "g0" : "") }); } y += 33; } note("n", ["cột i: dùng i số đầu", "column i: the first i numbers"], { size: 13 }); } }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
