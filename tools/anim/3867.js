const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3867, Sum of GCD of Formed Pairs. Carry the running maximum to get each gcd in one pass, sort the results, then close in with two pointers from both ends. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 4, 12, 9, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 6, 2, 8]] },
    ex1: { name: ["Chỉ một phần tử", "A single number"], input: [[5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 24))];
  },
  code: [
    ["lớn = 0", "high = 0"],
    ["với mỗi x:   lớn = max(lớn, x),   g[i] = ƯCLN(x, lớn)", "for each x:   high = max(high, x),   g[i] = gcd(x, high)"],
    ["sắp g tăng dần", "sort g in increasing order"],
    ["i = 0,  j = n − 1;   khi i < j:", "i = 0,  j = n − 1;   while i < j:"],
    ["    tổng += ƯCLN(g[i], g[j]),   i += 1,   j −= 1", "    total += gcd(g[i], g[j]),   i += 1,   j −= 1"],
    ["return tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const gcd = (a, b) => (b ? gcd(b, a % b) : a), n = A.length; let mx = 0; const M = [], G = A.map((x) => { mx = Math.max(mx, x); M.push(mx); return gcd(x, mx); }), S = [...G].sort((a, b) => a - b), P = []; let s = 0; for (let i = 0, j = n - 1; i < j; i++, j--) { const q = gcd(S[i], S[j]); s += q; P.push({ i, j, q, s }); } const answer = s;
    push(0, ["ƯCLN với số lớn nhất tới đó", "gcd with the largest so far"], ["Với mỗi số, lấy ước chung lớn nhất của nó và <b>số lớn nhất từ đầu tới nó</b>.", "For each number take its greatest common divisor with <b>the largest number up to it</b>."], { k: 0 });
    push(0, ["Rồi ghép nhỏ với lớn", "Then pair small with large"], [`Sắp các kết quả, ghép <b>nhỏ nhất với lớn nhất</b>, rồi vào dần. Cộng ƯCLN các cặp: <b>${num(answer)}</b>.`, `Sort the results and pair <b>smallest with largest</b>, moving inward. Add each pair's gcd: <b>${numE(answer)}</b>.`], { k: n, pr: P.length, tt: s });
    push(1, ["Quét lại từ đầu cho mỗi số?", "Rescan from the start each time?"], ["100.000 số thì <b>5 tỉ</b> bước. Chỉ cần nhớ một số lớn nhất và cập nhật.", "For 100,000 numbers that is <b>5 billion</b> steps. Remember one maximum and update it."], { k: 0 });
    push(1, ["Số lượng lẻ thì sao?", "What if the count is odd?"], ["Phần tử ở chính giữa sau khi sắp <b>không có cặp</b>, bỏ qua nó.", "The middle one after sorting <b>has no partner</b>; skip it."], { k: 0 });
    A.slice(0, 8).forEach((x, i) => push(2, [`Số ${x}: ƯCLN(${x}, ${M[i]}) = ${G[i]}`, `${x}: gcd(${x}, ${M[i]}) = ${G[i]}`], [i && M[i] === M[i - 1] ? `Số lớn nhất vẫn là ${M[i]}. Kết quả <b>${G[i]}</b>.` : `Số lớn nhất giờ là chính nó, nên kết quả <b>${G[i]}</b>.`, i && M[i] === M[i - 1] ? `The maximum is still ${M[i]}. The result is <b>${G[i]}</b>.` : `It is the new maximum itself, so the result is <b>${G[i]}</b>.`], { k: i + 1, at: i, lines: [1] }));
    push(2, ["Sắp xếp các kết quả", "Sort the results"], n > 1 ? ["Nhỏ nhất chưa ghép và lớn nhất chưa ghép luôn nằm ở <b>hai đầu</b>.", "The smallest and largest unpaired are always at <b>the two ends</b>."] : ["Chỉ có một số, <b>không có cặp nào</b>.", "Only one number: <b>there is no pair</b>."], { k: n, pr: 0, lines: [2] });
    P.slice(0, 6).forEach((p, q) => push(2, [`ƯCLN(${S[p.i]}, ${S[p.j]}) = ${p.q}`, `gcd(${S[p.i]}, ${S[p.j]}) = ${p.q}`], [`Cộng <b>${p.q}</b>, tổng là <b>${num(p.s)}</b>. Hai con trỏ tiến vào trong.`, `Add <b>${p.q}</b>; the total is <b>${numE(p.s)}</b>. Both pointers move inward.`], { k: n, pr: q + 1, cur: q, tt: p.s, lines: [3, 4] }));
    end([`Tổng là <b>${num(answer)}</b>.`, `The total is <b>${numE(answer)}</b>.`], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>.", "Sorting costs the most: <b>O(n log n)</b>."], ["Đề mô tả sẵn các bước? Tìm bước nào <b>đang làm lại việc cũ</b> và nhớ kết quả của nó.", "The statement gives the steps? Find the one that <b>repeats old work</b> and remember its result."], { k: n, pr: P.length, tt: s, lines: [5] });
    return { answer, steps, A, M, G, S, P, n };
  },

  draw(st, g, { A, M, G, S, P, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    table("t", [A, M.map((v, i) => (i < st.k ? v : "")), G.map((v, i) => (i < st.k ? v : ""))], (v, i, j) => (v === "" ? "" : (i === 0 ? "" : i === 1 ? "g3" : "g0") + (j === st.at ? "!" : "")), { side: [["nums", "nums"], ["lớn nhất", "largest"], ["ƯCLN", "gcd"]], sw: 56, max: 48, h: 34 });
    if (st.pr != null) { note("sn", ["các ƯCLN sau khi sắp", "the gcds, sorted"], { size: 13 }); const pal = ["g1", "g2", "g4", "g3"], c = cells("s", S, (v, i) => { const q = P.findIndex((p, z) => z < st.pr && (p.i === i || p.j === i)); return q >= 0 ? pal[q % 4] + (q === st.cur ? "!" : "") : st.done ? "-" : "g0"; }, { max: 48, h: 36, idx: false });
     const dep = Math.max(0, ...P.map((p) => p.j - p.i)), y1 = c.y + c.h / 2; P.forEach((p, q) => { if (q < st.pr) { const d = 14 + 26 * (P.length - 1 - q); g.line("u" + q, c.X(p.i), y1 + 3, c.X(p.i), y1 + d, { c: pal[q % 4], w: 2 }); g.line("v" + q, c.X(p.j), y1 + 3, c.X(p.j), y1 + d, { c: pal[q % 4], w: 2 }); g.line("h" + q, c.X(p.i), y1 + d, c.X(p.j), y1 + d, { c: pal[q % 4], w: 2 }); g.box("q" + q, W / 2 + (c.X(p.i) + c.X(p.j) - W) / 2, y1 + d, 12 + 9 * String(p.q).length, 20, { t: p.q, size: 14, bold: true, r: 5, c: pal[q % 4], fill: "pane", ink: "ink", layer: 2 }); } }); if (P.length) y = y1 + 14 + 26 * (P.length - 1) + 24; }
    if (st.tt != null) chips("s2", [[`tổng = ${st.tt}`, `total = ${st.tt}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
