const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1674, Minimum Moves to Make Array Complementary. For one pair the cost only has three levels as the shared sum s changes: 0 at a + b, 1 on a stretch around it, 2 elsewhere. Add these step shapes with a difference array and take the lowest total. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of even length and limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 3, 1, 2, 3, 2, 3], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 4, 3], 4] },
    ex1: { name: ["Đã bằng nhau sẵn", "Already equal"], input: [[1, 2, 1, 2], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = r(1, 6), m = r(1, 4); return [arr(2 * m, () => r(1, L)), L];
  },
  code: [
    ["hiệu[2 … 2 × limit + 1] = 0", "diff[2 … 2 × limit + 1] = 0"],
    ["với mỗi cặp (nhỏ, lớn),     tổng t = nhỏ + lớn:", "for each pair (low, high),     sum t = low + high:"],
    ["    s bất kỳ:     2 bước", "    any s:     2 moves"],
    ["    s từ nhỏ + 1     đến lớn + limit:     1 bước", "    s from low + 1     to high + limit:     1 move"],
    ["    s = t:     0 bước", "    s = t:     0 moves"],
    ["cộng dồn hiệu     → tổng bước cho từng s", "running sum of diff     → total moves for each s"],
    ["trả về tổng nhỏ nhất", "return the smallest total"],
  ],

  record([A, limit]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = n / 2, D = new Array(2 * limit + 3).fill(0), P = []; for (let i = 0; i < m; i++) { const a = A[i], b = A[n - 1 - i], lo = Math.min(a, b), hi = Math.max(a, b); D[2] += 2; D[lo + 1]--; D[a + b]--; D[a + b + 1]++; D[hi + limit + 1]++; if (m <= 4) P.push([lo, hi]); } let run = 0, answer = Infinity, bs = 2; const tot = []; for (let s = 2; s <= 2 * limit; s++) { run += D[s]; if (limit <= 6) tot.push(run); if (run < answer) { answer = run; bs = s; } } const sm = m <= 4 && limit <= 6, ct = {}; for (let i = 0; i < m; i++) { const t = A[i] + A[n - 1 - i]; ct[t] = (ct[t] || 0) + 1; } const cs = +Object.keys(ct).sort((x, z) => ct[z] - ct[x])[0], cost = ([lo, hi], s) => (s === lo + hi ? 0 : s > lo && s <= hi + limit ? 1 : 2), rows = sm ? P.map((p) => tot.map((_, i) => cost(p, i + 2))) : [], cc = sm ? tot[cs - 2] : 0;
    push(0, ["Mọi cặp phải cùng một tổng", "Every pair must have the same sum"], [`Số đầu đi với số cuối, số thứ hai với số áp cuối… Mỗi bước đổi một số thành số bất kỳ từ <b>1 đến ${num(limit)}</b>. Cần ít nhất mấy bước?`, `First goes with last, second with second to last… One move turns a number into any value from <b>1 to ${numE(limit)}</b>. How few moves?`], { k: 0 });
    push(0, [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} move${es(answer)}`], [`Cho mọi cặp có tổng <b>${num(bs)}</b>.`, `Give every pair the sum <b>${numE(bs)}</b>.`], { k: 0, t: bs });
    push(1, ["Chọn tổng hay gặp nhất?", "Pick the most common sum?"], sm && cc > answer ? [`Tổng ${cs} đang có ở nhiều cặp nhất, nhưng chọn nó tốn tới <b>${cc}</b> bước, vì những cặp khác phải đổi <b>cả hai số</b>.`, `${cs} is the most common sum now, but choosing it costs <b>${cc}</b> moves, since other pairs must change <b>both numbers</b>.`] : ["Không chắc: có cặp chỉ cần đổi một số, có cặp phải đổi <b>cả hai</b>.", "Not safe: some pairs change one number, others must change <b>both</b>."], { k: 0, t: cs, bad: true });
    push(2, ["Một cặp chỉ có ba mức giá", "One pair has only three prices"], [`<b>0</b> bước nếu s đúng bằng tổng sẵn có. <b>1</b> bước nếu đổi một số là đủ: s từ nhỏ + 1 đến lớn + ${num(limit)}. Còn lại <b>2</b> bước.`, `<b>0</b> if s is already the sum. <b>1</b> if changing one number is enough: s from low + 1 to high + ${numE(limit)}. Otherwise <b>2</b>.`], { k: 0, tb: true, lines: [0] });
    if (sm) P.forEach(([lo, hi], i) => push(2, [`Cặp ${lo} và ${hi}`, `Pair ${lo} and ${hi}`], [`Miễn phí ở <b>${lo + hi}</b>, một bước từ ${lo + 1} đến ${Math.min(2 * limit, hi + limit)}, chỗ khác hai bước.`, `Free at <b>${lo + hi}</b>, one move from ${lo + 1} to ${Math.min(2 * limit, hi + limit)}, two elsewhere.`], { k: i + 1, i, tb: true, lines: [1, 2, 3, 4] })); else push(2, ["Mỗi cặp ghi vài mốc", "Each pair writes a few marks"], ["Mảng hiệu ghi chỗ giá tăng, giảm. Không cần tô cả đoạn.", "A difference array notes where the price goes up or down, with no need to paint the range."], { k: m, lines: [1, 2, 3, 4] });
    push(2, ["Cộng các hàng lại", "Add the rows"], [`Tổng nhỏ nhất là <b>${num(answer)}</b>, ở s = <b>${num(bs)}</b>.`, `The lowest total is <b>${numE(answer)}</b>, at s = <b>${numE(bs)}</b>.`], { k: m, tb: true, tt: true, lines: [5] });
    end([`Ít nhất <b>${num(answer)}</b> bước, với tổng chung ${num(bs)}.`, `At least <b>${numE(answer)}</b> move${es(answer)}, with shared sum ${numE(bs)}.`], ["Mỗi cặp 5 mốc trong mảng hiệu, rồi cộng dồn: <b>O(n + limit)</b>.", "Five marks per pair in a difference array, then a running sum: <b>O(n + limit)</b>."], ["Nhiều <b>hình bậc thang</b> cộng lại? Chỉ ghi chỗ đổi mức, rồi cộng dồn một lần.", "Adding many <b>step shapes</b>? Note only where the level changes, then sum once."], { k: m, tb: true, tt: true, lines: [6] });
    return { answer, steps, A: sm ? A : [], P: sm ? P : [], rows, tot, limit, bs, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, P, rows, tot, limit, bs, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const C = ["g0", "g3", "g4", "g1"]; y += 40; const c = cells("a", A, (v, i) => C[Math.min(i, n - 1 - i)] + (st.i === Math.min(i, n - 1 - i) ? "!" : ""), { idx: false, max: 38, h: 32, size: 17 }); for (let i = 0; i < n / 2; i++) g.line("p" + i, c.X(i), c.y - 17, c.X(n - 1 - i), c.y - 17, { c: C[i], w: st.i === i ? 3 : 1.8, bend: 8 + (n / 2 - i) * 7 }); if (st.t != null) { y += 4; note("tg", [`tổng chung s = ${st.t}`, `shared sum s = ${st.t}`], { size: 15, bold: true, c: st.bad ? "red" : "g2" }); } if (st.tb) { const R = rows.map((r, i) => r.map((v) => (i < st.k ? v : ""))); if (true) R.push(tot.map((v) => (st.tt ? v : ""))); y += 4; table("t", R, (v, i, j) => (i === rows.length ? (v === "" ? "~" : j + 2 === bs ? "g2#" : v === answer ? "g2" : "soft") : v === "" ? "~" : v === 0 ? "g2" : v === 1 ? "" : "red"), { top: tot.map((_, j) => String(j + 2)), side: P.map((p) => `${p[0]}, ${p[1]}`).concat([["tổng", "total"]]), sw: 44, max: 34, h: 27, size: 15 }); } }
    if (st.done) ans([`${out} bước`, `${outE} move` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
