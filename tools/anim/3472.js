const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3472, Longest Palindromic Subsequence After at Most K Operations. The classic palindromic subsequence with one more ingredient, a budget. Matching the two ends of a piece costs their distance on the circular alphabet, and what remains is spent inside. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bdxfa", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abced", 2] },
    ex1: { name: ["Vòng qua z và a", "Around from z to a"], input: ["azzb", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 5), () => "abcdefz"[r(0, 6)]).join(""), r(1, 5)];
  },
  code: [
    ["giá(a, b) = min(|a − b|, 26 − |a − b|)", "cost(a, b) = min(|a − b|, 26 − |a − b|)"],
    ["f(i, i, r) = 1,   đoạn rỗng = 0", "f(i, i, r) = 1,   an empty piece = 0"],
    ["với mọi đoạn i … j từ ngắn tới dài,   mọi ngân sách r:", "for every piece i … j from short to long,   every budget r:"],
    ["    f = max(bỏ đầu trái,   bỏ đầu phải)", "    f = max(drop the left end,   drop the right end)"],
    ["    c = giá(s[i], s[j]),   nếu c ≤ r:", "    c = cost(s[i], s[j]),   if c ≤ r:"],
    ["        f = max(f,   2 + f(i + 1, j − 1, r − c))", "        f = max(f,   2 + f(i + 1, j − 1, r − c))"],
    ["trả về f(cả chuỗi, k)", "return f(whole string, k)"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = [...s].map((c) => c.charCodeAt(0) - 97), co = (a, b) => { const d = Math.abs(C[a] - C[b]); return Math.min(d, 26 - d); }, f = Array.from({ length: n + 1 }, () => Array.from({ length: n }, () => null)), at = (i, j, r) => (i > j ? 0 : f[i][j][r]); for (let i = n - 1; i >= 0; i--) for (let j = i; j < n; j++) { const R = new Uint8Array(k + 1); if (i === j) R.fill(1); else { const c = co(i, j); for (let r = 0; r <= k; r++) { let b = Math.max(at(i, j - 1, r), at(i + 1, j, r)); if (c <= r) b = Math.max(b, 2 + at(i + 1, j - 1, r - c)); R[r] = b; } } f[i][j] = R; } const answer = f[0][n - 1][k], sm = n <= 5 && k <= 99;
    const pr = (i, j, r) => { const o = []; while (i < j) { const c = co(i, j); if (c <= r && f[i][j][r] === 2 + at(i + 1, j - 1, r - c)) { o.push([i, j, c]); r -= c; i++; j--; } else if (f[i][j][r] === at(i + 1, j, r)) i++; else j--; } return { p: o, m: i === j ? i : -1 }; }, B = sm ? pr(0, n - 1, k) : null, us = B ? B.p.reduce((a, q) => a + q[2], 0) : 0;
    push(0, [`Được đổi chữ tổng cộng ${num(k)} bước`, `Up to ${numE(k)} letter step${es(k)} in total`], ["Mỗi bước đổi một chữ sang <b>chữ liền kề</b>, z và a cũng kề nhau.", "One step moves a letter to <b>a neighboring letter</b>; z and a are neighbors too."], {});
    push(0, [`Dãy con đối xứng dài nhất: ${num(answer)}`, `Longest palindromic subsequence: ${numE(answer)}`], sm ? [`Ghép ${num(B.p.length)} cặp, tốn <b>${num(us)}</b> bước.`, `Match ${numE(B.p.length)} pair${es(B.p.length)}, using <b>${numE(us)}</b> step${es(us)}.`] : ["Các chữ không cần đứng liền nhau.", "The letters need not be adjacent."], { B });
    push(1, ["Thử mọi cách đổi chữ?", "Try every way of changing letters?"], ["Số cách tăng theo <b>hàm mũ</b>.", "The number of ways grows <b>exponentially</b>."], {});
    push(1, ["Ghép cặp rẻ nhất trước?", "Match the cheapest pair first?"], ["Cặp rẻ có thể <b>chắn mất</b> những cặp bao bên ngoài nó.", "A cheap pair may <b>get in the way</b> of the pairs around it."], {});
    push(2, ["Chỉ chữ được ghép cặp mới tốn", "Only matched letters cost anything"], ["Làm hai chữ bằng nhau tốn đúng <b>khoảng cách vòng</b> giữa chúng. Chữ đứng giữa miễn phí.", "Making two letters equal costs exactly their <b>circular distance</b>. The middle one is free."], { u: 0, lines: [0, 1] });
    if (sm) for (let L = 2; L <= n; L++) for (let i = 0; i + L <= n; i++) { const j = i + L - 1, c = co(i, j), v = f[i][j][k], ob = Math.max(at(i, j - 1, k), at(i + 1, j, k)), inn = c <= k ? at(i + 1, j - 1, k - c) : 0, tk = c <= k && 2 + inn > ob; push(2, [`Đoạn “${s.slice(i, j + 1)}”: ${num(v)}`, `Piece “${s.slice(i, j + 1)}”: ${numE(v)}`], c > k ? [`${s[i]} và ${s[j]} cách <b>${num(c)}</b> bước, vượt ngân sách ${num(k)}. Bỏ bớt một đầu: ${num(ob)}.`, `${s[i]} and ${s[j]} are <b>${numE(c)}</b> steps apart, above the budget ${numE(k)}. Drop one end: ${numE(ob)}.`] : [`${s[i]} và ${s[j]} tốn <b>${num(c)}</b>, còn ${num(k - c)} cho bên trong: 2 + ${num(inn)} = <b>${num(2 + inn)}</b>${tk ? "" : `, không hơn ${num(ob)}`}.`, `${s[i]} and ${s[j]} cost <b>${numE(c)}</b>, leaving ${numE(k - c)} inside: 2 + ${numE(inn)} = <b>${numE(2 + inn)}</b>${tk ? "" : `, not above ${numE(ob)}`}.`], { u: L, ui: i, cl: [i, j], tk, B: pr(i, j, k), lines: c > k ? [2, 3, 4] : [2, 3, 4, 5] }); } else push(2, ["Lập bảng từ đoạn ngắn tới đoạn dài", "Fill from short pieces to long"], ["Mỗi đoạn, mỗi mức ngân sách: ba lựa chọn.", "For each piece and budget: three choices."], { u: 0, lines: [2, 3, 4, 5] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Mỗi đoạn, mỗi ngân sách một lần: <b>O(n² · k)</b>.", "Each piece and budget once: <b>O(n² · k)</b>."], ["Bài quen thuộc thêm <b>giới hạn k lần</b>? Thêm ngân sách vào trạng thái.", "A familiar problem with <b>at most k uses</b>? Add the budget to the state."], { u: 99, ui: 0, B, cl: [0, n - 1], lines: [6] });
    return { answer, steps, s, k, n, sm, D: sm ? Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (j >= i ? f[i][j][k] : null))) : null };
  },

  draw(st, g, { s, k, n, sm, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const B = st.B, S = [...s], ma = 46, inP = new Map(); if (B) { B.p.forEach(([a, b], q) => { inP.set(a, q); inP.set(b, q); }); } const pc = ["g0", "g1", "g3"], y0 = y; y += 48; const X = cells("s", S, (c, i) => (st.cl && !st.done && (i < st.cl[0] || i > st.cl[1]) ? "-" : inP.has(i) ? pc[inP.get(i) % 3] + "!" : B && B.m === i ? "g2!" : B ? (st.cl && !st.done ? "" : "-") : ""), { idx: false, max: ma, h: 34 }); if (B) B.p.forEach(([a, b, c], q) => { const h = 12 + (b - a) * 7, x1 = X.X(a), x2 = X.X(b), yy = y0 + 48; g.line("a" + q, x1, yy, x2, yy, { c: pc[q % 3], w: 2.5, bend: h, layer: 2 }); g.box("ac" + q, (x1 + x2) / 2, yy - h * .92, 26, 17, { t: c, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: pc[q % 3] }); });
    note("n", ["số trên cung: giá để hai chữ bằng nhau", "on the arc: the cost to make the letters equal"], { size: 13 }); table("t", D.map((row, i) => row.map((v, j) => (v == null ? null : st.u != null && (i === j || j - i + 1 < st.u || (j - i + 1 === st.u && i <= st.ui)) ? v : ""))), (v, i, j) => { if (v === "") return "~"; const c = st.cl; if (c && i === c[0] && j === c[1]) return "g2!"; if (c && !st.done && ((i === c[0] && j === c[1] - 1) || (i === c[0] + 1 && j === c[1]))) return st.tk ? "g2" : "g4!"; return i === j ? "" : "g2"; }, { top: S, side: S, sw: 26, max: 42, h: 29, size: 15 }); note("m", [`hàng: chữ đầu, cột: chữ cuối; ngân sách ${k}`, `row: first letter, column: last; budget ${k}`], { size: 13 }); }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
